import { describe, expect, it } from 'vitest'

import {
  financialAccountInputSchema,
  financialAccountSchema,
  type FinancialAccount,
} from '@/domain/accounts'

import {
  calculateAvailableCash,
  calculateNetWorth,
  filterActiveAccounts,
  getAccountTypeDefaults,
  initialBalanceRevenueCents,
  validateAccountTypeConfiguration,
  validateInitialBalance,
} from './accounts'
import { cents, formatMoney, parseMoneyInput } from './money'

const baseAccount: FinancialAccount = {
  id: '10000000-0000-4000-8000-000000000001',
  userId: '10000000-0000-4000-8000-000000000002',
  name: 'Conta principal',
  institutionName: null,
  accountType: 'checking',
  initialBalanceCents: 120_000,
  initialBalanceDate: '2026-07-13',
  currency: 'BRL',
  includeInAvailableCash: true,
  includeInNetWorth: true,
  allowNegativeBalance: true,
  color: null,
  icon: null,
  status: 'active',
  createdAt: '2026-07-13T12:00:00.000Z',
  updatedAt: '2026-07-13T12:00:00.000Z',
  archivedAt: null,
}

describe('indicadores de contas', () => {
  it('calcula o caixa disponível somente com contas marcadas', () => {
    const reserve = {
      ...baseAccount,
      id: '10000000-0000-4000-8000-000000000003',
      initialBalanceCents: 30_000,
      includeInAvailableCash: false,
    }
    expect(calculateAvailableCash([baseAccount, reserve])).toBe(120_000)
  })

  it('calcula o patrimônio financeiro', () => {
    const reserve = {
      ...baseAccount,
      id: '10000000-0000-4000-8000-000000000003',
      initialBalanceCents: 30_000,
      includeInAvailableCash: false,
    }
    expect(calculateNetWorth([baseAccount, reserve])).toBe(150_000)
  })

  it('exclui conta desmarcada do patrimônio', () => {
    expect(calculateNetWorth([{ ...baseAccount, includeInNetWorth: false }])).toBe(0)
  })

  it('ignora contas arquivadas nos dois indicadores', () => {
    const archived = {
      ...baseAccount,
      status: 'archived' as const,
      archivedAt: '2026-07-13T13:00:00.000Z',
    }
    expect(filterActiveAccounts([archived])).toEqual([])
    expect(calculateAvailableCash([archived])).toBe(0)
    expect(calculateNetWorth([archived])).toBe(0)
  })

  it('não contabiliza saldo inicial como receita', () => {
    expect(initialBalanceRevenueCents()).toBe(0)
  })
})

describe('validação e dinheiro', () => {
  it('permite saldo negativo quando configurado', () =>
    expect(validateInitialBalance(-100, true)).toBe(true))
  it('bloqueia saldo negativo quando não configurado', () =>
    expect(validateInitialBalance(-100, false)).toBe(false))
  it('valida o schema completo e a moeda BRL', () => {
    expect(financialAccountSchema.parse(baseAccount).currency).toBe('BRL')
    expect(financialAccountInputSchema.safeParse({ ...baseAccount, currency: 'USD' }).success).toBe(
      false,
    )
  })
  it('sugere configuração editável conforme o tipo', () => {
    expect(getAccountTypeDefaults('reserve')).toEqual({
      includeInAvailableCash: false,
      includeInNetWorth: true,
      allowNegativeBalance: false,
    })
    expect(
      validateAccountTypeConfiguration({ ...baseAccount, accountType: 'reserve' })
        .differsFromSuggestion,
    ).toBe(true)
  })
  it('converte entrada decimal em centavos e formata por locale', () => {
    expect(parseMoneyInput('1.234,56')).toBe(123_456)
    expect(formatMoney(cents(123_456))).toContain('1.234,56')
  })
})
