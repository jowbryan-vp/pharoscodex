import { z } from 'zod'

export const accountTypes = [
  'checking',
  'digital',
  'cash',
  'savings',
  'reserve',
  'investment',
  'other',
] as const

export const accountTypeSchema = z.enum(accountTypes)
export const accountStatusSchema = z.enum(['active', 'archived'])

const nullableTrimmedText = (maximum: number) =>
  z
    .string()
    .trim()
    .max(maximum, `Use no máximo ${maximum} caracteres.`)
    .transform((value) => value || null)

export const financialAccountInputSchema = z
  .object({
    name: z.string().trim().min(1, 'Informe um nome para a conta.').max(80),
    institutionName: nullableTrimmedText(80),
    accountType: accountTypeSchema,
    initialBalanceCents: z.number().int().safe(),
    initialBalanceDate: z.iso.date('Informe uma data válida.'),
    currency: z.literal('BRL'),
    includeInAvailableCash: z.boolean(),
    includeInNetWorth: z.boolean(),
    allowNegativeBalance: z.boolean(),
    color: z
      .union([
        z.literal(''),
        z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'Use uma cor hexadecimal válida.'),
      ])
      .transform((value) => value || null),
    icon: nullableTrimmedText(40),
  })
  .refine((account) => account.allowNegativeBalance || account.initialBalanceCents >= 0, {
    message: 'Ative saldo negativo para informar um valor abaixo de zero.',
    path: ['initialBalanceCents'],
  })

export const financialAccountSchema = z
  .object({
    name: z.string().trim().min(1).max(80),
    institutionName: z.string().trim().max(80).nullable(),
    accountType: accountTypeSchema,
    initialBalanceCents: z.number().int().safe(),
    initialBalanceDate: z.iso.date(),
    currency: z.literal('BRL'),
    includeInAvailableCash: z.boolean(),
    includeInNetWorth: z.boolean(),
    allowNegativeBalance: z.boolean(),
    color: z
      .string()
      .regex(/^#[0-9A-Fa-f]{6}$/)
      .nullable(),
    icon: z.string().trim().max(40).nullable(),
    id: z.uuid(),
    userId: z.uuid(),
    status: accountStatusSchema,
    createdAt: z.iso.datetime(),
    updatedAt: z.iso.datetime(),
    archivedAt: z.iso.datetime().nullable(),
  })
  .refine((account) => account.allowNegativeBalance || account.initialBalanceCents >= 0, {
    message: 'Saldo negativo não permitido.',
    path: ['initialBalanceCents'],
  })

export type FinancialAccountInput = z.infer<typeof financialAccountInputSchema>
export type FinancialAccount = z.infer<typeof financialAccountSchema>
export type FinancialAccountType = z.infer<typeof accountTypeSchema>

export const accountTypeLabels: Record<FinancialAccountType, string> = {
  checking: 'Conta corrente',
  digital: 'Conta digital',
  cash: 'Dinheiro em mãos',
  savings: 'Poupança',
  reserve: 'Reserva',
  investment: 'Investimento',
  other: 'Outra',
}
