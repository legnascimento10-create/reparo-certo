# RESPONSIVE.md — Estratégia de Responsividade

---

## Estratégia principal: CSS Grid Intrínseco

A maior parte do comportamento responsivo do site **não depende de media queries**. Em vez disso, usa-se CSS Grid com a combinação `minmax(min(Xpx, 100%), 1fr)`, que faz os grids colapsarem automaticamente conforme o espaço disponível.

### Como funciona

```css
grid-template-columns: repeat(auto-fill, minmax(min(220px, 100%), 1fr));
```

- `auto-fill`: cria o máximo de colunas que cabem no container
- `min(220px, 100%)`: cada coluna tem mínimo de 220px, **mas nunca ultrapassa 100% do container**
- Quando o container é estreito demais para duas colunas de 220px, o grid automaticamente usa 1 coluna

**Resultado:** em telas largas = múltiplas colunas. Em telas estreitas = 1 coluna. Sem media queries.

### Por que esta abordagem foi adotada

Durante os testes em dispositivo físico, as media queries CSS não estavam disparando de forma consistente. A causa exata não foi diagnosticada. A solução intrínseca resolve o problema independentemente de qualquer configuração de viewport.

---

## Grids e seus comportamentos

| Elemento | Classe CSS | Valor mínimo | Tipo de colapso |
|---|---|---|---|
| Grade de serviços | `.services-grid` | `220px` | 4+ col → 1 col |
| Como funciona | `.steps` | `min(220px, 100%)` | 4 col → 1 col |
| Layout do formulário | `.form-layout` | `min(360px, 100%)` | 2 col → 1 col |
| Campos do formulário | `.quote-form` | `min(240px, 100%)` | 2 col → 1 col |
| Trust bar | `.trust-grid` | `min(180px, 100%)` | 4 col → 1 col |

**Diferença importante:** `.services-grid` usa `220px` (sem `min()`). Isso significa que em viewports com menos de 220px pode ocorrer overflow horizontal. Esta limitação foi aceita, pois não há dispositivos móveis modernos com viewport tão estreita em uso prático.

---

## Media queries existentes

Apesar da estratégia intrínseca, o arquivo `styles.css` contém três breakpoints. Eles **não controlam o layout de colunas** — servem apenas para ajustes de padding, tamanho de fonte e comportamentos específicos.

### `@media (max-width: 680px)`
```css
.trust { padding: 44px 0; }
.site-footer { padding: 44px 0 22px; }
```
Ajuste de espaçamento em tablet pequeno.

### `@media (max-width: 640px)`
Ajustes gerais para smartphones. Inclui:
- `.section` — reduz padding de 80px para 56px
- `.hero-inner` — reduz padding de 80px para 52px
- `.hero-buttons` — muda de `display: flex` para `display: block`; cada botão vira `width: 100% !important`
- `.header-inner` — reduz altura de 72px para 68px
- `.brand-name` — reduz fonte de 1.2rem para 1rem
- `.brand-instagram` — ajusta `margin-left` de 44px para 40px
- `.nav-instagram-text` — reduz fonte de 0.82rem para 0.76rem
- `.header-actions .btn-sm` — ajusta padding e fonte
- `.services-grid` — reduz gap de 16px para 12px
- `.service-card` — reduz padding
- `.step` — reduz padding
- `.quote-form` — força `grid-template-columns: 1fr` (1 coluna explícita)
- `.field input, .field select, .field textarea` — `font-size: 16px` (previne zoom iOS)
- `.trust-grid` — força `grid-template-columns: 1fr 1fr` (2 colunas explícitas no mobile)
- `.footer-inner` — muda de flexbox row para flexbox column

### `@media (max-width: 480px)`
Ajustes para telas muito pequenas:
- `.section` — reduz padding para 48px
- `.hero-inner` — reduz padding para 44px
- `.service-card` — reduz padding e border-radius
- `.service-icon` — reduz tamanho
- `.footer-links` — muda para coluna

### `@media (prefers-reduced-motion: reduce)`
```css
html { scroll-behavior: auto; }
.btn, .service-card { transition: none; }
```
Respeita preferência de sistema por menos animações.

---

## Comportamento dos botões no hero (mobile)

Os botões do hero têm tratamento especial para mobile via media query `640px`:

```css
@media (max-width: 640px) {
  .hero-buttons { display: block; gap: 0; }
  .hero-buttons .btn {
    display: flex !important;
    width: 100% !important;
    max-width: 100% !important;
    box-sizing: border-box !important;
    white-space: normal !important;
    text-align: center;
    margin-bottom: 10px;
  }
  .hero-buttons .btn:last-child { margin-bottom: 0; }
}
```

O uso de `!important` foi necessário para sobrescrever especificidade do `.btn` base.

---

## Prevenção de scroll horizontal

```css
html {
  max-width: 100vw;
  overflow-x: hidden;
}
body {
  max-width: 100vw;
  overflow-x: hidden;
}
```

Aplicado tanto em `html` quanto em `body` para garantir que nenhum elemento cause scroll horizontal indesejado.

---

## Limitações conhecidas

1. **Media queries inconsistentes:** Como descrito acima, as media queries podem não disparar em alguns dispositivos com configurações não-padrão de zoom/viewport. A estratégia intrínseca mitiga isso, mas os breakpoints de padding e fontes ainda dependem das media queries.

2. **`.services-grid` sem `min()`:** Pode causar overflow em viewports abaixo de 220px (inexistentes na prática).

3. **Sem testes em dispositivos específicos:** A auditoria não identificou documentação de quais dispositivos foram testados além do dispositivo físico do proprietário.
