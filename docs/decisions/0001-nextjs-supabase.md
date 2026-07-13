# ADR 0001: Next.js, Supabase e domínio independente

- Status: aceito para a fundação
- Data: 2026-07-13

## Contexto

O repositório estava vazio e o Pharos exige interface responsiva, autenticação, PostgreSQL, operações de servidor e deploy web. Cálculos financeiros precisam permanecer testáveis sem UI ou banco. FinFlow é apenas o nome do sistema legado.

## Decisão

Usar Next.js App Router com React e TypeScript estrito, Supabase para PostgreSQL/Auth e Vercel como destino de deploy. Manter o domínio em módulos puros sem dependências desses serviços. Usar Zod nas fronteiras, Vitest para regras, ESLint e Prettier.

## Consequências

- autenticação baseada em cookies e operações de servidor podem compartilhar o mesmo projeto;
- previews da Vercel ficam disponíveis quando o repositório for vinculado;
- RLS e autorização continuam obrigatórias no banco e no servidor;
- a interface não pode importar detalhes de persistência diretamente;
- uma futura migração de framework preserva a maior parte das regras financeiras;
- Next.js exige Node.js 20.9 ou superior e manutenção ativa de patches de segurança.

## Alternativas

Vite produziria uma SPA menor, mas exigiria definir separadamente a camada de servidor para cookies, operações privilegiadas e callbacks. Foi rejeitado para a fundação por aumentar decisões operacionais sem benefício claro ao produto atual.
