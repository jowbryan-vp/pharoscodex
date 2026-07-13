export type Cents = number & { readonly __brand: 'Cents' }

export type CurrencyCode = 'BRL'
export type FinancialPeriodMode = 'income_cycle' | 'calendar_month'
export type CycleStartPolicy = 'on_received'
export type FinancialCycleStatus = 'open' | 'closed'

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

export interface FinancialCycle {
  id: string
  userId: string
  triggerIncomeId: string | null
  triggerSettlementId: string | null
  expectedStartDate: string | null
  actualStartDate: string
  endDate: string | null
  status: FinancialCycleStatus
  createdAt: string
  closedAt: string | null
}

export interface FinancialAuditEvent {
  type: 'financial_cycle_started' | 'financial_cycle_closed'
  entityId: string
  occurredAt: string
}
