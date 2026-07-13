export type Cents = number & { readonly __brand: 'Cents' }

export type FinancialAccountType =
  'checking' | 'digital' | 'cash' | 'savings' | 'reserve' | 'investment' | 'other'

export interface FinancialAccountBalance {
  id: string
  type: FinancialAccountType
  balanceCents: Cents
  includesInAvailableCash: boolean
  includesInFinancialAssets: boolean
}

export interface InternalTransfer {
  fromAccountId: string
  toAccountId: string
  amountCents: Cents
}

export interface FinancialPosition {
  availableCashCents: Cents
  financialAssetsCents: Cents
}

export interface PeriodProjection {
  openingBalanceCents: Cents
  realizedIncomeCents: Cents
  realizedExpenseCents: Cents
  plannedIncomeCents: Cents
  plannedExpenseCents: Cents
}
