# ADR 0003: Supabase Auth SSR e persistência protegida por RLS

- Status: aceita
- Data: 2026-07-13

## Contexto

O Pharos precisa de login sem senha, sessão SSR e isolamento individual forte. Filtrar por usuário somente no frontend seria insuficiente, e usar uma chave privilegiada no servidor ampliaria desnecessariamente o impacto de falhas.

## Decisão

Usar Supabase Auth com Google OAuth e magic link em PKCE, cookies SSR renovados por `proxy.ts` e revalidação de identidade dentro de páginas e Server Actions. Usar a chave publicável em ambos os clientes e delegar autorização a RLS por `auth.uid()`.

Perfis são criados por trigger ao surgir `auth.users`; isso não cria dados financeiros. Contas só surgem por ação explícita. Auditoria relevante é gerada por triggers privados e não pode ser modificada pelo frontend. Repositórios Supabase implementam fronteiras da aplicação; o domínio financeiro não importa o SDK.

## Consequências

Rotas continuam seguras mesmo se o proxy for contornado, e erros de filtro na UI não atravessam o isolamento do banco. A configuração exige URLs corretas em Supabase e Google para cada ambiente. Testes integrais de autenticação dependem de um projeto local ou remoto real e não podem ser inferidos apenas pelo build.
