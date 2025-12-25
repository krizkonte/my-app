# Comparativo de Design Systems: Solução SKit vs Mercado

Este documento posiciona a solução desenvolvida frente às abordagens mais comuns de mercado (Tailwind, Material UI, CSS-in-JS).

## 1. Matriz de Comparação

| Feature             | SKit Theme System          | Tailwind CSS             | Material Design 3 (M3) | CSS-in-JS (Styled) |
| :------------------ | :------------------------- | :----------------------- | :--------------------- | :----------------- |
| **Personalização**  | **Runtime (Dinâmica)**     | Build-time (Estática)    | Runtime (Limitada)     | Runtime (Lenta)    |
| **Performance DX**  | Alta (CSS Puro)            | Alta (Utility classes)   | Média (JS Heavy)       | Baixa (Props)      |
| **Tamanho Bundle**  | **Mínimo** (Lógica no CSS) | Médio (Purge necessário) | Grande (JS Colors)     | Grande (Runtimes)  |
| **Browser Support** | Moderno (OKLCH requirido)  | Universal                | Universal              | Universal          |
| **Manutenção**      | Complexidade no CSS        | Complexidade no HTML     | Abstraído (Blackbox)   | Complexidade no JS |

## 2. Vantagens da Solução SKit

### A. Theming "Real" em Tempo de Execução

Diferente do Tailwind, onde temas precisam ser pré-definidos no `tailwind.config.js`, o SKit permite injetar um JSON de tokens a qualquer momento. Isso é crucial para aplicações **Multi-Tenant** (SaaS white-label) onde cada cliente tem sua cor e a aplicação não pode ser re-compilada.

### B. O Poder do OKLCH e Cores Relativas

Enquanto o M3 usa JavaScript (HCT library) para calcular paletas harmoniosas, o SKit usa o próprio motor de renderização do browser via CSS.

- **Vantagem**: Zero JS overhead para cálculo de cores em interações (hover/active). Animações de troca de cor rodam na GPU/Compositor.
- **Oportunidade**: Permite criar modos de alto contraste ou acessibilidade (Colorblind modes) apenas alterando a constante de calibração no CSS.

### C. Separação de Conceitos (Intents vs Surfaces)

O sistema adota uma semântica próxima ao que o **Shopify Polaris** e **Adobe Spectrum** fazem, mas com uma implementação técnica superior via `oklch`.

- Um botão não é "Azul". Ele é `Surface Action` com `Intent Brand`.
- Se o `Brand` muda para Vermelho, o botão muda automaticamente, mantendo a proporção de contraste e saturação corretas.

## 3. Oportunidades de Melhoria

### A. Dependência de Browser Moderno

O uso intensivo de `oklch` e `light-dark()` limita o suporte a browsers dos últimos 2 anos (2023+).

- **Sugestão**: Criar um script de fallback (PostCSS ou JS runtime) que converte OKLCH para HEX se detectar navegador antigo, para garantir suporte corporativo legado.

### B. Complexidade da "Engenharia CSS"

A lógica dentro de `surfaces.css` usando `clamp` e `calc` para lógica condicional (`if/else` simulado) é difícil de manter.

- **Sugestão**: Documentar extensivamente essas fórmulas mágicas ou abstraí-las em um pré-processador Sass/PostCSS que gere o CSS final mais legível.

### C. Type Safety nos Tokens

Atualmente, os tokens injetados são `Record<string, string>`.

- **Sugestão**: Usar TypeScript para forçar que todo tema tenha os tokens obrigatórios (ex: `brand-hue`, `brand-lightness`), evitando temas "quebrados" em runtime.
