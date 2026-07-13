import { Plus } from 'lucide-react'
import Link from 'next/link'

import { PharosMark } from '@/components/brand/pharos-mark'

export default function DashboardPage() {
  return (
    <div className="page-stack">
      <header className="page-header">
        <div>
          <p className="eyebrow">Visão geral</p>
          <h1>Seu fluxo financeiro</h1>
        </div>
      </header>

      <section className="empty-state" aria-labelledby="empty-title">
        <span className="empty-brand" aria-hidden="true">
          <PharosMark variant="compact" size={118} animated />
        </span>
        <div className="empty-copy">
          <h2 id="empty-title">Comece pela sua primeira conta</h2>
          <p>Cadastre onde seu dinheiro está hoje para iniciar o Pharos.</p>
        </div>
        <Link className="primary-button" href="/onboarding">
          <Plus size={17} aria-hidden="true" />
          Criar primeira conta
        </Link>
      </section>
    </div>
  )
}
