# Análise de Desempenho: src/lib/theme

Este documento analisa a performance do subsistema de temas localizado em `src/lib/theme`, cobrindo tanto o desempenho de execução (Runtime) quanto o impacto na renderização (Rendering).

## 1. Desempenho JavaScript (Core & Engine)

### Eficiência do Singleton

O `ThemeEngine` opera como um Singleton leve. O overhead de memória é irrelevante (< 5KB).

- **Gestão de Estado**: A lógica de atualização é eficiente (`O(1)` para acesso a mapas).
- **Event Listeners**: Utiliza um `Set` para subscribers, garantindo inserção/remoção rápida e evitando vazamento de memória dos componentes Svelte.

### O Problema do "Deadlock Reativo" (Crítico)

Identificado na análise do código atual:

- **Causa**: O método `registerTheme` atualiza a definição, mas não notifica subscribers. O método `setTheme` tem um "early return" se o ID do tema não mudar.
- **Consequência**: O usuário move o slider de cor, o objeto de tema interno muda, mas a UI não reage.
- **Correção Necessária**: O `ThemeEngine` deve detectar se o tema alterado é o _ativo_ e forçar uma notificação.

## 2. Desempenho de Renderização (CSS System)

### Style Recalculation

O `ThemeDomDriver` aplica temas trocando tokens CSS na `:root` ou `html`.

- **Custo**: Inserir 20-30 propriedades CSS dispara um "Recalculate Style" global.
- **Avaliação**: Para uma ação de "troca de tema", isso é aceitável (não acontece a 60fps).
- **Atenção**: No modo `ThemeCustomizer`, se o slider atualizar o DOM a cada pixel de movimento (`mousemove`), causará _thrashing_.
  - **Recomendação**: Usar `debounce` no input do slider ou garantir que apenas as CSS Variables sejam atualizadas via `style.setProperty`, sem re-escrever classes ou atributos pesados. O DOMDriver atual já faz isso bem (`injectCssVariables`), o que é positivo.

### Complexidade do CSS (Paint/Composite)

O uso de `oklch` com `calc()` aninhado é processado na thread de composição em browsers modernos.

- **Vantagem**: Animações de cor são suaves.
- **Risco**: A profundidade da cadeia de variáveis (ex: `button-bg` -> `surface-action` -> `brand-color` -> `chroma-calc`) pode custar caro em páginas com milhares de elementos. Cada elemento precisa resolver resolver essa cadeia.
  - **Teste**: Em páginas normais (< 2000 nós DOM), é imperceptível. Em Data Grids massivos, pode haver impacto.

## 3. Conclusão de Performance

O código JavaScript é sólido e leve, com exceção do bug de reatividade mencionado. O maior gargalo potencial reside na complexidade matemática do CSS, que entrega flexibilidade visual ao custo de ciclos de CPU de estilo. Para uma aplicação moderna, é um trade-off válido em troca da capacidade Multi-Tenant real.
