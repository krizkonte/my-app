# 📐 Text Box Trim - Modern CSS Typography

## 🎯 O Que Foi Implementado

### 1. **Progressive Enhancement nas Classes Display**

As classes `.display-2xl`, `.display-xl` e `.display-lg` agora usam **line-height seguro por padrão**:

```css
.display-xl {
	font-size: var(--text-6xl);
	font-weight: var(--font-weight-bold);
	line-height: var(--leading-tight); /* ✅ 1.25 - Seguro e consistente */
	letter-spacing: var(--tracking-tight);
}
```

**Comportamento:**

- **Padrão**: Usa `line-height: 1.25` (seguro, sem corte, consistente em todos browsers)
- **Opt-in**: Adicione `.text-trim` para composições super justas em browsers modernos

```html
<!-- Padrão: Seguro -->
<h1 class="display-xl">Typography</h1>

<!-- Opt-in: Composição justa -->
<h1 class="display-xl text-trim">Typography Compacta</h1>
```

---

### 2. **Classe Utilitária `.text-trim`**

Nova classe para aplicar manualmente em qualquer elemento:

```html
<!-- Exemplo 1: Aplicar em um heading -->
<h1 class="display-xl text-trim">Typography Perfeita</h1>

<!-- Exemplo 2: Aplicar em texto customizado -->
<div class="text-5xl font-bold text-trim">Título Customizado</div>

<!-- Exemplo 3: Combinar com outras classes -->
<p class="heading-lg text-trim leading-none">Texto super apertado</p>
```

**Quando usar:**

- Quando você quiser composições tipográficas **super justas**
- Em elementos que precisam **alinhar perfeitamente** com ícones ou imagens
- Para **botões** ou **badges** onde o padding precisa parecer uniforme
- Em **hero sections** ou **displays** grandes

---

## 📊 Suporte de Browsers (Dezembro 2025)

| Browser     | Versão Mínima    | Status           | % Mercado |
| ----------- | ---------------- | ---------------- | --------- |
| **Chrome**  | 133+ (Jan 2025)  | ✅ Pleno Suporte | ~65%      |
| **Safari**  | 18.2+ (Dez 2024) | ✅ Pleno Suporte | ~20%      |
| **Edge**    | 133+ (Jan 2025)  | ✅ Pleno Suporte | ~5%       |
| **Opera**   | 118+             | ✅ Pleno Suporte | ~2%       |
| **Firefox** | -                | ❌ Sem Suporte   | ~8%       |

**Cobertura Total: ~73% dos usuários globais**

---

## 🔍 Como o `text-box-trim` Funciona

### O Problema (Antes):

```
┌─────────────────┐
│   ← Half-leading (espaço extra)
│   TEXTO
│   ← Half-leading (espaço extra)
└─────────────────┘
```

Mesmo com `line-height: 1`, as fontes incluem espaço extra acima e abaixo devido às suas métricas internas. Isso causa:

- ❌ Alinhamento visual incorreto
- ❌ Padding desigual em botões
- ❌ Descentes cortados se tentar compensar

### A Solução (Depois):

```
┌─────────────────┐
│ TEXTO  ← Alinhado à altura das maiúsculas (cap)
│ ← Alinhado à baseline (alphabetic)
└─────────────────┘
```

O `text-box-trim` remove o half-leading, alinhando ao:

- **Topo**: Altura das maiúsculas (`cap`)
- **Base**: Linha de base tipográfica (`alphabetic`)

---

## 🎨 Casos de Uso Práticos

### **1. Hero Sections / Displays Grandes**

```svelte
<section class="hero">
	<h1 class="display-2xl text-trim">Design System</h1>
	<p class="body-lg">Subtitle alinhado perfeitamente</p>
</section>
```

### **2. Botões com Padding Uniforme**

```css
.button-perfect {
	padding: 12px 24px;
	font-size: 18px;
	line-height: 1;
	text-box-trim: trim-both;
	text-box-edge: cap alphabetic;
}
```

### **3. Alinhamento com Ícones**

```svelte
<div class="flex items-center gap-2">
	<Icon name="star" />
	<span class="heading-md text-trim">Favorito</span>
</div>
```

