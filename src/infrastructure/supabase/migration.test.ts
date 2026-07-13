import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

import { describe, expect, it } from 'vitest'

const migration = readFileSync(
  resolve('supabase/migrations/20260713222829_auth_onboarding_accounts.sql'),
  'utf8',
)

describe('migration de segurança e persistência', () => {
  it('habilita RLS nas três tabelas', () => {
    for (const table of ['profiles', 'financial_accounts', 'audit_events']) {
      expect(migration).toContain(`alter table public.${table} enable row level security`)
    }
  })

  it('isola leitura e escrita por auth.uid com avaliação única', () => {
    expect(migration).toContain('using ((select auth.uid()) = user_id)')
    expect(migration).toContain('with check ((select auth.uid()) = user_id)')
    expect(migration).toContain('using ((select auth.uid()) = id)')
  })

  it('torna o proprietário imutável e não concede update da auditoria', () => {
    expect(migration).toContain('financial_accounts_owner_immutable')
    expect(migration).toContain('grant select on public.audit_events to authenticated')
    expect(migration).not.toContain('grant select, insert, update on public.audit_events')
  })

  it('registra criação, edição, arquivamento, restauração e saldo no banco', () => {
    for (const action of [
      'created',
      'updated',
      'archived',
      'restored',
      'initial_balance_changed',
    ]) {
      expect(migration).toContain(`'${action}'`)
    }
    expect(migration).toContain('financial_accounts_audit_changes')
  })

  it('não pré-cadastra dados financeiros', () => {
    expect(migration).not.toMatch(/insert into public\.financial_accounts/i)
  })
})
