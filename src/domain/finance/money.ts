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
