import { z } from 'zod'

export const financialPeriodModeSchema = z.enum(['income_cycle', 'calendar_month'])
export const onboardingStatusSchema = z.enum(['not_started', 'in_progress', 'completed'])

export const profileSchema = z.object({
  id: z.uuid(),
  displayName: z.string().trim().min(1).max(80).nullable(),
  primaryCurrency: z.literal('BRL'),
  locale: z.literal('pt-BR'),
  timezone: z.string().trim().min(1).max(80),
  financialPeriodMode: financialPeriodModeSchema.nullable(),
  onboardingStatus: onboardingStatusSchema,
  onboardingStep: z.number().int().min(1).max(5),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
})

export const onboardingProgressSchema = z.object({
  onboardingStatus: onboardingStatusSchema,
  onboardingStep: z.number().int().min(1).max(5),
})

export type Profile = z.infer<typeof profileSchema>
export type FinancialPeriodMode = z.infer<typeof financialPeriodModeSchema>
export type OnboardingStatus = z.infer<typeof onboardingStatusSchema>
