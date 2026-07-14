import type { Cents } from './types'

export function cents(value: number): Cents {
  if (!Number.isSafeInteger(value)) {
    throw new TypeError('Monetary values must be safe integers expressed in cents.')
  }

  return value as Cents
}

export function addCents(...values: Cents[]): Cents {
  return cents(values.reduce((total, value) => total + value, 0))
}

export function subtractCents(value: Cents, amount: Cents): Cents {
  return cents(value - amount)
}

export function parseMoneyInput(value: string): Cents {
  const normalized = value.trim().replace(/\s/g, '').replace(/\./g, '').replace(',', '.')
  const parsed = Number(normalized)

  if (!Number.isFinite(parsed)) {
    throw new TypeError('Informe um valor monetário válido.')
  }

  return cents(Math.round(parsed * 100))
}

export function formatMoney(value: Cents, locale = 'pt-BR', currency = 'BRL') {
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(value / 100)
}
