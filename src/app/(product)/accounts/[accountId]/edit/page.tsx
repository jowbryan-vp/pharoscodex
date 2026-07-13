import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { AccountForm } from '@/components/accounts/account-form'
import { requireUser } from '@/infrastructure/supabase/auth'
import { SupabaseFinancialAccountRepository } from '@/infrastructure/supabase/repositories'

import { updateAccount } from '../../actions'

interface EditAccountPageProps {
  params: Promise<{ accountId: string }>
}

export default async function EditAccountPage({ params }: EditAccountPageProps) {
  const { accountId } = await params
  const { client, user } = await requireUser()
  let account
  try {
    account = await new SupabaseFinancialAccountRepository(client).get(user.id, accountId)
  } catch {
    notFound()
  }
  const action = updateAccount.bind(null, account.id)
  return (
    <div className="page-stack narrow-page">
      <header className="page-header onboarding-header">
        <Link className="icon-button" href={`/accounts/${account.id}`} aria-label="Voltar à conta">
          <ArrowLeft size={19} />
        </Link>
        <div>
          <p className="eyebrow">Editar conta</p>
          <h1>{account.name}</h1>
        </div>
      </header>
      <section className="form-panel">
        <p className="warning-note">
          Alterar o saldo inicial recalcula os indicadores. Isso não cria receita e ficará
          registrado na auditoria.
        </p>
        <AccountForm action={action} account={account} submitLabel="Salvar alterações" />
      </section>
    </div>
  )
}
