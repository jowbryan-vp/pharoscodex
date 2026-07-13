# Orientações para agentes

## Produto

FinFlow responde quanto dinheiro o usuário possui agora, o que ainda entra e sai, qual será o saldo projetado e qual é o cenário conservador. A experiência deve ser simples, reversível, explicável e livre de dados fictícios.

## Regras obrigatórias

- Valores monetários são centavos inteiros; nunca use ponto flutuante.
- Previsto e realizado são conceitos distintos.
- Compra no cartão aumenta a fatura, mas não reduz uma conta bancária.
- Pagamento da fatura reduz a conta uma única vez.
- Transferência interna não é receita nem despesa.
- Reserva reduz caixa disponível, mas continua no patrimônio financeiro.
- Saldo anterior não é receita do período.
- Liquidações parciais são registros próprios e não sobrescrevem o previsto.
- Entidades utilizadas são arquivadas, nunca apagadas fisicamente.
- Nada é cadastrado automaticamente para um usuário.

## Estrutura

- `src/app`: rotas e composição da interface.
- `src/components`: componentes de apresentação e layout.
- `src/domain`: regras, tipos e schemas independentes de framework.
- `src/infrastructure`: adaptadores externos, incluindo Supabase.
- `src/config`: validação de configuração.
- `src/shared`: erros e utilidades transversais.
- `docs`: decisões, regras, modelo e roadmap.

## Padrões

- TypeScript estrito, funções pequenas e nomes explícitos.
- Domínio não importa React, Next.js nem Supabase.
- Dependências externas entram por adaptadores na infraestrutura.
- Use Server Components por padrão; adicione `use client` apenas onde houver interação.
- Não inicialize SDKs ou clientes de banco no escopo do módulo.
- Estados financeiros usam uniões explícitas, nunca booleanos genéricos como `paid`.
- Valide dados nas fronteiras com Zod.
- Mantenha acessibilidade por HTML semântico, foco visível e rótulos claros.

## Práticas proibidas

- Segredos, tokens, senhas ou chaves reais no repositório.
- Dados financeiros demonstrativos no produto.
- Exclusão física de registros usados.
- Cálculo financeiro dentro de componentes React.
- Soma da fatura com suas compras como despesas duplicadas.
- Uso de `service_role` em código público.
- Tabelas públicas sem RLS e política de propriedade.
- Merge ou deploy automático sem revisão.

## Validação

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

Qualquer alteração em cálculo financeiro exige testes unitários que cubram sucesso, limites, reversão e prevenção de dupla contabilização.
