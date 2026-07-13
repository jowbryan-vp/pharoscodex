# Regras financeiras

## Conceitos de saldo

- **Caixa disponível:** soma das contas marcadas para uso imediato.
- **Patrimônio financeiro:** soma das contas marcadas como parte dos ativos financeiros.
- **Saldo projetado:** caixa realizado acrescido de entradas previstas e reduzido por saídas previstas.
- **Cenário conservador:** projeção que exclui receitas classificadas como incertas; a classificação precisa ser validada antes da implementação.

## Escrituração

1. Valores são armazenados como centavos inteiros na moeda da conta.
2. Saldo inicial estabelece uma posição em uma data, mas não é receita.
3. Transferência movimenta valor entre contas e não altera receita, despesa ou patrimônio total.
4. Transferência para reserva reduz caixa disponível quando a reserva não pertence ao caixa, mas preserva patrimônio.
5. Compra no cartão cria obrigação na fatura; não movimenta a conta pagadora.
6. Pagamento de fatura cria uma liquidação e movimenta a conta uma única vez.
7. Compras e pagamento da mesma fatura não podem ser somados como duas despesas.
8. Previsto não movimenta caixa. Somente uma liquidação efetiva altera saldo realizado.
9. Pagamentos e recebimentos parciais são eventos imutáveis vinculados ao registro previsto.
10. Estornos revertem eventos identificáveis; não apagam o histórico.

## Status explícitos

- Receita: `planned`, `partially_received`, `received`, `overdue`, `cancelled`.
- Despesa: `planned`, `partially_paid`, `paid`, `overdue`, `cancelled`.
- Fatura: `open`, `closed`, `partially_paid`, `paid`, `overdue`, `renegotiated`.
- Valor a receber: `pending`, `partially_received`, `received`, `forgiven`, `cancelled`.

Status derivados, como atrasado ou parcialmente pago, deverão preferencialmente ser calculados a partir de vencimentos e liquidações. Um status persistido só é aceitável quando houver transição de negócio auditável.

## Datas

- `created_at`: criação técnica.
- `competence_date`: período econômico ao qual pertence.
- `expected_date`: expectativa de ocorrência.
- `due_date`: vencimento contratual.
- `effective_date`: ocorrência efetiva do fato.
- `settled_at`: pagamento ou recebimento.

Uma única coluna `date` não substitui esses conceitos.

## Arquivamento

Contas, cartões, categorias e pessoas já referenciados recebem `archived_at`. Operações de exclusão física são proibidas para entidades com histórico financeiro.
