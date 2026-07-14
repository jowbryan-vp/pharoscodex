import { financialAccountSchema, type FinancialAccount } from '@/domain/accounts'
import { profileSchema, type Profile } from '@/domain/profile'

export interface ProfileRow {
  id: string
  display_name: string | null
  primary_currency: 'BRL'
  locale: 'pt-BR'
  timezone: string
  financial_period_mode: 'income_cycle' | 'calendar_month' | null
  onboarding_status: 'not_started' | 'in_progress' | 'completed'
  onboarding_step: number
  created_at: string
  updated_at: string
}

export interface FinancialAccountRow {
  id: string
  user_id: string
  name: string
  institution_name: string | null
  account_type: FinancialAccount['accountType']
  initial_balance_cents: number
  initial_balance_date: string
  currency: 'BRL'
  include_in_available_cash: boolean
  include_in_net_worth: boolean
  allow_negative_balance: boolean
  color: string | null
  icon: string | null
  status: FinancialAccount['status']
  created_at: string
  updated_at: string
  archived_at: string | null
}

export function mapProfile(row: ProfileRow): Profile {
  return profileSchema.parse({
    id: row.id,
    displayName: row.display_name,
    primaryCurrency: row.primary_currency,
    locale: row.locale,
    timezone: row.timezone,
    financialPeriodMode: row.financial_period_mode,
    onboardingStatus: row.onboarding_status,
    onboardingStep: row.onboarding_step,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  })
}

export function mapFinancialAccount(row: FinancialAccountRow): FinancialAccount {
  return financialAccountSchema.parse({
    id: row.id,
    userId: row.user_id,
    name: row.name,
    institutionName: row.institution_name,
    accountType: row.account_type,
    initialBalanceCents: row.initial_balance_cents,
    initialBalanceDate: row.initial_balance_date,
    currency: row.currency,
    includeInAvailableCash: row.include_in_available_cash,
    includeInNetWorth: row.include_in_net_worth,
    allowNegativeBalance: row.allow_negative_balance,
    color: row.color,
    icon: row.icon,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    archivedAt: row.archived_at,
  })
}
