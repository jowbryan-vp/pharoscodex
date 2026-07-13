# Identidade visual do Pharos

## Referências aprovadas

Os arquivos em `public/brand/` são cópias sem alteração das referências fornecidas:

- `pharos-logo-day.svg`
- `pharos-logo-night.svg`
- `pharos-mark-day.svg`
- `pharos-mark-night.svg`

O componente inline mantém o `viewBox`, a geometria do astro, o ponto de origem do feixe e todos os caminhos do farol. IDs de gradientes e grupos são gerados por instância para permitir várias marcas na mesma página.

## Tema

A preferência é `light`, `dark` ou `system`. A escolha manual persistida tem prioridade; depois vem `prefers-color-scheme`; o horário local só é usado quando a API do sistema não está disponível. O script no `<head>` aplica `data-theme` antes da hidratação.

Tema claro usa sol e tema escuro usa lua. A marca em modo automático acompanha `data-theme` por CSS, sem manter uma segunda fonte de verdade.

## Movimento

A introdução completa dura menos de 900 ms. O feixe respira lentamente a partir da lanterna e nunca gira. `prefers-reduced-motion: reduce` remove todas as animações; componentes também aceitam redução explícita para testes e apresentações.

## Variantes

`compact` preserva o símbolo completo e usa um feixe curto, contido antes do final do wordmark. É a opção para sidebar, navbar e mobile. `full` usa o feixe longo e atende onboarding, splash, landing e apresentações. Ambas compartilham exatamente a mesma geometria de farol e astro.

## Favicon e PWA

`src/app/icon.svg` é a versão simplificada com feixe reduzido e responde ao esquema de cores. O manifesto usa SVGs escaláveis enquanto os PNGs finais não forem necessários.

Para uma distribuição que exija PNG, exporte a partir de `src/app/icon.svg` com Inkscape, sem redimensionar bitmaps:

```bash
inkscape src/app/icon.svg --export-type=png --export-width=16 --export-filename=public/icons/pharos-16.png
inkscape src/app/icon.svg --export-type=png --export-width=32 --export-filename=public/icons/pharos-32.png
inkscape src/app/icon.svg --export-type=png --export-width=48 --export-filename=public/icons/pharos-48.png
inkscape src/app/icon.svg --export-type=png --export-width=192 --export-filename=public/icons/pharos-192.png
inkscape src/app/icon.svg --export-type=png --export-width=512 --export-filename=public/icons/pharos-512.png
```

Revise cada exportação em tamanho real antes de adicioná-la ao manifesto. Preserve os SVGs mestres e não edite os arquivos de referência para acomodar limitações do exportador.

## Revisão

Em desenvolvimento, abra `/dev/brand`. A rota retorna 404 em produção. Revise claro, escuro, tamanhos, orientações, animação, movimento reduzido, sidebar e onboarding em 320, 375, 768, 1024 e 1440 px.

As regras de uso e os tokens oficiais estão em `docs/BRAND_GUIDE.md`.
