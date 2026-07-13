# Onboarding

O fluxo possui cinco etapas persistidas em `profiles.onboarding_step`: boas-vindas, organização da renda, perfil básico, primeira conta e conclusão. `onboarding_status` distingue `not_started`, `in_progress` e `completed`.

Cada avanço salva antes de renderizar a etapa seguinte. Reabrir `/onboarding` retoma o maior passo persistido. Nenhum dado financeiro é criado até o usuário enviar o formulário da conta.

As opções de renda são exibidas em linguagem cotidiana e persistidas como `income_cycle` ou `calendar_month`. BRL e pt-BR são fixos nesta versão; o fuso precisa ser confirmado. Na primeira conta, as flags são sugeridas pelo tipo, permanecem editáveis e as opções menos comuns ficam recolhidas.

Concluir atualiza o perfil, gera auditoria pelo trigger do banco e segue para o Dashboard. O usuário pode criar outra conta antes de concluir. A preferência financeira também pode ser alterada em `/settings` sem reescrever saldos ou lançamentos.
