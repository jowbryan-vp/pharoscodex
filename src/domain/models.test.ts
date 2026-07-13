import { describe, expect, it } from 'vitest'

import { financialAccountSchema, userProfileSchema } from './models'

const userId = '019f5be9-995b-7b13-bf26-6293f10193c4'

describe('foundation model decisions', () => {
  it('accepts both supported financial period modes with on-received policy', () => {
    for (const financialPeriodMode of ['income_cycle', 'calendar_month'] as const) {
      const profile = userProfileSchema.parse({
        id: userId,
        userId,
        financialPeriodMode,
      })

      expect(profile.cycleStartPolicy).toBe('on_received')
    }
  })

  it('rejects any account currency other than BRL', () => {
    const account = {
      id: userId,
      userId,
      name: 'Conta principal',
      institution: null,
      type: 'checking',
      openingBalanceCents: 0,
      openingBalanceDate: '2026-07-13',
      currency: 'USD',
      color: null,
      icon: null,
      allowsNegativeBalance: false,
      includesInAvailableCash: true,
      includesInFinancialAssets: true,
      archivedAt: null,
    }

    expect(financialAccountSchema.safeParse(account).success).toBe(false)
  })
})
