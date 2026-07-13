# Guia de marca do Pharos

Este documento define a base visual oficial do Pharos. Alterações de geometria, cor ou comportamento devem ser avaliadas em `/dev/brand` antes de chegar ao produto.

## Essência

O símbolo combina farol e astro para sugerir naturalmente a letra P. O farol é a haste; sol ou lua atrás da lanterna formam a parte circular. Não existe letra, contorno, sombra ou círculo adicional.

O feixe nasce sempre na lanterna. Ele comunica direção e deve permanecer presente nas versões `compact` e `full`.

## Modos

### Dia

- Astro: sol.
- Atmosfera: clareza, direção e energia.
- Paleta: amarelo, dourado e laranja suave.
- Feixe: amarelo translúcido.

### Noite

- Astro: lua.
- Atmosfera: segurança, calma e orientação.
- Paleta: branco, prata e cinza claro.
- Feixe: branco quente translúcido.

A mudança de tema não altera a geometria. Apenas astro, feixe e pequenas cores do farol mudam.

## Tema real

A marca acompanha a mesma fonte de verdade da aplicação:

1. Preferência manual persistida.
2. `prefers-color-scheme` quando a preferência for `system`.
3. Horário local somente quando a preferência do sistema não estiver disponível.

O tema é aplicado antes da hidratação para evitar flash da variante incorreta.

## Componentes

- `PharosMark`: símbolo inline, decorativo por padrão e nomeável com `title`.
- `PharosLogo`: símbolo e wordmark, horizontal ou vertical.
- `PharosLightBeam`: grupo SVG exclusivo do feixe.
- `PharosWordmark`: nome e tagline oficiais sem acoplamento ao SVG.
- `PharosBrandPreview`: superfície de homologação do laboratório.

### Compact

Use em sidebar, navbar e mobile. O feixe é curto, mas visível, e não ultrapassa o wordmark. Na sidebar aberta, use símbolo e “Pharos”; na recolhida, use somente o símbolo.

### Full

Use em onboarding, splash, landing e apresentações. O feixe pode ocupar a extensão completa do `viewBox`.

## Tokens oficiais

| Papel            | Token                  |
| ---------------- | ---------------------- |
| Sol              | `--brand-day-sun`      |
| Feixe diurno     | `--brand-day-beam`     |
| Lua              | `--brand-night-moon`   |
| Feixe noturno    | `--brand-night-beam`   |
| Farol            | `--brand-lighthouse`   |
| Texto da sidebar | `--brand-sidebar-text` |
| Tagline          | `--brand-tagline`      |

Gradientes são derivados desses tokens. Componentes não devem introduzir cores literais.

### Estados semânticos

- Hover: `--surface-hover` e `--primary-hover`.
- Ativo: `--primary-active`.
- Selecionado: `--surface-selected` ou `--sidebar-selected`.
- Desabilitado: `--disabled-opacity`.
- Erro: `--error` e `--error-surface`.
- Sucesso: `--success` e `--success-surface`.
- Alerta: `--warning` e `--warning-surface`.
- Informação: `--information` e `--information-surface`.

Elevações usam `--elevation-1`, `--elevation-2` e `--elevation-focus`. Transições usam `--transition-fast` e `--transition-standard`.

## Tipografia

- Família principal: Geist Sans.
- Display: `--brand-font-display`, 40 px.
- Título do wordmark: `--brand-font-title`, 30 px.
- Texto e legenda: `--brand-font-body`, 14 px.
- Geist Mono é reservado para códigos, IDs, valores e timestamps.
- Letter spacing permanece em zero.

## Espaçamento

A escala base é 4, 8, 12, 18 e 28 px, representada por `--brand-space-1` até `--brand-space-5`. Novas composições devem usar essa escala antes de criar valores intermediários.

## Ícones

- Use Lucide com traço padrão e tamanho entre 16 e 20 px em navegação e ações.
- Ícones acompanham o texto sem substituí-lo quando o comando não for universal.
- Botões somente com ícone precisam de `aria-label` e tooltip.
- Estados decorativos usam `aria-hidden="true"`.
- Não misture famílias de ícones nem altere o stroke individualmente sem um token semântico.

## Raios e sombras

- `--brand-radius-sm`: 4 px, detalhes internos.
- `--brand-radius-md`: 6 px, controles e ações.
- `--brand-radius-lg`: 8 px, painéis e previews.
- `--brand-shadow-soft`: elevação discreta para superfícies funcionais.

Não arredonde o próprio símbolo e não coloque o logo em uma cápsula decorativa.

## Movimento

- Interação rápida: `--brand-motion-fast`, 180 ms.
- Entrada da marca: `--brand-motion-intro`, 700 ms.
- Respiração do feixe: `--brand-motion-breathe`, 4,8 s.
- Opacidade do feixe: 0,45 → 0,70 → 0,45.

O feixe não gira nem pisca. `prefers-reduced-motion: reduce` remove as animações sem esconder nenhum elemento.

## Fundos

### Fundo claro

Use sol, farol escuro e wordmark obtido do token contextual. Nunca fixe o texto em preto.

### Fundo escuro

Use lua, farol claro e `--brand-sidebar-text` ou o token contextual equivalente. Nunca fixe o texto em branco.

## Uso correto

- Preserve proporção, `viewBox` e ponto de origem do feixe.
- Mantenha sol e lua atrás da mesma região da lanterna.
- Use `compact` em espaços de navegação e `full` em experiências de marca.
- Forneça `title` quando o símbolo carregar significado; use a versão decorativa dentro de um logo já nomeado.
- Garanta área livre mínima equivalente a `--brand-space-3` ao redor do conjunto.

## Uso incorreto

- Desenhar uma letra P, contorno ou círculo adicional.
- Mover o feixe para o sol, lua ou centro do símbolo.
- Remover o feixe das variantes oficiais.
- Alterar a geometria entre dia e noite.
- Esticar, inclinar, girar, recortar ou rasterizar o símbolo.
- Usar cores literais no componente ou reduzir contraste do wordmark.
- Aplicar brilho, sombra ou animação chamativa ao símbolo.

## Favicon

O favicon contém farol, astro e feixe reduzido. Ele usa a mesma geometria e responde a `prefers-color-scheme`. Exporte PNGs somente a partir do SVG mestre e revise 16, 32, 48, 192 e 512 px em tamanho real.

## Homologação

Em desenvolvimento, `/dev/brand` reúne dia, noite, `compact`, `full`, sidebar, onboarding, ícone, favicon, orientações, animação e movimento reduzido. A rota não existe no build de produção.

Antes de aprovar mudanças, revise 320, 375, 768, 1024 e 1440 px, confirme contraste, ausência de clipping, IDs SVG únicos e console sem erros.
