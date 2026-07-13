import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function NotFoundPage() {
  return (
    <main className="centered-page">
      <section className="error-state">
        <p className="eyebrow">404</p>
        <h1>Página não encontrada</h1>
        <Link className="secondary-button" href="/dashboard">
          <ArrowLeft size={17} aria-hidden="true" />
          Voltar ao início
        </Link>
      </section>
    </main>
  )
}
