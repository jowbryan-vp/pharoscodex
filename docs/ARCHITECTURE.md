# Arquitetura do Pharos

## Fase funcional implementada

Supabase agora é o adaptador real de autenticação e persistência para perfil, contas e auditoria. O browser inicia Google OAuth ou magic link; `/auth/callback` troca o código PKCE por cookies. `src/proxy.ts` renova a sessão, enquanto layouts e Server Actions revalidam a identidade com `getUser()` e não dependem apenas do proxy.

Server Components consultam repositórios em `src/infrastructure/supabase`; casos de uso recebem contratos e o domínio financeiro permanece sem imports de Next.js, React ou Supabase. PostgreSQL aplica propriedade, arquivamento e auditoria por migration/RLS. Sem credenciais válidas, a aplicação mostra configuração pendente em vez de fingir dados.

## Diagnóstico inicial

O repositório remoto estava vazio: zero commits, branches, arquivos, dependências, deploys, testes ou código legado. FinFlow é somente a referência nominal ao sistema anterior. Não havia versão utilizável, segredos expostos ou material reaproveitável. O risco principal era iniciar sem limites de domínio e consolidar erros financeiros na interface.

## Escolha técnica

Foi escolhido Next.js com App Router, React e TypeScript. Em comparação com uma SPA Vite, Next.js oferece uma base única para UI, rotas públicas, ações de servidor e autenticação Supabase baseada em cookies. Também possui deploy direto na Vercel sem configuração específica. A aplicação continua modular: o domínio não depende do framework e poderia ser reutilizado em outro cliente.

Supabase é a plataforma escolhida para PostgreSQL e autenticação. Esta fase cria clientes preguiçosos, repositórios, migration e políticas RLS. Nenhum projeto remoto ou credencial foi criado no repositório; a ativação exige configuração por ambiente.

## Camadas

```mermaid
flowchart TD
  UI["App Router e componentes"] --> APP["Casos de uso"]
  APP --> DOMAIN["Domínio financeiro puro"]
  APP --> PORTS["Contratos de persistência"]
  INFRA["Supabase e serviços externos"] --> PORTS
  CONFIG["Configuração validada"] --> INFRA
```

Regra de dependência: `domain` não importa módulos de `app`, `components` ou `infrastructure`. Componentes exibem resultados; não decidem classificação financeira.

## Estrutura

```text
src/
  app/                    rotas, layouts e limites de erro
  components/layout/      casca responsiva da aplicação
  config/                 validação tardia do ambiente
  domain/finance/         tipos, dinheiro e regras puras
  infrastructure/supabase adaptadores de cliente
  shared/errors/          erros tipados
docs/
  decisions/              registros de decisões
```

## Dados e segurança

- PostgreSQL é a fonte de verdade para perfil, contas e auditoria.
- A v1 é individual: cada registro financeiro possui exatamente um `user_id`; pessoas relacionadas nunca recebem acesso.
- Cada tabela de usuário terá RLS habilitada e políticas de propriedade para `authenticated`.
- A única moeda ativa é BRL e valores monetários são centavos inteiros.
- Autorização nunca usará `user_metadata` editável pelo usuário.
- A chave publicável pode existir no cliente; `service_role` e chaves secretas ficam somente no servidor e não são necessárias nesta fase.
- Clientes externos são criados dentro de funções para não quebrar build ou renderização estática sem ambiente.
- Eventos financeiros relevantes geram `AuditEvent`; registros usados recebem `archived_at` ou status equivalente.

## Períodos financeiros

`UserProfile.financial_period_mode` aceita `income_cycle` e `calendar_month`. A preferência organiza filtros, relatórios e períodos futuros, mas não altera movimentações existentes. No modo de ciclo, uma liquidação efetiva e única da receita-gatilho encerra o ciclo aberto e cria o seguinte de forma atômica e idempotente. No mês-calendário, nenhuma receita abre período.

Os intervalos de ciclo são semifechados: `actual_start_date` é inclusivo e `end_date` é exclusivo. Assim, o ciclo anterior pode terminar na mesma data em que o seguinte começa sem sobreposição lógica. A decisão completa está na ADR 0002.

## Tratamento de erros

Erros de domínio usam `AppError` e códigos estáveis. O App Router possui um limite global reversível. Mensagens de infraestrutura devem ser traduzidas antes de chegar à interface e nunca devem vazar credenciais ou detalhes de banco.

## Estado da fundação

O Dashboard representa somente contas persistidas do titular: nenhum valor, banco, gráfico ou categoria é inventado. O onboarding salva cada avanço e pode ser retomado. Autenticação, banco e mutações desta fase estão implementados, sujeitos à configuração de um projeto Supabase real.
