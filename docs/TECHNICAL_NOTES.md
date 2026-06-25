# TECHNICAL_NOTES.md — Notas Técnicas

Decisões técnicas tomadas durante o desenvolvimento, armadilhas identificadas e padrões adotados. Leitura obrigatória antes de alterar o projeto.

---

## 1. Responsividade sem dependência de media queries

### Contexto
Durante os testes em dispositivo físico, verificou-se que as media queries CSS não estavam disparando de forma consistente. O comportamento exato não foi diagnosticado (possíveis causas: zoom de acessibilidade do sistema, configuração de viewport não-padrão no browser, ou DPR incomum).

### Solução adotada
Todos os grids principais usam CSS intrínseco com `minmax(min(Xpx, 100%), 1fr)`, que colapsa colunas automaticamente conforme o espaço disponível, **sem necessidade de media query**.

```css
/* Padrão adotado — colapsa para 1 coluna quando o espaço é insuficiente */
grid-template-columns: repeat(auto-fill, minmax(min(220px, 100%), 1fr));
```

O `min(220px, 100%)` garante que cada coluna nunca exceda 100% da largura do container. Quando o container é estreito demais para duas colunas de 220px, o grid automaticamente usa 1 coluna.

### Grids afetados

| Elemento | Valor mínimo de coluna | Comportamento |
|---|---|---|
| `.steps` (Como funciona) | `min(220px, 100%)` | 4 colunas → 1 coluna |
| `.services-grid` (Serviços) | `220px` (sem min()) | 4+ colunas → 1 coluna |
| `.form-layout` (layout externo do form) | `min(360px, 100%)` | 2 colunas → 1 coluna |
| `.quote-form` (campos do form) | `min(240px, 100%)` | 2 colunas → 1 coluna |
| `.trust-grid` (Trust bar) | `min(180px, 100%)` | 4 colunas → 1 coluna |

**Nota:** `.services-grid` usa `220px` sem `min()`. Isso pode causar overflow horizontal em telas muito estreitas (<220px). Não foi considerado problema prático, pois nenhum dispositivo moderno tem viewport tão estreito.

### Media queries ainda existentes
Apesar da estratégia intrínseca, o arquivo `styles.css` ainda contém três breakpoints. Eles **complementam** (espaçamentos, tamanhos de fonte, padding) mas **não controlam** o layout de colunas.

---

## 2. Botão do header — sempre ícone, sem texto

### Contexto
O botão de WhatsApp no header originalmente continha texto ("Orçamento") ocultado via media query em mobile. Como as media queries não disparavam, o texto ficava visível e comprimia o nome "Reparo Certo" no header.

### Solução
O texto foi removido do HTML. O botão do header contém apenas o ícone SVG do WhatsApp. O `aria-label` fornece o texto acessível para leitores de tela.

```html
<button type="button" class="btn btn-primary btn-sm" data-whatsapp
        aria-label="Solicitar orçamento pelo WhatsApp">
  <svg ...><!-- ícone WhatsApp --></svg>
  <!-- sem texto visível -->
</button>
```

---

## 3. Prevenção de zoom automático no iOS

Campos de formulário com `font-size` menor que 16px fazem o iOS (Safari) aplicar zoom automático ao focar. Para evitar isso, todos os campos recebem `font-size: 16px` na media query mobile:

```css
@media (max-width: 640px) {
  .field input,
  .field select,
  .field textarea {
    font-size: 16px;
  }
}
```

---

## 4. Ícones — SVG inline

Todos os ícones do site (serviços, botões, header, logo) são SVG embutidos diretamente no HTML. Não há sprite sheet, font de ícones (ex: Font Awesome) ou arquivos `.svg` externos.

**Vantagem:** zero requisições HTTP adicionais para ícones; ícones são estilizáveis via CSS (`currentColor`, `stroke`, etc.).

**Desvantagem:** o `index.html` fica extenso. Editar um ícone requer editar o SVG diretamente no HTML.

---

## 5. Logo — SVG inline (não imagem)

O logotipo exibido no header e no rodapé é um SVG gerado inline no HTML, não uma imagem PNG/SVG externa. É um ícone geométrico simples (casa com checkmark).

As imagens PNG da pasta `logos/` existem apenas para uso em redes sociais e não são referenciadas pelo site.

---

## 6. Fonte Sora — carregada via Google Fonts

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
```

Pesos carregados: 400, 500, 600, 700 e 800.

Fallback definido no CSS: `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`.

O site funciona sem a fonte Sora (offline ou com CDN bloqueado), porém com aparência diferente.

---

## 7. `white-space: nowrap` no `.btn` e exceção no `.btn-block`

O estilo base `.btn` define `white-space: nowrap` para evitar quebra de linha em botões curtos. O `.btn-block` (botão de largura total do formulário) sobrescreve com `white-space: normal` para permitir que textos longos ("Enviar pedido pelo WhatsApp") quebrem linha quando necessário.

```css
.btn       { white-space: nowrap; }
.btn-block { white-space: normal; } /* sobrescreve */
```

---

## 8. `overflow-x: hidden` em `html` e `body`

Aplicado para prevenir scroll horizontal involuntário causado por elementos que possam ultrapassar a largura da viewport.

---

## 9. Estrutura do header — `.brand-block`

O header usa um elemento `.brand-block` (div) que agrupa o link da marca e o link do Instagram em coluna. Isso permite exibir o Instagram como "subtítulo" abaixo do nome, alinhado ao texto via `margin-left: 44px` (largura do logo 34px + gap 10px).

```
[logo 34px] [Reparo Certo]        ← .brand (link)
            [@reparocerto24h]      ← .brand-instagram (link, margin-left: 44px)
```

---

## 10. Atributo `data-whatsapp`

Os três botões de orçamento rápido (header, hero, rodapé) compartilham o seletor `[data-whatsapp]`. O `script.js` usa `querySelectorAll("[data-whatsapp]")` para adicionar o listener a todos de uma vez. O botão do formulário **não** tem esse atributo — ele usa o evento `submit` do `<form>`.
