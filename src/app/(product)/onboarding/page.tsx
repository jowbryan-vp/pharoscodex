import { ArrowLeft, Check, ChevronRight, Landmark } from 'lucide-react'
import Link from 'next/link'

import { PharosSessionLogo } from '@/components/brand/pharos-session-logo'

const steps = [
  { label: 'Conta e saldo inicial', required: true },
  { label: 'Cartões', required: false },
  { label: 'Reservas', required: false },
  { label: 'Categorias', required: true },
  { label: 'Recorrências', required: false },
] as const

export default function OnboardingPage() {
  return (
    <div className="page-stack onboarding-page">
      <div className="onboarding-brand">
        <PharosSessionLogo variant="full" orientation="horizontal" showTagline size="lg" />
      </div>
      <header className="page-header onboarding-header">
        <Link className="icon-button" href="/dashboard" aria-label="Voltar ao painel">
          <ArrowLeft size={19} />
        </Link>
        <div>
          <p className="eyebrow">Configuração inicial</p>
          <h1>Prepare seu Pharos</h1>
        </div>
      </header>

      <div className="onboarding-grid">
        <ol className="step-list" aria-label="Etapas da configuração">
          {steps.map((step, index) => (
            <li className={index === 0 ? 'active-step' : undefined} key={step.label}>
              <span className="step-marker" aria-hidden="true">
                {index === 0 ? <ChevronRight size={16} /> : index + 1}
              </span>
              <span>
                <strong>{step.label}</strong>
                <small>{step.required ? 'Obrigatório' : 'Opcional'}</small>
              </span>
            </li>
          ))}
        </ol>

        <section className="setup-panel" aria-labelledby="setup-title">
          <span className="empty-icon" aria-hidden="true">
            <Landmark size={24} />
          </span>
          <div>
            <p className="eyebrow">Etapa 1 de 5</p>
            <h2 id="setup-title">Conta e saldo inicial</h2>
            <p>O cadastro será habilitado quando sua conta estiver conectada.</p>
          </div>
          <div className="pending-status">
            <Check size={16} aria-hidden="true" />
            Nenhum dado criado automaticamente
          </div>
        </section>
      </div>
    </div>
  )
}