### **4. Cards com Título e Descrição**

```svelte
<div class="card">
	<h3 class="heading-lg text-trim">Card Title</h3>
	<p class="body-md">Description text perfectly aligned</p>
</div>
```

---

## ⚙️ Valores de `text-box-edge`

| Valor            | Topo Alinha em | Base Alinha em                | Uso Comum                            |
| ---------------- | -------------- | ----------------------------- | ------------------------------------ |
| `cap descent`    | Maiúsculas     | **Final dos descendentes**    | **Textos em geral** (Recomendado) ✅ |
| `cap alphabetic` | Maiúsculas     | Baseline (⚠️ corta y,g,p,q,j) | ❌ Não usar                          |
| `ex alphabetic`  | Altura do "x"  | Baseline                      | Raro                                 |
| `text`           | Half-leading   | Half-leading                  | Padrão CSS (sem trim)                |

### **🔍 Importante: `alphabetic` vs `descent`**

**`alphabetic` (BASELINE)** - Linha onde as letras "sentam":

```
DISPLAY ← Maiúsculas
──────────────── ← alphabetic para AQUI
display
     py ← Descendentes CORTADOS! ❌
```

**`descent` (FINAL DOS DESCENDENTES)** - Inclui partes de baixo:

```
DISPLAY ← Maiúsculas
──────────────── ← baseline
display
     py ← descent vai até AQUI ✅
```

**Nossa escolha:** `cap descent` - Inclui descendentes (y, g, p, q, j) e ascendentes (ponto do i).

---

## 🚀 Testando no Seu Projeto

### Como verificar se está funcionando:

1. **Abra o DevTools** (F12)
2. **Inspecione um `.display-xl`**
3. **Verifique "Computed" tab:**
   - Chrome 133+/Safari 18.2+: Verá `text-box-trim: trim-both`
   - Outros browsers: Verá apenas `line-height: 1.25`

### Teste Visual:

```html
<!-- Adicione ao seu +page.svelte para testar -->
<div class="flex gap-8 p-8">
	<!-- Sem trim (browsers antigos) -->
	<div>
		<h2 class="display-xl" style="line-height: 1.25; background: rgba(255,0,0,0.1)">Display XL</h2>
		<small>Fallback (leading-tight)</small>
	</div>

	<!-- Com trim (browsers modernos) -->
	<div>
		<h2 class="display-xl text-trim" style="line-height: 1; background: rgba(0,255,0,0.1)">
			Display XL
		</h2>
		<small>Modern (text-box-trim)</small>
	</div>
</div>
```

---

## 📚 Recursos Adicionais

- [MDN: text-box-trim](https://developer.mozilla.org/en-US/docs/Web/CSS/text-box-trim)
- [CSS Inline Layout Module Level 3](https://drafts.csswg.org/css-inline-3/#text-edges)
- [Chrome Platform Status](https://chromestatus.com/feature/6209207862861824)
- [Can I Use: text-box-trim](https://caniuse.com/mdn-css_properties_text-box-trim)

---

## 🎯 Resumo

✅ **Implementado:**

- Classes display com `line-height: 1.25` seguro por padrão
- Classe utilitária `.text-trim` para composições justas **opt-in**
- Comportamento consistente e previsível em todos os browsers

✅ **Benefícios:**

- **Previsibilidade**: Comportamento consistente por padrão
- **Controle**: Use `.text-trim` quando precisar de composições super justas
- **Segurança**: Sem corte de texto inesperado
- **Progressive Enhancement**: Melhora automática em browsers modernos quando opt-in

✅ **Quando usar `.text-trim`:**

- Displays grandes e hero sections (quando quiser composição justa)
- Botões e badges (para padding visualmente uniforme)
- Alinhamento preciso com ícones
- Qualquer texto que precise de controle fino sobre espaçamento vertical

⚠️ **Quando NÃO usar `.text-trim`:**

- Elementos com `overflow: hidden` ou `truncate`
- Textos com múltiplas linhas
- Quando precisar de compatibilidade total (Firefox ainda não suporta)

🚀 **Futuro:** Quando Firefox adicionar suporte (~Q2-Q3 2025), cobertura chegará a ~90%+
