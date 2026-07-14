import { ArrowRight, Landmark, Plus } from 'lucide-react'
import Link from 'next/link'

import { accountTypeLabels } from '@/domain/accounts'
import {
  calculateAvailableCash,
  calculateNetWorth,
  filterActiveAccounts,
} from '@/domain/finance/accounts'
import { cents, formatMoney } from '@/domain/finance/money'
import { requireUser } from '@/infrastructure/supabase/auth'
import {
  SupabaseFinancialAccountRepository,
  SupabaseProfileRepository,
} from '@/infrastructure/supabase/repositories'

export default async function DashboardPage() {
  const { client, user } = await requireUser()
  const [profile, accounts] = await Promise.all([
    new SupabaseProfileRepository(client).get(user.id),
    new SupabaseFinancialAccountRepository(client).list(user.id),
  ])
  const active = filterActiveAccounts(accounts)
  const archivedCount = accounts.length - active.length

  return (
    <div className="page-stack">
      <header className="page-header">
        <div>
          <p className="eyebrow">Visão geral</p>
          <h1>Olá{profile.displayName ? `, ${profile.displayName}` : ''}</h1>
        </div>
        <Link className="primary-button" href="/accounts/new">
          <Plus size={17} />
          Adicionar conta
        </Link>
      </header>

      {profile.onboardingStatus !== 'completed' ? (
        <section className="onboarding-banner">
          <div>
            <strong>Continue sua configuração</strong>
            <p>Seu progresso foi salvo na etapa {profile.onboardingStep} de 5.</p>
          </div>
          <Link className="secondary-button" href="/onboarding">
            Continuar
            <ArrowRight size={16} />
          </Link>
        </section>
      ) : null}

      <section className="metric-grid" aria-label="Indicadores financeiros">
        <article className="metric-card">
          <small>Caixa disponível</small>
          <strong>{formatMoney(calculateAvailableCash(accounts))}</strong>
          <p>Contas ativas marcadas para uso cotidiano.</p>
        </article>
        <article className="metric-card">
          <small>Patrimônio financeiro</small>
          <strong>{formatMoney(calculateNetWorth(accounts))}</strong>
          <p>Contas ativas incluídas no seu patrimônio.</p>
        </article>
        <article className="metric-card">
          <small>Contas ativas</small>
          <strong>{active.length}</strong>
          <p>
            {archivedCount
              ? `${archivedCount} arquivada${archivedCount > 1 ? 's' : ''}.`
              : 'Nenhuma conta arquivada.'}
          </p>
        </article>
      </section>

      <section className="dashboard-section" aria-labelledby="accounts-summary-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Posição atual</p>
            <h2 id="accounts-summary-title">Contas</h2>
          </div>
          <Link href="/accounts">Ver todas</Link>
        </div>
        {active.length ? (
          <div className="account-list">
            {active.slice(0, 5).map((account) => (
              <Link className="account-row" href={`/accounts/${account.id}`} key={account.id}>
                <span className="empty-icon">
                  <Landmark size={20} />
                </span>
                <span>
                  <strong>{account.name}</strong>
                  <small>{accountTypeLabels[account.accountType]}</small>
                </span>
                <strong className="account-value">
                  {formatMoney(cents(account.initialBalanceCents))}
                </strong>
              </Link>
            ))}
          </div>
        ) : (
          <div className="useful-empty">
            <h3>Comece pela sua primeira conta</h3>
            <p>Nenhum valor foi inventado. Cadastre onde seu dinheiro realmente está.</p>
            <Link className="primary-button" href="/accounts/new">
              Criar primeira conta
            </Link>
          </div>
        )}
      </section>
    </div>
  )
}
