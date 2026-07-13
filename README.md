# Pharos

> Fase funcional atual: autenticação Supabase, onboarding persistente, contas financeiras e Dashboard real. Receitas, despesas, cartões e demais módulos continuam fora do escopo.

## Configuração desta fase

Copie `.env.example` para `.env.local`, configure um projeto Supabase e aplique as migrations. O stack local exige Docker:

```bash
npx supabase start
npx supabase db reset
npm run dev
```

Em projeto hospedado, revise o alvo antes de executar `npx supabase link --project-ref ...` e `npx supabase db push`. Sem variáveis Supabase, `/login` informa que o ambiente não está configurado; o produto não simula persistência.

Documentos operacionais: [autenticação](docs/AUTHENTICATION.md), [onboarding](docs/ONBOARDING.md), [RLS](docs/RLS.md) e [ADR 0003](docs/decisions/0003-supabase-auth-persistence.md).

Páginas e Server Actions privadas revalidam o usuário no servidor. RLS limita perfil, contas e auditoria ao titular. A aplicação não possui exclusão física de contas nem escrita frontend em `audit_events`.

Pharos é um aplicativo individual de finanças pessoais orientado a fluxo de caixa real e projetado. FinFlow é apenas o nome do sistema legado. Esta branch contém a fundação técnica da nova aplicação; os módulos financeiros completos ainda não foram implementados.

## Estado atual

- aplicação Next.js com App Router e TypeScript estrito;
- interface responsiva com estado vazio, sem dados fictícios;
- núcleo financeiro puro para regras fundamentais de caixa e patrimônio;
- contratos para mês-calendário e ciclo iniciado por recebimento efetivo;
- base opcional para clientes Supabase, sem credenciais;
- ESLint, Prettier, Vitest e build de produção configurados;
- arquitetura, regras, roadmap e modelo de dados documentados em `docs/`.

## Requisitos

- Node.js 20.9 ou superior;
- npm 10 ou superior.

## Execução

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`. Sem variáveis de ambiente, a tela de login explica que a integração ainda não foi configurada. Para habilitar autenticação e persistência, copie `.env.example` para `.env.local` e preencha somente com valores do seu projeto.

## Validação

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

Ou execute toda a sequência com:

```bash
npm run validate
```

## Documentação

- [Arquitetura](docs/ARCHITECTURE.md)
- [Regras financeiras](docs/FINANCIAL_RULES.md)
- [Modelo de dados](docs/DATA_MODEL.md)
- [Roadmap](docs/ROADMAP.md)
- [Identidade visual](docs/BRAND.md)
- [Guia oficial de marca](docs/BRAND_GUIDE.md)
- [Decisão de stack](docs/decisions/0001-nextjs-supabase.md)
- [Decisão de períodos financeiros](docs/decisions/0002-financial-periods.md)

## Segurança

Nunca adicione chaves reais ao repositório. Chaves secretas e `service_role` não podem ser expostas ao navegador. As tabelas implementadas possuem RLS com política de propriedade; novas tabelas devem seguir o mesmo requisito antes de entrar em produção.
