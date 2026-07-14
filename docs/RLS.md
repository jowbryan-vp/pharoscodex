# Row Level Security

## Matriz de acesso

| Tabela               | SELECT   | INSERT          | UPDATE        | DELETE        |
| -------------------- | -------- | --------------- | ------------- | ------------- |
| `profiles`           | próprio  | próprio         | próprio       | não concedido |
| `financial_accounts` | próprias | próprias        | próprias      | não concedido |
| `audit_events`       | próprios | trigger interno | não concedido | não concedido |

As policies usam o papel `authenticated` e `(select auth.uid())` para avaliação única. `financial_accounts.user_id` possui índice e trigger de imutabilidade. `UPDATE` possui `USING` e `WITH CHECK`, impedindo transferência de titularidade.

Auditoria é append-only para a aplicação. Funções `security definer` ficam no schema `private`, usam `search_path = ''` e não concedem execução aos papéis públicos. Elas registram criação, edição, arquivamento, restauração, mudança do saldo inicial, mudança do período e conclusão do onboarding.

## Testes

`src/infrastructure/supabase/migration.test.ts` verifica invariantes da migration no pipeline sem banco. `supabase/tests/database/rls.test.sql` usa pgTAP contra o Postgres local:

```bash
npx supabase start
npx supabase db reset
npx supabase test db
```

Antes de produção, execute também os advisors de segurança e performance no projeto vinculado. Eles não foram executados remotamente porque este repositório não está ligado a um projeto Supabase real.
