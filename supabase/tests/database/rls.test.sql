begin;
select plan(9);

select has_table('public', 'profiles', 'profiles exists');
select has_table('public', 'financial_accounts', 'financial_accounts exists');
select has_table('public', 'audit_events', 'audit_events exists');
select is(
  (select relrowsecurity from pg_class where oid = 'public.profiles'::regclass),
  true,
  'profiles has RLS enabled'
);
select is(
  (select relrowsecurity from pg_class where oid = 'public.financial_accounts'::regclass),
  true,
  'financial_accounts has RLS enabled'
);
select is(
  (select relrowsecurity from pg_class where oid = 'public.audit_events'::regclass),
  true,
  'audit_events has RLS enabled'
);
select policies_are('public', 'profiles', array['profiles_insert_own', 'profiles_select_own', 'profiles_update_own']);
select policies_are('public', 'financial_accounts', array['financial_accounts_insert_own', 'financial_accounts_select_own', 'financial_accounts_update_own']);
select policies_are('public', 'audit_events', array['audit_events_select_own']);

select * from finish();
rollback;
