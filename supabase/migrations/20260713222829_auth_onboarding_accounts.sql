create schema if not exists private;

revoke all on schema private from public, anon, authenticated;

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  primary_currency text not null default 'BRL',
  locale text not null default 'pt-BR',
  timezone text not null default 'America/Manaus',
  financial_period_mode text,
  onboarding_status text not null default 'not_started',
  onboarding_step smallint not null default 1,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint profiles_display_name_length check (
    display_name is null or char_length(btrim(display_name)) between 1 and 80
  ),
  constraint profiles_primary_currency_brl check (primary_currency = 'BRL'),
  constraint profiles_locale_pt_br check (locale = 'pt-BR'),
  constraint profiles_financial_period_mode check (
    financial_period_mode is null or financial_period_mode in ('income_cycle', 'calendar_month')
  ),
  constraint profiles_onboarding_status check (
    onboarding_status in ('not_started', 'in_progress', 'completed')
  ),
  constraint profiles_onboarding_step check (onboarding_step between 1 and 5)
);

create table public.financial_accounts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null,
  institution_name text,
  account_type text not null,
  initial_balance_cents bigint not null,
  initial_balance_date date not null,
  currency text not null default 'BRL',
  include_in_available_cash boolean not null,
  include_in_net_worth boolean not null,
  allow_negative_balance boolean not null default false,
  color text,
  icon text,
  status text not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  archived_at timestamptz,
  constraint financial_accounts_name_length check (char_length(btrim(name)) between 1 and 80),
  constraint financial_accounts_institution_length check (
    institution_name is null or char_length(btrim(institution_name)) between 1 and 80
  ),
  constraint financial_accounts_type check (
    account_type in ('checking', 'digital', 'cash', 'savings', 'reserve', 'investment', 'other')
  ),
  constraint financial_accounts_currency_brl check (currency = 'BRL'),
  constraint financial_accounts_status check (status in ('active', 'archived')),
  constraint financial_accounts_archive_consistency check (
    (status = 'active' and archived_at is null)
    or (status = 'archived' and archived_at is not null)
  ),
  constraint financial_accounts_negative_balance check (
    allow_negative_balance or initial_balance_cents >= 0
  ),
  constraint financial_accounts_color check (
    color is null or color ~ '^#[0-9A-Fa-f]{6}$'
  )
);

create table public.audit_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  entity_type text not null,
  entity_id uuid not null,
  action text not null,
  previous_data jsonb,
  new_data jsonb,
  source text not null default 'web',
  created_at timestamptz not null default now(),
  constraint audit_events_entity_type check (entity_type in ('profile', 'financial_account')),
  constraint audit_events_action check (
    action in (
      'created',
      'updated',
      'archived',
      'restored',
      'initial_balance_changed',
      'financial_period_changed',
      'onboarding_completed'
    )
  ),
  constraint audit_events_source check (source in ('web', 'migration', 'system'))
);

create index financial_accounts_user_id_idx on public.financial_accounts (user_id);
create index financial_accounts_active_user_idx
  on public.financial_accounts (user_id, created_at desc)
  where status = 'active';
create index audit_events_user_id_created_at_idx
  on public.audit_events (user_id, created_at desc);

create or replace function private.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create or replace function private.prevent_user_id_change()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.user_id <> old.user_id then
    raise exception 'financial account owner cannot be changed';
  end if;
  return new;
end;
$$;

create or replace function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    nullif(left(btrim(coalesce(new.raw_user_meta_data ->> 'full_name', '')), 80), '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

create or replace function private.audit_profile_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  event_action text;
begin
  if old.financial_period_mode is distinct from new.financial_period_mode then
    event_action := 'financial_period_changed';
  elsif old.onboarding_status <> 'completed' and new.onboarding_status = 'completed' then
    event_action := 'onboarding_completed';
  else
    return new;
  end if;

  insert into public.audit_events (
    user_id, entity_type, entity_id, action, previous_data, new_data, source
  ) values (
    new.id,
    'profile',
    new.id,
    event_action,
    jsonb_build_object(
      'financial_period_mode', old.financial_period_mode,
      'onboarding_status', old.onboarding_status,
      'onboarding_step', old.onboarding_step
    ),
    jsonb_build_object(
      'financial_period_mode', new.financial_period_mode,
      'onboarding_status', new.onboarding_status,
      'onboarding_step', new.onboarding_step
    ),
    'web'
  );
  return new;
end;
$$;

create or replace function private.audit_financial_account_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  event_action text;
begin
  if tg_op = 'INSERT' then
    event_action := 'created';
  elsif old.status = 'active' and new.status = 'archived' then
    event_action := 'archived';
  elsif old.status = 'archived' and new.status = 'active' then
    event_action := 'restored';
  elsif old.initial_balance_cents <> new.initial_balance_cents
    or old.initial_balance_date <> new.initial_balance_date then
    event_action := 'initial_balance_changed';
  else
    event_action := 'updated';
  end if;

  insert into public.audit_events (
    user_id, entity_type, entity_id, action, previous_data, new_data, source
  ) values (
    new.user_id,
    'financial_account',
    new.id,
    event_action,
    case when tg_op = 'INSERT' then null else to_jsonb(old) end,
    to_jsonb(new),
    'web'
  );
  return new;
end;
$$;

revoke execute on function private.set_updated_at() from public, anon, authenticated;
revoke execute on function private.prevent_user_id_change() from public, anon, authenticated;
revoke execute on function private.handle_new_user() from public, anon, authenticated;
revoke execute on function private.audit_profile_change() from public, anon, authenticated;
revoke execute on function private.audit_financial_account_change() from public, anon, authenticated;

create trigger profiles_set_updated_at
before update on public.profiles
for each row execute function private.set_updated_at();

create trigger profiles_audit_relevant_changes
after update on public.profiles
for each row execute function private.audit_profile_change();

create trigger financial_accounts_set_updated_at
before update on public.financial_accounts
for each row execute function private.set_updated_at();

create trigger financial_accounts_owner_immutable
before update on public.financial_accounts
for each row execute function private.prevent_user_id_change();

create trigger financial_accounts_audit_changes
after insert or update on public.financial_accounts
for each row execute function private.audit_financial_account_change();

create trigger on_auth_user_created
after insert on auth.users
for each row execute function private.handle_new_user();

insert into public.profiles (id, display_name)
select
  id,
  nullif(left(btrim(coalesce(raw_user_meta_data ->> 'full_name', '')), 80), '')
from auth.users
on conflict (id) do nothing;

alter table public.profiles enable row level security;
alter table public.financial_accounts enable row level security;
alter table public.audit_events enable row level security;

create policy profiles_select_own
on public.profiles for select to authenticated
using ((select auth.uid()) = id);

create policy profiles_insert_own
on public.profiles for insert to authenticated
with check ((select auth.uid()) = id);

create policy profiles_update_own
on public.profiles for update to authenticated
using ((select auth.uid()) = id)
with check ((select auth.uid()) = id);

create policy financial_accounts_select_own
on public.financial_accounts for select to authenticated
using ((select auth.uid()) = user_id);

create policy financial_accounts_insert_own
on public.financial_accounts for insert to authenticated
with check ((select auth.uid()) = user_id);

create policy financial_accounts_update_own
on public.financial_accounts for update to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy audit_events_select_own
on public.audit_events for select to authenticated
using ((select auth.uid()) = user_id);

revoke all on public.profiles, public.financial_accounts, public.audit_events from anon, authenticated;
grant select, insert, update on public.profiles to authenticated;
grant select, insert, update on public.financial_accounts to authenticated;
grant select on public.audit_events to authenticated;
