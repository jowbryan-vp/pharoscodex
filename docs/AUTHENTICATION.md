# Autenticação

## Fluxos

O Pharos usa Supabase Auth sem senha tradicional. Google OAuth e magic link iniciam em `/login`. O callback `/auth/callback` troca o código PKCE pela sessão e aceita somente um `next` interno. `src/proxy.ts` renova cookies; páginas e ações privadas revalidam o usuário no servidor com `getUser()`.

Sessão ausente ou expirada redireciona para `/login?error=session_expired`. O logout invalida a sessão e retorna uma mensagem neutra. Erros de provedor não expõem respostas internas.

## Variáveis

```env
NEXT_PUBLIC_SUPABASE_URL=https://PROJECT_REF.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
```

A chave publicável pode chegar ao navegador e trabalha com RLS. Nunca use `service_role` no aplicativo.

## Configuração do Supabase

1. Crie um projeto por ambiente ou defina uma estratégia explícita para desenvolvimento, preview e produção.
2. Em Authentication > URL Configuration, configure a Site URL e adicione os callbacks permitidos.
3. Habilite Email. O template padrão de magic link funciona com o callback informado por `emailRedirectTo`.
4. Habilite Google e informe Client ID/Secret criados no Google Cloud.
5. No Google Cloud, autorize `https://PROJECT_REF.supabase.co/auth/v1/callback`.

URLs da aplicação a permitir no Supabase:

- `http://localhost:3000/auth/callback`
- `https://SEU-PREVIEW.vercel.app/auth/callback`
- `https://SEU-DOMINIO/auth/callback`

No Supabase local, o callback do provedor Google é `http://127.0.0.1:54321/auth/v1/callback`.

## Limitações

Não há senha, recuperação de senha ou MFA nesta fase. O repositório não contém credenciais nem prova que os provedores estejam funcionando em produção; isso exige teste no projeto real de cada ambiente.
