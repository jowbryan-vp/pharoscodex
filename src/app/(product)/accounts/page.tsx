import { Archive, Plus } from 'lucide-react'
import Link from 'next/link'

import { accountTypeLabels } from '@/domain/accounts'
import { cents, formatMoney } from '@/domain/finance/money'
import { requireUser } from '@/infrastructure/supabase/auth'
import { SupabaseFinancialAccountRepository } from '@/infrastructure/supabase/repositories'

interface AccountsPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export default async function AccountsPage({ searchParams }: AccountsPageProps) {
  const { client, user } = await requireUser()
  const accounts = await new SupabaseFinancialAccountRepository(client).list(user.id)
  const params = await searchParams
  const active = accounts.filter((account) => account.status === 'active')
  const archived = accounts.filter((account) => account.status === 'archived')

  return (
    <div className="page-stack">
      <header className="page-header">
        <div>
          <p className="eyebrow">Organização</p>
          <h1>Suas contas</h1>
        </div>
        <Link className="primary-button" href="/accounts/new">
          <Plus size={17} aria-hidden="true" />
          Adicionar conta
        </Link>
      </header>
      {typeof params.success === 'string' ? (
        <p className="form-message form-message-success">Alteração salva com sucesso.</p>
      ) : null}

      {accounts.length === 0 ? (
        <section className="empty-state">
          <h2>Nenhuma conta cadastrada</h2>
          <p>
            Adicione somente as contas que você realmente usa. Nada será preenchido automaticamente.
          </p>
          <Link className="primary-button" href="/accounts/new">
            Criar primeira conta
          </Link>
        </section>
      ) : (
        <>
          <section aria-labelledby="active-accounts-title">
            <h2 id="active-accounts-title" className="section-title">
              Contas ativas ({active.length})
            </h2>
            <div className="account-list">
              {active.map((account) => (
                <AccountRow key={account.id} account={account} />
              ))}
            </div>
          </section>
          {archived.length ? (
            <details className="archived-section">
              <summary>
                <Archive size={17} aria-hidden="true" />
                Contas arquivadas ({archived.length})
              </summary>
              <div className="account-list">
                {archived.map((account) => (
                  <AccountRow key={account.id} account={account} />
                ))}
              </div>
            </details>
          ) : null}
        </>
      )}
    </div>
  )
}

function AccountRow({
  account,
}: {
  account: Awaited<ReturnType<SupabaseFinancialAccountRepository['list']>>[number]
}) {
  return (
    <Link className="account-row" href={`/accounts/${account.id}`}>
      <span
        className="account-color"
        style={{ background: account.color ?? 'var(--primary)' }}
        aria-hidden="true"
      />
      <span>
        <strong>{account.name}</strong>
        <small>
          {accountTypeLabels[account.accountType]}
          {account.institutionName ? ` · ${account.institutionName}` : ''}
        </small>
      </span>
      <strong className="account-value">{formatMoney(cents(account.initialBalanceCents))}</strong>
    </Link>
  )
}
