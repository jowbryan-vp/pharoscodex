import { ArrowLeft, Pencil } from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { ArchiveAccountButton } from '@/components/accounts/archive-account-button'
import { accountTypeLabels } from '@/domain/accounts'
import { cents, formatMoney } from '@/domain/finance/money'
import { requireUser } from '@/infrastructure/supabase/auth'
import { SupabaseFinancialAccountRepository } from '@/infrastructure/supabase/repositories'

interface AccountPageProps {
  params: Promise<{ accountId: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export default async function AccountPage({ params, searchParams }: AccountPageProps) {
  const { accountId } = await params
  const { client, user } = await requireUser()
  let account
  try {
    account = await new SupabaseFinancialAccountRepository(client).get(user.id, accountId)
  } catch {
    notFound()
  }
  const query = await searchParams

  return (
    <div className="page-stack narrow-page">
      <header className="page-header onboarding-header">
        <Link className="icon-button" href="/accounts" aria-label="Voltar às contas">
          <ArrowLeft size={19} />
        </Link>
        <div>
          <p className="eyebrow">
            {account.status === 'archived' ? 'Conta arquivada' : 'Conta ativa'}
          </p>
          <h1>{account.name}</h1>
        </div>
      </header>
      {query.success ? (
        <p className="form-message form-message-success">Conta atualizada com sucesso.</p>
      ) : null}
      <section className="detail-card">
        <div className="detail-balance">
          <small>Saldo atual nesta fase</small>
          <strong>{formatMoney(cents(account.initialBalanceCents))}</strong>
          <span>
            Referência em{' '}
            {new Intl.DateTimeFormat('pt-BR').format(
              new Date(`${account.initialBalanceDate}T12:00:00`),
            )}
          </span>
        </div>
        <dl className="detail-list">
          <div>
            <dt>Tipo</dt>
            <dd>{accountTypeLabels[account.accountType]}</dd>
          </div>
          <div>
            <dt>Instituição</dt>
            <dd>{account.institutionName ?? 'Não informada'}</dd>
          </div>
          <div>
            <dt>Caixa disponível</dt>
            <dd>{account.includeInAvailableCash ? 'Incluída' : 'Não incluída'}</dd>
          </div>
          <div>
            <dt>Patrimônio financeiro</dt>
            <dd>{account.includeInNetWorth ? 'Incluída' : 'Não incluída'}</dd>
          </div>
        </dl>
        <div className="detail-actions">
          <Link className="primary-button" href={`/accounts/${account.id}/edit`}>
            <Pencil size={16} aria-hidden="true" />
            Editar conta
          </Link>
          <ArchiveAccountButton accountId={account.id} archived={account.status === 'archived'} />
        </div>
      </section>
    </div>
  )
}
