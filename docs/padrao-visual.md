# Padrão Visual — Mercadeo

Referência oficial de tipografia, cores e logos para o site institucional.

Arquivos de implementação:
- `css/variables.css` — tokens (cores, fontes, tamanhos, logos)
- `css/design-system.css` — classes utilitárias e regras por seção
- `css/style.css` — componentes do site

---

## Logos (3 variantes)

| Variante | Arquivo | Uso |
|----------|---------|-----|
| **Tipografia (footer)** | `assets/images/logo-footer.png` | Footer, materiais institucionais, OG/social |
| **Por extenso** | `assets/images/logo-extenso.png` | Header / navegação (sem tagline) |
| **Miniatura** | `assets/images/logo-miniatura.svg` | Favicon, PWA, avatar, áreas compactas |

> Quando disponível, substituir `logo-miniatura.svg` por `logo-miniatura.jpg` (ícone M3 original).

### HTML padrão

**Header (logo por extenso):**
```html
<a href="index.html" class="logo logo--extenso" aria-label="M3RCADEO — página inicial">
  <img src="assets/images/logo-extenso.png" alt="M3RCADEO" class="logo__img logo__img--extenso" width="180" height="32">
</a>
```

**Footer (logo tipografia):**
```html
<a href="index.html" class="logo logo--footer">
  <img src="assets/images/logo-footer.png" alt="M3RCADEO — Softwares e Assessoria para Marketplaces" class="logo__img logo__img--footer" width="240" height="80" loading="lazy" decoding="async">
</a>
```

**Favicon:**
```html
<link rel="icon" href="assets/images/logo-miniatura.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="assets/images/logo-miniatura.svg">
```

### Tamanhos

| Token | Valor | Contexto |
|-------|-------|----------|
| `--logo-extenso-height` | 32px | Header desktop |
| `--logo-extenso-height-sm` | 28px | Header mobile |
| `--logo-footer-width` | 240px | Footer |
| `--logo-miniatura-size` | 40px | Ícones compactos |

**Regras:**
- Nunca distorcer proporção (`height: auto` ou `width: auto`).
- Não repetir tagline em texto quando usar `logo-footer.png` (já está na imagem).
- Não usar logo tipografia no header (ocupa espaço demais).
- Não usar logo por extenso no footer (falta a tagline de posicionamento).

---

## Tipografia

### Famílias

| Token | Fonte | Uso |
|-------|-------|-----|
| `--font-sans` | Plus Jakarta Sans | Títulos, corpo, UI |
| `--font-mono` | JetBrains Mono | Eyebrows, labels técnicos, badges |

### Escala de tamanhos

| Token | Tamanho | Uso típico |
|-------|---------|------------|
| `--text-display` | clamp(2rem → 3.25rem) | Hero H1 |
| `--text-h1` | clamp(1.875rem → 2.75rem) | Título de página interna |
| `--text-h2` | clamp(1.75rem → 2.25rem) | Título de seção (`.section__title`) |
| `--text-h3` | 1.375rem | Subtítulo, título de card |
| `--text-xl` | 1.125rem | Descrição do hero |
| `--text-lead` | 1.0625rem | Parágrafo introdutório de seção |
| `--text-body` | 1rem | Corpo padrão |
| `--text-nav` | 0.9375rem | Menu, botões secundários |
| `--text-small` | 0.875rem | Descrições, links do footer |
| `--text-caption` | 0.8125rem | Labels, legal, meta |
| `--text-eyebrow` | 0.75rem | Eyebrow / badge label |

### Pesos

| Token | Valor | Uso |
|-------|-------|-----|
| `--font-weight-normal` | 400 | Texto secundário |
| `--font-weight-medium` | 500 | Nav, labels |
| `--font-weight-semibold` | 600 | Eyebrow, badges |
| `--font-weight-bold` | 700 | Subtítulos |
| `--font-weight-extrabold` | 800 | H1, H2, hero |

### Classes utilitárias

`.text-display` · `.text-h1` · `.text-h2` · `.text-h3` · `.text-lead` · `.text-body` · `.text-small` · `.text-caption` · `.text-eyebrow` · `.text-gradient` · `.text-muted` · `.text-accent`

---

## Cores (Paleta B — SaaS Dark)

### Fundos

| Token | Hex | Seção |
|-------|-----|-------|
| `--color-deep` | `#020617` | Footer |
| `--color-bg` | `#0f172a` | Página padrão |
| `--color-bg-mid` | `#0c1222` | Seções alternadas (`.section--alt`) |
| `--color-surface` | `#162032` | Cards, formulários |
| `--color-surface-hover` | `#1c2840` | Hover de cards |

### Marca

| Token | Hex | Uso |
|-------|-----|-----|
| `--color-brand` | `#6366f1` | Links, destaques secundários |
| `--color-brand-light` | `#818cf8` | Hover, gradiente de texto |
| `--color-accent` | `#06b6d4` | CTAs, badges, foco |
| `--color-accent-light` | `#22d3ee` | Eyebrows, ícones ativos |

### Texto

| Token | Hex | Uso |
|-------|-----|-----|
| `--color-text` | `#f1f5f9` | Títulos, corpo principal |
| `--color-text-muted` | `#94a3b8` | Parágrafos secundários |
| `--color-gray` | `#64748b` | Nav secundário, captions |
| `--color-white` | `#ffffff` | Títulos em seções dark |

### Estados

| Token | Hex | Uso |
|-------|-----|-----|
| `--color-success` | `#34d399` | Sucesso de formulário |
| `--color-error` | `#f87171` | Erros de validação |

---

## Seções do site

| Classe | Fundo | Texto | Logo |
|--------|-------|-------|------|
| **Header** | `--header-bg` (navy translúcido) | Nav muted / white active | `logo-extenso` |
| **Hero** | `--gradient-hero` | White + gradient accent | — |
| **`.section--default`** | `--color-bg` | `--color-text` | — |
| **`.section--alt`** | `--color-bg-mid` | `--color-text` | — |
| **`.section--dark`** | `--gradient-hero` | White / muted | — |
| **`.section--surface`** | `--color-surface` | `--color-text` | — |
| **Footer** | `--footer-bg` | `--footer-text` | `logo-footer` |

### Estrutura padrão de seção

```html
<section class="section section--alt">
  <div class="container">
    <header class="section__header">
      <span class="section__eyebrow">Eyebrow</span>
      <h2 class="section__title">Título da seção</h2>
      <p class="section__desc">Parágrafo introdutório.</p>
    </header>
    <!-- conteúdo -->
  </div>
</section>
```

---

## Checklist ao criar nova página

1. Incluir CSS: `reset → variables → style → design-system → responsive`
2. Favicon: `logo-miniatura.svg`
3. Header: `logo--extenso` + `logo-extenso.png`
4. Footer: `logo--footer` + `logo-footer.png`
5. Usar tokens de cor e tipografia — evitar hex/tamanhos soltos
6. Seções com classes `.section--*` corretas
7. Títulos com `.section__title` ou `.text-h2`, nunca tamanho manual
