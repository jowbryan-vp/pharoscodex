'use client'

import { CircleAlert, RotateCcw } from 'lucide-react'

interface ErrorPageProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <main className="centered-page">
      <section className="error-state" aria-labelledby="error-title">
        <span className="empty-icon error-icon" aria-hidden="true">
          <CircleAlert size={24} />
        </span>
        <h1 id="error-title">Não foi possível carregar esta página</h1>
        <p>Tente novamente. Nenhuma alteração financeira foi realizada.</p>
        <button className="primary-button" type="button" onClick={reset}>
          <RotateCcw size={17} aria-hidden="true" />
          Tentar novamente
        </button>
      </section>
    </main>
  )
}
