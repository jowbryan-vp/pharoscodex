import { ArrowRight, Check, Plus } from 'lucide-react'
import Link from 'next/link'

import { AccountForm } from '@/components/accounts/account-form'
import { PharosSessionLogo } from '@/components/brand/pharos-session-logo'
import { cents, formatMoney } from '@/domain/finance/money'
import { requireUser } from '@/infrastructure/supabase/auth'
import {
  SupabaseFinancialAccountRepository,
  SupabaseProfileRepository,
} from '@/infrastructure/supabase/repositories'

import {
  completeOnboarding,
  createFirstAccount,
  saveBasicProfile,
  savePeriodMode,
  startOnboarding,
} from './actions'

const labels = [
  'Boas-vindas',
  'Organização da renda',
  'Perfil básico',
  'Primeira conta',
  'Tudo pronto',
]

export default async function OnboardingPage() {
  const { client, user } = await requireUser()
  const profile = await new SupabaseProfileRepository(client).get(user.id)
  const accounts = await new SupabaseFinancialAccountRepository(client).list(user.id)
  const step = profile.onboardingStatus === 'completed' ? 5 : profile.onboardingStep
  const latestAccount = accounts[0]

  return (
    <div className="page-stack onboarding-page">
      <div className="onboarding-brand">
        <PharosSessionLogo variant="full" orientation="horizontal" showTagline size="lg" />
      </div>
      <header className="page-header">
        <div>
          <p className="eyebrow">Configuração inicial</p>
          <h1>Prepare seu Pharos</h1>
        </div>
      </header>
      <div className="onboarding-grid">
        <ol className="step-list" aria-label="Etapas da configuração">
          {labels.map((label, index) => (
            <li className={step === index + 1 ? 'active-step' : undefined} key={label}>
              <span className="step-marker" aria-hidden="true">
                {index + 1 < step ? <Check size={15} /> : index + 1}
              </span>
              <span>
                <strong>{label}</strong>
                <small>
                  {index + 1 < step ? 'Concluída' : index + 1 === step ? 'Em andamento' : 'Próxima'}
                </small>
              </span>
            </li>
          ))}
        </ol>
        <section className="setup-panel">{renderStep(step, profile, latestAccount)}</section>
      </div>
    </div>
  )
}

function renderStep(
  step: number,
  profile: Awaited<ReturnType<SupabaseProfileRepository['get']>>,
  account: Awaited<ReturnType<SupabaseFinancialAccountRepository['list']>>[number] | undefined,
) {
  if (step === 1)
    return (
      <>
        <div>
          <p className="eyebrow">Etapa 1 de 5</p>
          <h2>Você começa no controle</h2>
          <p>
            O Pharos acompanha seu dinheiro disponível e, nas próximas fases, seus compromissos
            futuros. Nenhum banco, conta ou valor vem preenchido.
          </p>
        </div>
        <form action={startOnboarding}>
          <button className="primary-button" type="submit">
            Começar configuração
            <ArrowRight size={17} />
          </button>
        </form>
      </>
    )
  if (step === 2)
    return (
      <form action={savePeriodMode} className="form-stack">
        <div>
          <p className="eyebrow">Etapa 2 de 5</p>
          <h2>Como você organiza sua renda?</h2>
          <p>
            Essa escolha organiza as visualizações e poderá ser alterada depois. Ela não cria
            salário nem movimentações.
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
            <small>Organize a visão futura a partir do recebimento principal.</small>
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
            <small>Acompanhe tudo pelo início e fim de cada mês.</small>
          </span>
        </label>
        <button className="primary-button" type="submit">
          Continuar
        </button>
      </form>
    )
  if (step === 3)
    return (
      <form action={saveBasicProfile} className="form-stack">
        <div>
          <p className="eyebrow">Etapa 3 de 5</p>
          <h2>Seu perfil básico</h2>
          <p>Confirme as preferências usadas para nomes, datas e valores.</p>
        </div>
        <label className="field">
          <span>Nome de exibição</span>
          <input
            name="displayName"
            required
            maxLength={80}
            defaultValue={profile.displayName ?? ''}
          />
        </label>
        <label className="field">
          <span>Moeda</span>
          <input value="Real brasileiro (BRL)" disabled />
        </label>
        <label className="field">
          <span>Fuso horário</span>
          <input name="timezone" required defaultValue={profile.timezone} />
        </label>
        <button className="primary-button" type="submit">
          Continuar
        </button>
      </form>
    )
  if (step === 4)
    return (
      <div className="onboarding-account-form">
        <div>
          <p className="eyebrow">Etapa 4 de 5</p>
          <h2>Cadastre sua primeira conta</h2>
          <p>
            Informe onde seu dinheiro está hoje. As sugestões podem ser ajustadas antes de salvar.
          </p>
        </div>
        <AccountForm action={createFirstAccount} submitLabel="Criar primeira conta" />
      </div>
    )
  return (
    <>
      <div>
        <p className="eyebrow">Etapa 5 de 5</p>
        <h2>Tudo pronto para começar</h2>
        {account ? (
          <p>
            <strong>{account.name}</strong> foi criada com{' '}
            {formatMoney(cents(account.initialBalanceCents))}. Caixa disponível mostra o dinheiro de
            uso cotidiano; patrimônio inclui também reservas e investimentos marcados.
          </p>
        ) : (
          <p>
            Seu perfil está configurado. Você pode cadastrar uma conta agora ou seguir para o
            painel.
          </p>
        )}
      </div>
      <div className="button-row">
        <Link className="secondary-button" href="/accounts/new">
          <Plus size={16} />
          Cadastrar outra conta
        </Link>
        <form action={completeOnboarding}>
          <button className="primary-button" type="submit">
            Ir para o Dashboard
          </button>
        </form>
      </div>
    </>
  )
}
