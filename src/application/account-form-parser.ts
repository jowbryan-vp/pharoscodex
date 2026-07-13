import { financialAccountInputSchema } from '@/domain/accounts'
import { parseMoneyInput } from '@/domain/finance/money'

function checkbox(formData: FormData, key: string) {
  return formData.get(key) === 'on'
}

export function parseAccountForm(formData: FormData) {
  let initialBalanceCents = Number.NaN
  try {
    initialBalanceCents = parseMoneyInput(formData.get('initialBalance')?.toString() ?? '')
  } catch {
    // Zod translates the invalid value into a field error below.
  }

  return financialAccountInputSchema.safeParse({
    name: formData.get('name')?.toString() ?? '',
    institutionName: formData.get('institutionName')?.toString() ?? '',
    accountType: formData.get('accountType')?.toString(),
    initialBalanceCents,
    initialBalanceDate: formData.get('initialBalanceDate')?.toString(),
    currency: 'BRL',
    includeInAvailableCash: checkbox(formData, 'includeInAvailableCash'),
    includeInNetWorth: checkbox(formData, 'includeInNetWorth'),
    allowNegativeBalance: checkbox(formData, 'allowNegativeBalance'),
    color: formData.get('color')?.toString() ?? '',
    icon: formData.get('icon')?.toString() ?? '',
  })
}
