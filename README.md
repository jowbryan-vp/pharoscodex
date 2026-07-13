# Pharos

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

Acesse `http://localhost:3000`. A aplicação funciona no estado vazio sem variáveis de ambiente. Para iniciar a integração Supabase em uma fase futura, copie `.env.example` para `.env.local` e preencha apenas com valores do seu próprio projeto.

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

Nunca adicione chaves reais ao repositório. Chaves secretas e `service_role` não podem ser expostas ao navegador. Toda tabela financeira pertence a um único titular e deverá usar RLS com política de propriedade antes de entrar em produção.
