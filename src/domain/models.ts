import { z } from 'zod'

const entityId = z.uuid()
const centsSchema = z.number().int().safe()
const isoDate = z.iso.date()
const isoDateTime = z.iso.datetime()

export const financialAccountSchema = z.object({
  id: entityId,
  userId: entityId,
  name: z.string().trim().min(1).max(80),
  institution: z.string().trim().max(80).nullable(),
  type: z.enum(['checking', 'digital', 'cash', 'savings', 'reserve', 'investment', 'other']),
  openingBalanceCents: centsSchema,
  openingBalanceDate: isoDate,
  currency: z.string().length(3).default('BRL'),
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

export type FinancialAccount = z.infer<typeof financialAccountSchema>
export type Transaction = z.infer<typeof transactionSchema>
export type Settlement = z.infer<typeof settlementSchema>
