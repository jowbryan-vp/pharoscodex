# Roadmap

## Progresso da fase atual

As fases 1 e o núcleo da fase 2 estão implementados nesta branch: autenticação SSR, perfil, onboarding retomável, RLS individual, contas, arquivamento/restauração, caixa disponível e patrimônio. A ativação de um projeto Supabase e dos provedores por ambiente continua sendo uma etapa manual. Continuidade de saldo por movimentações permanece para fases posteriores.

## Fase 0: auditoria e fundação

Arquitetura, experiência vazia, validação automatizada, núcleo financeiro mínimo, documentação e base Supabase sem credenciais. Esta branch cobre esta fase.

Inclui os contratos dos dois modos de período e testes de idempotência para que as fases seguintes não assumam apenas mês-calendário.

## Fase 1: autenticação, perfil e onboarding

Projeto Supabase, autenticação SSR, RLS individual, perfil, escolha do modo de período, fluxo progressivo e criação explícita da primeira conta. Nenhum cadastro automático.

## Fase 2: contas e saldos

Contas financeiras, saldo inicial, continuidade de saldo, arquivamento, caixa disponível e patrimônio.

## Fase 3: categorias, receitas e despesas

Cadastros próprios, movimentações previstas, liquidações totais e parciais, estornos e histórico.

## Fase 4: recorrências e parcelamentos

Regras de geração idempotentes, séries editáveis, parcelas rastreáveis e receita recorrente configurável como gatilho de ciclo.

## Fase 5: cartões e faturas

Cartões, ciclos, compras, fechamento, vencimento, pagamentos parciais e prevenção de dupla contabilização.

## Fase 6: transferências, reservas e ajustes

Transferências pareadas, cofrinhos como contas, resgates, ajustes auditados e saldos negativos configuráveis.

## Fase 7: previsto, realizado e Dashboard

Indicadores explicáveis, saldo projetado, cenário conservador, próximos vencimentos, alternância entre ciclo e mês-calendário e estados vazios.

## Fase 8: pessoas e valores a receber

Pessoas relacionadas sem acesso aos dados do titular, divisões, recebimentos parciais, perdão e cancelamento.

## Fase 9: relatórios e análises

Categorias, períodos, tendências e exportações com reconciliação.

## Fase 10: simulações e recursos avançados

Cenários, contribuições e automações somente após estabilidade e validação do núcleo.

## Critério de avanço

Cada fase exige migração revisada, RLS testada, testes do domínio, lint, tipos, build e uma revisão funcional dos estados vazios e de erro.
