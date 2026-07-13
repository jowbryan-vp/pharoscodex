import { requireUser } from '@/infrastructure/supabase/auth'
import { SupabaseProfileRepository } from '@/infrastructure/supabase/repositories'

import { updateFinancialPeriod } from './actions'

interface SettingsPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export default async function SettingsPage({ searchParams }: SettingsPageProps) {
  const { client, user } = await requireUser()
  const profile = await new SupabaseProfileRepository(client).get(user.id)
  const query = await searchParams
  return (
    <div className="page-stack narrow-page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Preferências</p>
          <h1>Configurações</h1>
        </div>
      </header>
      {query.success ? (
        <p className="form-message form-message-success">Preferência atualizada.</p>
      ) : null}
      <section className="form-panel">
        <form action={updateFinancialPeriod} className="form-stack">
          <div>
            <h2>Como organizar sua visão financeira</h2>
            <p>
              Alterar esta escolha reorganiza visualizações futuras. Nenhum lançamento ou saldo é
              reescrito.
            </p>
          </div>
          <label className="choice-card">
            <input
              type="radio"
              name="financialPeriodMode"
              value="income_cycle"
              defaultChecked={profile.financialPeriodMode === 'income_cycle'}
              required
            />
            <span>
              <strong>Recebo uma renda principal recorrente</strong>
              <small>Organização futura por ciclo de recebimento.</small>
            </span>
          </label>
          <label className="choice-card">
            <input
              type="radio"
              name="financialPeriodMode"
              value="calendar_month"
              defaultChecked={profile.financialPeriodMode === 'calendar_month'}
              required
            />
            <span>
              <strong>Tenho várias entradas ao longo do mês</strong>
              <small>Organização pelo mês do calendário.</small>
            </span>
          </label>
          <button className="primary-button" type="submit">
            Salvar preferência
          </button>
        </form>
      </section>
    </div>
  )
}
