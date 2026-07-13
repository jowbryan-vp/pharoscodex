# Arquitetura do Pharos

## Diagnóstico inicial

O repositório remoto estava vazio: zero commits, branches, arquivos, dependências, deploys, testes ou código legado. FinFlow é somente a referência nominal ao sistema anterior. Não havia versão utilizável, segredos expostos ou material reaproveitável. O risco principal era iniciar sem limites de domínio e consolidar erros financeiros na interface.

## Escolha técnica

Foi escolhido Next.js com App Router, React e TypeScript. Em comparação com uma SPA Vite, Next.js oferece uma base única para UI, rotas públicas, ações de servidor e autenticação Supabase baseada em cookies. Também possui deploy direto na Vercel sem configuração específica. A aplicação continua modular: o domínio não depende do framework e poderia ser reutilizado em outro cliente.

Supabase será a plataforma de PostgreSQL e autenticação, mas esta fase cria somente adaptadores preguiçosos e configuração de ambiente. Nenhum projeto, schema remoto ou credencial foi criado. A persistência começa depois da validação do modelo e das políticas RLS.

## Camadas

```mermaid
flowchart TD
  UI["App Router e componentes"] --> APP["Casos de uso futuros"]
  APP --> DOMAIN["Domínio financeiro puro"]
  APP --> PORTS["Contratos de persistência futuros"]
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

- PostgreSQL é a fonte de verdade futura.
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

O Dashboard representa corretamente uma conta nova: nenhum valor, banco, gráfico ou categoria é inventado. O onboarding expõe a sequência prevista sem persistir formulários incompletos. Autenticação, banco e mutações pertencem à Fase 1.
