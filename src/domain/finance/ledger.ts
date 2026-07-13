import { AppError } from '@/shared/errors/app-error'

import { addCents, cents, subtractCents } from './money'
import type {
  Cents,
  FinancialAccountBalance,
  FinancialPosition,
  InternalTransfer,
  PeriodProjection,
} from './types'

export function calculateFinancialPosition(accounts: FinancialAccountBalance[]): FinancialPosition {
  return {
    availableCashCents: addCents(
      ...accounts.filter((account) => account.includesInAvailableCash).map((a) => a.balanceCents),
    ),
    financialAssetsCents: addCents(
      ...accounts.filter((account) => account.includesInFinancialAssets).map((a) => a.balanceCents),
    ),
  }
}

export function applyInternalTransfer(
  accounts: FinancialAccountBalance[],
  transfer: InternalTransfer,
): FinancialAccountBalance[] {
  if (transfer.amountCents <= 0) {
    throw new AppError('Transfer amount must be greater than zero.', 'DOMAIN_ERROR')
  }
  if (transfer.fromAccountId === transfer.toAccountId) {
    throw new AppError('Transfer accounts must be different.', 'DOMAIN_ERROR')
  }

  const source = accounts.find((account) => account.id === transfer.fromAccountId)
  const destination = accounts.find((account) => account.id === transfer.toAccountId)

  if (!source || !destination) {
    throw new AppError('Transfer account was not found.', 'DOMAIN_ERROR')
  }
  if (source.balanceCents < transfer.amountCents) {
    throw new AppError('Insufficient balance for transfer.', 'DOMAIN_ERROR')
  }

  return accounts.map((account) => {
    if (account.id === source.id) {
      return { ...account, balanceCents: subtractCents(account.balanceCents, transfer.amountCents) }
    }
    if (account.id === destination.id) {
      return { ...account, balanceCents: addCents(account.balanceCents, transfer.amountCents) }
    }
    return account
  })
}

export function registerCreditCardPurchase(
  accounts: FinancialAccountBalance[],
  purchaseAmountCents: Cents,
) {
  if (purchaseAmountCents <= 0) {
    throw new AppError('Purchase amount must be greater than zero.', 'DOMAIN_ERROR')
  }

  return {
    accounts,
    invoiceIncreaseCents: purchaseAmountCents,
  }
}

export function payInvoice(
  account: FinancialAccountBalance,
  outstandingInvoiceCents: Cents,
  paymentCents: Cents,
) {
  if (paymentCents <= 0 || paymentCents > outstandingInvoiceCents) {
    throw new AppError('Invoice payment is outside the outstanding balance.', 'DOMAIN_ERROR')
  }
  if (paymentCents > account.balanceCents) {
    throw new AppError('Insufficient account balance for invoice payment.', 'DOMAIN_ERROR')
  }

  return {
    account: { ...account, balanceCents: subtractCents(account.balanceCents, paymentCents) },
    outstandingInvoiceCents: subtractCents(outstandingInvoiceCents, paymentCents),
    settlementCents: paymentCents,
  }
}

export function calculatePeriodProjection(projection: PeriodProjection) {
  const realizedClosingBalanceCents = cents(
    projection.openingBalanceCents +
      projection.realizedIncomeCents -
      projection.realizedExpenseCents,
  )

  return {
    realizedIncomeCents: projection.realizedIncomeCents,
    realizedExpenseCents: projection.realizedExpenseCents,
    realizedClosingBalanceCents,
    projectedClosingBalanceCents: cents(
      realizedClosingBalanceCents + projection.plannedIncomeCents - projection.plannedExpenseCents,
    ),
  }
}
