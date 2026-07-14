import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

import { AccountForm } from '@/components/accounts/account-form'

import { createAccount } from '../actions'

export default function NewAccountPage() {
  return (
    <div className="page-stack narrow-page">
      <header className="page-header onboarding-header">
        <Link className="icon-button" href="/accounts" aria-label="Voltar às contas">
          <ArrowLeft size={19} />
        </Link>
        <div>
          <p className="eyebrow">Nova conta</p>
          <h1>Onde está seu dinheiro?</h1>
        </div>
      </header>
      <section className="form-panel">
        <AccountForm action={createAccount} submitLabel="Criar conta" />
      </section>
    </div>
  )
}
