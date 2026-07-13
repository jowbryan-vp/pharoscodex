import { z } from 'zod'

const entityId = z.uuid()
const centsSchema = z.number().int().safe()
const isoDate = z.iso.date()
const isoDateTime = z.iso.datetime()

export const userProfileSchema = z.object({
  id: entityId,
  userId: entityId,
  currency: z.literal('BRL').default('BRL'),
  financialPeriodMode: z.enum(['income_cycle', 'calendar_month']),
  cycleStartPolicy: z.literal('on_received').default('on_received'),
})

export const financialAccountSchema = z.object({
  id: entityId,
  userId: entityId,
  name: z.string().trim().min(1).max(80),
  institution: z.string().trim().max(80).nullable(),
  type: z.enum(['checking', 'digital', 'cash', 'savings', 'reserve', 'investment', 'other']),
  openingBalanceCents: centsSchema,
  openingBalanceDate: isoDate,
  currency: z.literal('BRL').default('BRL'),
  color: z.string().nullable(),
  icon: z.string().nullable(),
  allowsNegativeBalance: z.boolean(),
  includesInAvailableCash: z.boolean(),
  includesInFinancialAssets: z.boolean(),
  archivedAt: isoDateTime.nullable(),
})

export const transactionSchema = z.object({
  id: entityId,
  userId: entityId,
  kind: z.enum([
    'income',
    'expense',
    'transfer',
    'balance_adjustment',
    'invoice_payment',
    'receipt',
    'reversal',
  ]),
  description: z.string().trim().min(1).max(160),
  plannedAmountCents: centsSchema,
  competenceDate: isoDate,
  expectedDate: isoDate.nullable(),
  dueDate: isoDate.nullable(),
  effectiveDate: isoDate.nullable(),
  createdAt: isoDateTime,
  archivedAt: isoDateTime.nullable(),
})

export const settlementSchema = z.object({
  id: entityId,
  transactionId: entityId,
  accountId: entityId,
  amountCents: centsSchema.positive(),
  settledAt: isoDateTime,
  reversedAt: isoDateTime.nullable(),
})

export const financialCycleSchema = z.object({
  id: entityId,
  userId: entityId,
  triggerIncomeId: entityId.nullable(),
  triggerSettlementId: entityId.nullable(),
  expectedStartDate: isoDate.nullable(),
  actualStartDate: isoDate,
  endDate: isoDate.nullable(),
  status: z.enum(['open', 'closed']),
  createdAt: isoDateTime,
  closedAt: isoDateTime.nullable(),
})

export const auditEventSchema = z.object({
  id: entityId,
  userId: entityId,
  eventType: z.enum([
    'financial_cycle_started',
    'financial_cycle_closed',
    'trigger_income_created',
    'trigger_income_updated',
    'income_received',
    'expense_paid',
    'transfer_completed',
    'balance_adjusted',
    'recurrence_changed',
    'installment_changed',
    'invoice_paid',
    'entity_archived',
    'entity_cancelled',
  ]),
  entityType: z.string().trim().min(1),
  entityId,
  occurredAt: isoDateTime,
})

export type UserProfile = z.infer<typeof userProfileSchema>
export type FinancialAccount = z.infer<typeof financialAccountSchema>
export type Transaction = z.infer<typeof transactionSchema>
export type Settlement = z.infer<typeof settlementSchema>
export type FinancialCycle = z.infer<typeof financialCycleSchema>
export type AuditEvent = z.infer<typeof auditEventSchema>
