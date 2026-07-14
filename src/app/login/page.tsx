import { Mail } from 'lucide-react'

import { PharosSessionLogo } from '@/components/brand/pharos-session-logo'
import { hasPublicEnv } from '@/config/env'
import { sanitizeNextPath } from '@/infrastructure/supabase/auth'

import { sendMagicLink, signInWithGoogle } from '../auth/actions'

const errorMessages: Record<string, string> = {
  configuration:
    'A conexão com o Supabase ainda não foi configurada neste ambiente. Consulte o guia de instalação.',
  session_expired: 'Sua sessão terminou. Entre novamente para continuar com segurança.',
  oauth: 'Não foi possível iniciar o acesso com Google. Tente novamente.',
  email: 'Informe um e-mail válido.',
  email_provider: 'Não foi possível enviar o link agora. Tente novamente em instantes.',
  callback: 'O link não pôde ser confirmado. Solicite um novo acesso.',
}

interface LoginPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams
  const error = typeof params.error === 'string' ? errorMessages[params.error] : undefined
  const next = sanitizeNextPath(typeof params.next === 'string' ? params.next : null)
  const configured = hasPublicEnv()

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="login-title">
        <PharosSessionLogo variant="full" orientation="vertical" showTagline size="md" />
        <div className="auth-copy">
          <p className="eyebrow">Acesso seguro</p>
          <h1 id="login-title">Entre no Pharos</h1>
          <p>Use Google ou receba um link de acesso no seu e-mail. Nenhuma senha será criada.</p>
        </div>

        {error ? <p className="form-message form-message-error">{error}</p> : null}
        {params.sent === '1' ? (
          <p className="form-message form-message-success">
            Link enviado. Confira sua caixa de entrada e também a pasta de spam.
          </p>
        ) : null}
        {params.signed_out === '1' ? (
          <p className="form-message form-message-success">Você saiu com segurança.</p>
        ) : null}

        <div className="auth-actions">
          <form action={signInWithGoogle}>
            <input type="hidden" name="next" value={next} />
            <button className="secondary-button auth-button" type="submit" disabled={!configured}>
              Continuar com Google
            </button>
          </form>

          <div className="auth-divider">
            <span>ou</span>
          </div>

          <form action={sendMagicLink} className="form-stack">
            <input type="hidden" name="next" value={next} />
            <label className="field">
              <span>E-mail</span>
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="voce@exemplo.com"
              />
            </label>
            <button className="primary-button auth-button" type="submit" disabled={!configured}>
              <Mail size={17} aria-hidden="true" />
              Enviar link de acesso
            </button>
          </form>
        </div>
        <small className="auth-note">
          Ao entrar, você acessa apenas os dados vinculados ao seu usuário.
        </small>
      </section>
    </main>
  )
}
