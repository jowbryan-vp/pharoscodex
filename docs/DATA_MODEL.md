# Modelo de dados inicial

Este documento é um rascunho normalizado. Nomes finais, índices e políticas serão definidos antes da primeira migração.

## Entidades

| Entidade           | Responsabilidade                 | Relações principais                       |
| ------------------ | -------------------------------- | ----------------------------------------- |
| `UserProfile`      | Preferências do proprietário     | 1:1 com `auth.users`                      |
| `FinancialAccount` | Conta central de saldo           | possui transações e liquidações           |
| `CreditCard`       | Meio de crédito e ciclo          | conta padrão e várias faturas             |
| `Category`         | Classificação hierárquica        | auto relação por `parent_id`              |
| `Transaction`      | Fato financeiro genérico         | categoria, conta, cartão e liquidações    |
| `Income`           | Detalhes de receita              | extensão 1:1 de Transaction               |
| `Expense`          | Detalhes de despesa              | extensão 1:1 de Transaction               |
| `Transfer`         | Par origem/destino               | referência a duas contas e Transaction    |
| `InstallmentPlan`  | Contrato de parcelamento         | possui Installments                       |
| `Installment`      | Parcela individual               | plano, transação e fatura opcional        |
| `RecurrenceRule`   | Regra de geração                 | gera transações idempotentes              |
| `Invoice`          | Ciclo de cobrança do cartão      | cartão, compras e liquidações             |
| `Settlement`       | Pagamento ou recebimento efetivo | transação/fatura e conta                  |
| `Person`           | Pessoa relacionada               | divisões e recebíveis                     |
| `Receivable`       | Valor devido por pessoa          | liquidações e status explícito            |
| `AuditEvent`       | Histórico de mutações            | ator, entidade, ação e instantâneo mínimo |

## Decisões de modelagem

### Valores

Campos monetários usam `bigint` em centavos. A aplicação valida inteiros seguros. A moeda pertence à conta e usa código ISO 4217; conversão de moeda fica fora do escopo inicial.

### Transações e liquidações

`Transaction.planned_amount_cents` preserva a intenção. Cada `Settlement` registra uma realização parcial e nunca sobrescreve o previsto. Total realizado e saldo restante são derivados das liquidações válidas.

### Transferências

`Transfer` liga uma origem e um destino dentro de uma única operação lógica. A persistência deverá garantir atomicidade: os dois lados são gravados ou nenhum é.

### Cartão e fatura

Uma compra referencia o cartão e a fatura do ciclo. Ela conta para análise de despesas por competência, mas não reduz a conta bancária. A liquidação da fatura referencia a conta pagadora e não cria uma segunda despesa de consumo.

### Arquivamento e auditoria

Cadastros recebem `archived_at`. Eventos financeiros preferem estorno a alteração destrutiva. `AuditEvent` registra ator, horário, entidade, operação e identificadores de correlação.

## Diagrama inicial

```mermaid
erDiagram
  USER_PROFILE ||--o{ FINANCIAL_ACCOUNT : owns
  USER_PROFILE ||--o{ CREDIT_CARD : owns
  USER_PROFILE ||--o{ CATEGORY : owns
  USER_PROFILE ||--o{ TRANSACTION : owns
  FINANCIAL_ACCOUNT ||--o{ SETTLEMENT : settles
  TRANSACTION ||--o{ SETTLEMENT : realizes
  CREDIT_CARD ||--o{ INVOICE : bills
  INVOICE ||--o{ TRANSACTION : contains
  INSTALLMENT_PLAN ||--o{ INSTALLMENT : creates
  RECURRENCE_RULE ||--o{ TRANSACTION : generates
  PERSON ||--o{ RECEIVABLE : owes
  RECEIVABLE ||--o{ SETTLEMENT : receives
```

## Pontos pendentes de validação

- suporte inicial apenas a BRL ou arquitetura multimoeda desde a primeira migração;
- tratamento de conta conjunta e compartilhamento familiar;
- regra de incerteza para o cenário conservador;
- competência de compras parceladas: compra, parcela ou fechamento;
- retenção e granularidade dos instantâneos de auditoria;
- necessidade de conciliação bancária e importação OFX/CSV nas fases seguintes.
