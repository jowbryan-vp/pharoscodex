# Regras financeiras

## Regras executáveis desta fase

Sem movimentações, `saldo atual = initial_balance_cents`. Caixa disponível e patrimônio somam somente contas `active` com a flag correspondente. Contas arquivadas contribuem com zero para os indicadores.

As sugestões por tipo são editáveis: corrente, digital e dinheiro entram nos dois indicadores; poupança, reserva e investimento entram somente no patrimônio. Valor negativo só é válido quando `allow_negative_balance` estiver ativo. Formatação monetária ocorre por `Intl.NumberFormat`, fora das regras de soma.

## Escopo da primeira versão

- O produto se chama Pharos; FinFlow identifica apenas o legado.
- Cada dado financeiro pertence a um único titular.
- A moeda é exclusivamente BRL e todo valor é armazenado em centavos inteiros.
- Formatação usa locale `pt-BR`; regras de domínio não contêm o símbolo `R$`.
- Não existem conversão cambial, contas compartilhadas ou permissões colaborativas.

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

## Períodos financeiros

- `calendar_month` acompanha o primeiro e o último dia do mês sem receita-gatilho.
- `income_cycle` usa uma receita recorrente escolhida pelo usuário.
- A política padrão é `cycleStartPolicy = "on_received"`.
- Receita prevista aparece na projeção, mas não inicia ciclo nem altera caixa.
- A liquidação recebida aumenta a conta, fecha o ciclo aberto, inicia o seguinte e gera auditoria.
- `trigger_settlement_id` é único e impede ciclos duplicados pelo mesmo recebimento.
- Alterar o modo modifica agrupamentos, filtros, relatórios e períodos futuros, nunca movimentações existentes.
- Cancelar ou desmarcar um recebimento que iniciou ciclo exige correção explícita; rollback silencioso é proibido.
- O saldo das contas permanece contínuo mesmo quando o ciclo atravessa meses civis.

## Parcelamentos

- Compra no cartão pertence à fatura determinada pelo ciclo do cartão.
- Despesa parcelada fora do cartão pertence ao vencimento configurado de cada parcela.
- Receita parcelada pertence à data prevista de cada recebimento.
- Data da compra, competência, vencimento e liquidação efetiva permanecem separadas.

## Auditoria

Devem gerar `AuditEvent`: início e encerramento de ciclo, criação e edição de receita-gatilho, recebimento, pagamento, transferência, ajuste de saldo, alteração de recorrência ou parcelas, pagamento de fatura, arquivamento e cancelamento.

## Arquivamento

Contas, cartões, categorias e pessoas já referenciados recebem `archived_at`. Operações de exclusão física são proibidas para entidades com histórico financeiro.
