'use client'

import { useActionState, useState } from 'react'

import {
  accountTypeLabels,
  accountTypes,
  type FinancialAccount,
  type FinancialAccountType,
} from '@/domain/accounts'
import { getAccountTypeDefaults } from '@/domain/finance/accounts'

import type { AccountActionState } from '@/app/(product)/accounts/actions'

interface AccountFormProps {
  action: (state: AccountActionState, data: FormData) => Promise<AccountActionState>
  account?: FinancialAccount
  submitLabel: string
}

const initialState: AccountActionState = {}

export function AccountForm({ action, account, submitLabel }: AccountFormProps) {
  const [state, formAction, pending] = useActionState(action, initialState)
  const initialType = account?.accountType ?? 'checking'
  const [type, setType] = useState<FinancialAccountType>(initialType)
  const initialDefaults = getAccountTypeDefaults(initialType)
  const [configuration, setConfiguration] = useState({
    includeInAvailableCash:
      account?.includeInAvailableCash ?? initialDefaults.includeInAvailableCash,
    includeInNetWorth: account?.includeInNetWorth ?? initialDefaults.includeInNetWorth,
    allowNegativeBalance: account?.allowNegativeBalance ?? initialDefaults.allowNegativeBalance,
  })
  const originalBalance = account
    ? String(account.initialBalanceCents / 100).replace('.', ',')
    : '0,00'
  const [balanceChanged, setBalanceChanged] = useState(false)

  return (
    <form action={formAction} className="form-stack account-form">
      {state.error ? <p className="form-message form-message-error">{state.error}</p> : null}
      <div className="form-grid">
        <Field label="Nome" error={state.fieldErrors?.name?.[0]}>
          <input
            name="name"
            required
            maxLength={80}
            defaultValue={account?.name ?? ''}
            placeholder="Conta principal"
          />
        </Field>
        <Field label="Tipo" error={state.fieldErrors?.accountType?.[0]}>
          <select
            name="accountType"
            value={type}
            onChange={(event) => {
              const nextType = event.target.value as FinancialAccountType
              setType(nextType)
              setConfiguration(getAccountTypeDefaults(nextType))
            }}
          >
            {accountTypes.map((value) => (
              <option key={value} value={value}>
                {accountTypeLabels[value]}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Instituição (opcional)" error={state.fieldErrors?.institutionName?.[0]}>
          <input
            name="institutionName"
            maxLength={80}
            defaultValue={account?.institutionName ?? ''}
            placeholder="Nome do banco"
          />
        </Field>
        <Field label="Saldo atual" error={state.fieldErrors?.initialBalanceCents?.[0]}>
          <input
            name="initialBalance"
            inputMode="decimal"
            required
            defaultValue={originalBalance}
            aria-describedby="balance-help"
            onChange={(event) => setBalanceChanged(event.target.value !== originalBalance)}
          />
          <small id="balance-help">
            Esse valor define a posição atual; não será registrado como receita.
          </small>
        </Field>
        <Field label="Data de referência" error={state.fieldErrors?.initialBalanceDate?.[0]}>
          <input
            name="initialBalanceDate"
            type="date"
            required
            defaultValue={account?.initialBalanceDate ?? new Date().toISOString().slice(0, 10)}
          />
        </Field>
      </div>

      <details className="advanced-fields">
        <summary>Opções avançadas</summary>
        <div className="checkbox-stack">
          <Checkbox
            name="includeInAvailableCash"
            checked={configuration.includeInAvailableCash}
            onChange={(checked) =>
              setConfiguration((current) => ({ ...current, includeInAvailableCash: checked }))
            }
          >
            Entra no caixa disponível
          </Checkbox>
          <Checkbox
            name="includeInNetWorth"
            checked={configuration.includeInNetWorth}
            onChange={(checked) =>
              setConfiguration((current) => ({ ...current, includeInNetWorth: checked }))
            }
          >
            Entra no patrimônio financeiro
          </Checkbox>
          <Checkbox
            name="allowNegativeBalance"
            checked={configuration.allowNegativeBalance}
            onChange={(checked) =>
              setConfiguration((current) => ({ ...current, allowNegativeBalance: checked }))
            }
          >
            Permite saldo negativo
          </Checkbox>
        </div>
        <div className="form-grid compact-fields">
          <Field label="Cor (opcional)" error={state.fieldErrors?.color?.[0]}>
            <input
              name="color"
              defaultValue={account?.color ?? ''}
              placeholder="#146B4F"
              pattern="#[0-9A-Fa-f]{6}"
            />
          </Field>
          <Field label="Ícone (opcional)" error={state.fieldErrors?.icon?.[0]}>
            <input
              name="icon"
              defaultValue={account?.icon ?? ''}
              maxLength={40}
              placeholder="banco"
            />
          </Field>
        </div>
      </details>

      {account && balanceChanged ? (
        <div className="balance-confirmation">
          <input type="hidden" name="balanceChanged" value="true" />
          <Checkbox name="confirmBalance">
            Confirmo que revisar o saldo inicial atualiza os indicadores e não cria receita.
          </Checkbox>
        </div>
      ) : null}

      <button className="primary-button" type="submit" disabled={pending}>
        {pending ? 'Salvando…' : submitLabel}
      </button>
    </form>
  )
}

function Field({
  label,
  error,
  children,
}: {
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
      {error ? <small className="field-error">{error}</small> : null}
    </label>
  )
}

function Checkbox({
  name,
  defaultChecked,
  checked,
  onChange,
  children,
}: {
  name: string
  defaultChecked?: boolean
  checked?: boolean
  onChange?: (checked: boolean) => void
  children: React.ReactNode
}) {
  return (
    <label className="checkbox-field">
      <input
        type="checkbox"
        name={name}
        defaultChecked={checked === undefined ? defaultChecked : undefined}
        checked={checked}
        onChange={onChange ? (event) => onChange(event.target.checked) : undefined}
      />
      <span>{children}</span>
    </label>
  )
}
