# Modelo de dados inicial

## Schema implementado nesta fase

A migration `20260713222829_auth_onboarding_accounts.sql` é a fonte versionada para:

- `profiles`: 1:1 com `auth.users`, preferências BRL/pt-BR, fuso, modo financeiro e progresso do onboarding;
- `financial_accounts`: titular, tipo, saldo inicial em `bigint`, flags de indicadores e arquivamento reversível;
- `audit_events`: snapshots relevantes gerados por triggers e imutáveis para o frontend.

Nesta fase, `initial_balance_cents` também representa o saldo atual porque não existem movimentações. Ele nunca é receita. `status = archived` exige `archived_at`, e contas arquivadas permanecem no histórico sem participar dos indicadores.

As três entidades da seção implementada possuem nomes, índices e políticas definidos na migration. As demais entidades abaixo continuam como modelo futuro e ainda não existem no banco.

## Entidades

| Entidade           | Responsabilidade                   | Relações principais                       |
| ------------------ | ---------------------------------- | ----------------------------------------- |
| `UserProfile`      | Preferências do titular individual | 1:1 com `auth.users`                      |
| `FinancialAccount` | Conta central de saldo             | possui transações e liquidações           |
| `CreditCard`       | Meio de crédito e ciclo            | conta padrão e várias faturas             |
| `Category`         | Classificação hierárquica          | auto relação por `parent_id`              |
| `Transaction`      | Fato financeiro genérico           | categoria, conta, cartão e liquidações    |
| `Income`           | Detalhes de receita                | extensão 1:1 de Transaction               |
| `Expense`          | Detalhes de despesa                | extensão 1:1 de Transaction               |
| `Transfer`         | Par origem/destino                 | referência a duas contas e Transaction    |
| `InstallmentPlan`  | Contrato de parcelamento           | possui Installments                       |
| `Installment`      | Parcela individual                 | plano, transação e fatura opcional        |
| `RecurrenceRule`   | Regra de geração                   | gera transações idempotentes              |
| `FinancialCycle`   | Período iniciado por recebimento   | receita-gatilho e liquidação única        |
| `Invoice`          | Ciclo de cobrança do cartão        | cartão, compras e liquidações             |
| `Settlement`       | Pagamento ou recebimento efetivo   | transação/fatura e conta                  |
| `Person`           | Pessoa relacionada                 | divisões e recebíveis                     |
| `Receivable`       | Valor devido por pessoa            | liquidações e status explícito            |
| `AuditEvent`       | Histórico de mutações              | ator, entidade, ação e instantâneo mínimo |

## Decisões de modelagem

### Titularidade e acesso

Cada registro financeiro possui um único `user_id`. Não existem espaços, contas ou permissões compartilhadas na v1. `Person` é apenas uma referência para divisão e recebíveis e não corresponde a um usuário autorizado.

### Valores

Campos monetários usam `bigint` em centavos. A aplicação valida inteiros seguros. A moeda é o literal ISO 4217 `BRL`; não há conversão, taxa de câmbio ou segunda moeda ativa. Símbolos são responsabilidade da formatação por locale.

### Perfil e períodos

`UserProfile.financial_period_mode` aceita `income_cycle` ou `calendar_month` e `cycle_start_policy` é `on_received`. Trocar a preferência não modifica transações, competências ou liquidações.

`FinancialCycle` contém `id`, `user_id`, `trigger_income_id`, `trigger_settlement_id`, `expected_start_date`, `actual_start_date`, `end_date`, `status`, `created_at` e `closed_at`. `trigger_settlement_id` deve ser único quando preenchido. Um índice parcial deverá garantir no máximo um ciclo `open` por usuário.

O recebimento da receita-gatilho deve, na mesma transação de banco: criar a liquidação, atualizar o saldo, fechar o ciclo aberto, criar o novo ciclo e registrar auditoria. Datas previstas não executam esse fluxo.

### Transações e liquidações

`Transaction.planned_amount_cents` preserva a intenção. Cada `Settlement` registra uma realização parcial e nunca sobrescreve o previsto. Total realizado e saldo restante são derivados das liquidações válidas.

### Transferências

`Transfer` liga uma origem e um destino dentro de uma única operação lógica. A persistência deverá garantir atomicidade: os dois lados são gravados ou nenhum é.

### Cartão e fatura

Uma compra referencia o cartão e a fatura do ciclo. Ela conta para análise de despesas por competência, mas não reduz a conta bancária. A liquidação da fatura referencia a conta pagadora e não cria uma segunda despesa de consumo.

Compras no cartão pertencem à fatura correspondente. Despesas parceladas fora do cartão usam o vencimento configurado de cada parcela; receitas parceladas usam a data prevista de cada recebimento. Compra, competência, vencimento e liquidação não são colunas intercambiáveis.

### Arquivamento e auditoria

Cadastros recebem `archived_at`. Eventos financeiros preferem estorno a alteração destrutiva. `AuditEvent` registra ator, horário, entidade, operação e identificadores de correlação. Início e fim de ciclo, receita-gatilho, liquidações, transferências, ajustes, recorrências, parcelas, faturas, arquivamentos e cancelamentos são eventos auditáveis.

## Diagrama inicial

```mermaid
erDiagram
  USER_PROFILE ||--o{ FINANCIAL_ACCOUNT : owns
  USER_PROFILE ||--o{ CREDIT_CARD : owns
  USER_PROFILE ||--o{ CATEGORY : owns
  USER_PROFILE ||--o{ TRANSACTION : owns
  USER_PROFILE ||--o{ FINANCIAL_CYCLE : groups
  FINANCIAL_ACCOUNT ||--o{ SETTLEMENT : settles
  TRANSACTION ||--o{ SETTLEMENT : realizes
  CREDIT_CARD ||--o{ INVOICE : bills
  INVOICE ||--o{ TRANSACTION : contains
  INSTALLMENT_PLAN ||--o{ INSTALLMENT : creates
  RECURRENCE_RULE ||--o{ TRANSACTION : generates
  TRANSACTION ||--o{ FINANCIAL_CYCLE : triggers
  SETTLEMENT ||--o| FINANCIAL_CYCLE : starts
  PERSON ||--o{ RECEIVABLE : owes
  RECEIVABLE ||--o{ SETTLEMENT : receives
```

## Pontos pendentes de validação

- regra de incerteza para o cenário conservador;
- retenção e granularidade dos instantâneos de auditoria;
- definição de precedência quando liquidações e outros lançamentos ocorrem no mesmo dia do início do ciclo;
- necessidade de conciliação bancária e importação OFX/CSV nas fases seguintes.
