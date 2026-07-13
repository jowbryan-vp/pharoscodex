import { describe, expect, it } from 'vitest'

import {
  applyInternalTransfer,
  calculateFinancialPosition,
  calculatePeriodProjection,
  payInvoice,
  registerCreditCardPurchase,
} from './ledger'
import { addCents, cents } from './money'
import type { FinancialAccountBalance } from './types'

const checking: FinancialAccountBalance = {
  id: 'checking',
  type: 'checking',
  balanceCents: cents(100_00),
  includesInAvailableCash: true,
  includesInFinancialAssets: true,
}

const savings: FinancialAccountBalance = {
  id: 'savings',
  type: 'savings',
  balanceCents: cents(50_00),
  includesInAvailableCash: true,
  includesInFinancialAssets: true,
}

const reserve: FinancialAccountBalance = {
  id: 'reserve',
  type: 'reserve',
  balanceCents: cents(20_00),
  includesInAvailableCash: false,
  includesInFinancialAssets: true,
}

describe('financial ledger rules', () => {
  it('keeps financial assets unchanged for an internal transfer', () => {
    const accounts = [checking, savings]
    const before = calculateFinancialPosition(accounts)
    const after = calculateFinancialPosition(
      applyInternalTransfer(accounts, {
        fromAccountId: checking.id,
        toAccountId: savings.id,
        amountCents: cents(25_00),
      }),
    )

    expect(after.financialAssetsCents).toBe(before.financialAssetsCents)
  })

  it('reduces available cash but not assets when transferring to a reserve', () => {
    const accounts = [checking, reserve]
    const before = calculateFinancialPosition(accounts)
    const after = calculateFinancialPosition(
      applyInternalTransfer(accounts, {
        fromAccountId: checking.id,
        toAccountId: reserve.id,
        amountCents: cents(30_00),
      }),
    )

    expect(after.availableCashCents).toBe(cents(before.availableCashCents - 30_00))
    expect(after.financialAssetsCents).toBe(before.financialAssetsCents)
  })

  it('does not reduce a bank balance when a credit card purchase is registered', () => {
    const result = registerCreditCardPurchase([checking], cents(18_90))

    expect(result.accounts[0]?.balanceCents).toBe(checking.balanceCents)
    expect(result.invoiceIncreaseCents).toBe(cents(18_90))
  })

  it('reduces the paying account exactly once when an invoice is paid', () => {
    const purchase = registerCreditCardPurchase([checking], cents(40_00))
    const payment = payInvoice(purchase.accounts[0]!, purchase.invoiceIncreaseCents, cents(40_00))

    expect(payment.account.balanceCents).toBe(cents(60_00))
    expect(payment.outstandingInvoiceCents).toBe(cents(0))
    expect(payment.settlementCents).toBe(cents(40_00))
  })

  it('does not treat opening balance as period income', () => {
    const result = calculatePeriodProjection({
      openingBalanceCents: cents(100_00),
      realizedIncomeCents: cents(25_00),
      realizedExpenseCents: cents(10_00),
      plannedIncomeCents: cents(0),
      plannedExpenseCents: cents(0),
    })

    expect(result.realizedIncomeCents).toBe(cents(25_00))
    expect(result.realizedClosingBalanceCents).toBe(cents(115_00))
  })

  it('only accepts and operates on integer cents', () => {
    expect(addCents(cents(10), cents(15))).toBe(cents(25))
    expect(() => cents(10.5)).toThrow(TypeError)
  })

  it('keeps planned income and expense out of realized cash', () => {
    const result = calculatePeriodProjection({
      openingBalanceCents: cents(100_00),
      realizedIncomeCents: cents(0),
      realizedExpenseCents: cents(0),
      plannedIncomeCents: cents(50_00),
      plannedExpenseCents: cents(20_00),
    })

    expect(result.realizedClosingBalanceCents).toBe(cents(100_00))
    expect(result.projectedClosingBalanceCents).toBe(cents(130_00))
  })
})
