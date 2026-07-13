# ADR 0002: Períodos financeiros híbridos

- Status: aceito
- Data: 2026-07-13

## Contexto

Usuários com renda principal recorrente organizam pagamentos pelo recebimento efetivo, enquanto autônomos e usuários sem entrada principal tendem a acompanhar meses civis. Adotar apenas mês-calendário perderia a relação entre dinheiro recebido e obrigações pagas; iniciar pela data prevista criaria ciclos sem entrada real no caixa.

## Decisão

O Pharos suporta `income_cycle` e `calendar_month` como preferência individual do usuário. No modo por recebimento, uma receita recorrente é escolhida como gatilho e a política é `on_received`: somente a liquidação efetiva abre o novo ciclo. A mesma liquidação é uma chave idempotente, fecha o ciclo aberto e cria o seguinte em uma operação atômica com auditoria.

No mês-calendário, o período vai do primeiro dia ao início do mês seguinte e nenhuma receita o inicia. Ciclos usam intervalos semifechados, com início inclusivo e fim exclusivo. A preferência cotidiana não reclassifica nem altera movimentações; relatórios poderão alternar entre os dois agrupamentos.

## Consequências

- `UserProfile` armazena o modo preferido e `cycle_start_policy`.
- `FinancialCycle` referencia a receita e a liquidação que o originaram.
- Deve existir unicidade por `trigger_settlement_id` e no máximo um ciclo aberto por usuário.
- Receita prevista participa da projeção, mas não abre ciclo nem movimenta caixa.
- Alteração de modo afeta consultas futuras, nunca o razão financeiro.
- Reverter ou cancelar um recebimento que abriu ciclo exige caso de uso explícito e evento de auditoria.
- Relatórios precisam aceitar uma dimensão de período independente da competência das movimentações.

## Alternativas rejeitadas

Usar apenas mês-calendário foi rejeitado por não representar usuários guiados por salário. Usar a data prevista foi rejeitado porque antecipa um fato financeiro que ainda não ocorreu. Recalcular e reescrever movimentações ao trocar o modo foi rejeitado por destruir rastreabilidade.
