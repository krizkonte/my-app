# Estrutura do Sistema de Temas e Fundamentos

## 1. Visão Geral da Arquitetura

O sistema de temas foi projetado seguindo uma arquitetura hexagonal (Ports & Adapters), separando claramente a lógica de negócios (Core), a aderência à plataforma (DOM Driver) e a reatividade do framework (Svelte Adapter).

### Diagrama Lógico

```mermaid
graph TD
    A[Svelte Components] -->|Consome| B(Svelte Adapter)
    B -->|Usa| C{ThemeEngine Core}
    C -->|Notifica| D[ThemeDomDriver]
    D -->|Manipula| E[DOM / CSS Variables]
    E -->|Reflete em| F[CSS System / OKLCH]
```

## 2. Componentes Principais

### Core (`src/lib/theme/core`)

O "cérebro" do sistema é agnóstico de framework.

- **ThemeEngine.ts**: Classeシングleton responsável por gerenciar o estado (`themeId`, `colorScheme`). Mantém o registro de todos os temas disponíveis e persiste a escolha do usuário.
- **ThemeDomDriver.ts**: Responsável por "materializar" o tema no navegador. Ele traduz o estado do Engine em atributos HTML (`data-theme`, `class="dark"`) e Variáveis CSS (Custom Properties) injetadas no diretamente no elemento `html` (root).

### Svelte Adapter (`src/lib/theme/svelte`)

A camada de cola que torna o sistema reativo para o Svelte 5.

- **adapter.svelte.ts**: Utiliza "Runes" (`$state`) para expor o estado do `ThemeEngine`. Isso permite que componentes reajam instantaneamente a mudanças de tema sem subscriber hell.

### CSS System (`src/lib/styles`)

O motor visual, construído sobre **CSS Modules Level 5**.

- **Fundamento Matemático**: Utiliza `oklch` e Sintaxe Relativa de Cores (`from var(...)`).
- **Intents e Surfaces**:
  - **Intent**: A "intenção" da cor (Brand, Danger, Neutral).
  - **Surface**: Onde a cor é aplicada (Background, Text, Border).
  - **Cálculo**: As cores não são estáticas; são calculadas em tempo real pelo browser usando fórmulas (ex: `calc(c * var(--intent-chroma-bg))`).

## 3. Fluxo de Dados

1. **Input**: O usuário seleciona um tema via UI (`ThemeCustomizer`).
2. **Action**: `engine.setTheme('custom')` é chamado.
3. **State Change**: O `ThemeEngine` atualiza seu estado interno.
4. **Notify**: O `ThemeDomDriver` (assinante) recebe o novo estado.
5. **Driver Exec**:
   - Limpa variáveis antigas.
   - Injeta novos tokens como `--brand-base`, `--brand-chroma`.
6. **Browser Render**: O CSS recalcula todas as cores derivadas (`surface-app`, `text-fluent`) baseadas nos novos tokens primários.

## 4. Diferenciais Técnicos

- **Core Agnóstico**: O mesmo sistema pode ser portado para React, Vue ou Vanilla JS apenas trocando o Adapter.
- **CSS Logic**: Grande parte da lógica de visualização (contraste, hover states) foi movida do JS para o CSS, permitindo temas levíssimos que definem apenas "sementes" (seed colors), enquanto o CSS expande isso em uma paleta completa.
