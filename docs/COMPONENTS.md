# COMPONENTS.md — Componentes e Seções

Documentação de cada seção do site conforme existe em `index.html` e `styles.css`.

---

## 1. Header (`.site-header`)

**Objetivo:** Navegação fixa no topo com identidade visual, link para Instagram e acesso rápido ao WhatsApp.

**Comportamento:** Sticky (`position: sticky; top: 0`). Permanece visível durante o scroll. Usa `backdrop-filter` para efeito de desfoque sobre o conteúdo abaixo.

**Estrutura HTML:**
```
<header class="site-header" id="topo">
  <div class="container header-inner">
    <div class="brand-block">
      <a class="brand">            ← logo SVG + "Reparo Certo"
      <a class="brand-instagram">  ← ícone Instagram + "@reparocerto24h"
    </div>
    <nav class="header-actions">
      <button data-whatsapp>       ← ícone WhatsApp (sem texto)
    </nav>
  </div>
</header>
```

**Classes CSS principais:**
- `.site-header` — container sticky com backdrop-filter
- `.header-inner` — flexbox, altura 72px, justify-content: space-between
- `.brand-block` — flexbox coluna, agrupa nome e instagram
- `.brand` — link com logo SVG + nome
- `.brand-mark` — SVG do logo (34×34px)
- `.brand-name` — texto "Reparo Certo" em font-weight 800
- `.brand-instagram` — link do Instagram como subtítulo, margin-left: 44px
- `.nav-instagram` — estilos do link Instagram
- `.header-actions` — container dos botões direita
- `.wa-icon` — classe do SVG do WhatsApp nos botões

**Arquivos:** `index.html` (linhas 22–48), `styles.css` (seção `Header`)

---

## 2. Hero (`.hero`)

**Objetivo:** Primeira seção visível, apresenta o serviço com CTA principal para WhatsApp e secundário para serviços.

**Estrutura HTML:**
```
<section class="hero">
  <div class="container hero-inner">
    <p class="eyebrow eyebrow-light">Atendimento em Ariquemes e região</p>
    <h1 class="hero-title">O reparo que você precisa, <span class="amber">na hora certa.</span></h1>
    <p class="hero-subtitle">Elétrica, hidráulica, montagem e muito mais — para sua casa ou negócio.</p>
    <div class="hero-buttons">
      <button data-whatsapp>Falar no WhatsApp</button>   ← CTA primário
      <a href="#servicos">Ver serviços</a>               ← CTA secundário
    </div>
  </div>
</section>
```

**Conteúdo fixo (texto atual):**
- Eyebrow: "Atendimento em Ariquemes e região"
- Título: "O reparo que você precisa, na hora certa."
- Subtítulo: "Elétrica, hidráulica, montagem e muito mais — para sua casa ou negócio. Orçamento gratuito direto no WhatsApp."
- Botão primário: "Falar no WhatsApp"
- Botão secundário: "Ver serviços" (ancora para `#servicos`)

**Classes CSS principais:**
- `.hero` — fundo petróleo com radial-gradient
- `.hero-inner` — padding 80px 24px 88px, max-width 880px
- `.hero-title` — `clamp(2rem, 6vw, 3.8rem)`, font-weight 800
- `.hero-subtitle` — `clamp(1rem, 2.2vw, 1.25rem)`, cor #C8D4D9
- `.hero-buttons` — flexbox com gap 12px; em mobile vira `display: block`
- `.eyebrow` — texto uppercase, letra-spacing 0.18em, com linha âmbar à esquerda
- `.eyebrow-light` — variação com cor #9DB0B8 (para fundo escuro)
- `.btn-outline-light` — botão "Ver serviços" (borda translúcida sobre fundo escuro)

**Arquivos:** `index.html` (linhas 51–67), `styles.css` (seção `Hero`)

---

## 3. Serviços (`.services-grid`) — `id="servicos"`

**Objetivo:** Listar os serviços oferecidos em grid visual com ícones.

**Estrutura:** Lista `<ul>` com 10 itens `<li class="service-card">`. O 10º card é especial.

**Serviços listados (ordem exata no HTML):**
1. Instalação de suporte para TV
2. Instalação de ventilador de teto
3. Troca de chuveiros
4. Troca de torneiras
5. Instalação de cortinas e persianas
6. Instalação de quadros e prateleiras
7. Pequenos reparos elétricos
8. Pequenos reparos hidráulicos
9. Manutenção residencial em geral
10. **Outros serviços** *(card especial — ver abaixo)*

**Card "Outros serviços" — comportamento especial:**
- Classe adicional: `service-card-outros`
- `id="card-outros"`
- Atributos: `role="button"`, `tabindex="0"` (clicável via teclado)
- Ao clicar/pressionar Enter ou Espaço:
  1. Seleciona "Outro" no `<select id="servico">` do formulário
  2. Rola suavemente até a seção `#orcamento`
  3. Foca no campo `<textarea id="descricao">` após 500ms
- Borda tracejada, cursor pointer, fundo levemente diferenciado

**Ícones:** Todos são SVGs inline desenhados especificamente para cada serviço. Nenhum ícone vem de biblioteca externa.

**Classes CSS principais:**
- `.services-grid` — CSS Grid, `repeat(auto-fill, minmax(220px, 1fr))`, gap 16px
- `.service-card` — fundo branco, borda 1.5px, border-radius 16px, padding 26px 22px
- `.service-card:hover` — translateY(-3px) + sombra
- `.service-icon` — círculo 60×60px, fundo petróleo 5% opacidade
- `.service-name` — h3, font-weight 700, cor petróleo
- `.service-card-outros` — borda dashed, cursor pointer
- `.outros-hint` — texto de apoio, fonte 0.84rem, cor muted

**Arquivos:** `index.html` (linhas 69–202), `styles.css` (seções `Services`)

---

## 4. Como Funciona (`.steps`) — `id="como-funciona"`

**Objetivo:** Explicar o processo de contratação em 4 passos numerados.

**Estrutura:** Lista `<ol>` com 4 itens `<li class="step">`.

**Passos (conteúdo exato):**
1. **Você informa o serviço** — "Conte o que precisa pelo formulário ou direto no WhatsApp."
2. **Avaliamos o pedido** — "A Reparo Certo analisa o serviço e tira suas dúvidas."
3. **Combinamos o orçamento** — "Você recebe o orçamento de forma clara pelo WhatsApp."
4. **Agendamos o atendimento** — "Marcamos o melhor dia e horário para o serviço."

**Classes CSS principais:**
- `.steps` — CSS Grid, `repeat(auto-fill, minmax(min(220px, 100%), 1fr))`, gap 20px
- `.step` — fundo branco, borda 1px, border-radius 16px, padding 28px 24px
- `.step-num` — badge 44×44px, fundo petróleo, texto creme, font-weight 800
- `.step-title` — h3, 1.08rem, font-weight 700
- `.step-text` — cor muted, 0.95rem

**Fundo:** Seção com classe `.section-alt` (fundo `--cream: #F6F4EF`)

**Arquivos:** `index.html` (linhas 205–236), `styles.css` (seção `Como funciona`)

---

## 5. Formulário de Orçamento — `id="orcamento"`

**Objetivo:** Coletar dados do usuário e abrir o WhatsApp com uma mensagem pré-montada.

**Estrutura:** Layout em duas colunas (texto introdutório + formulário). Em mobile colapsa para uma coluna.

**Conteúdo da coluna esquerda (form-intro):**
- Eyebrow: "Gratuito e sem compromisso"
- Título: "Orçamento em minutos"
- Lead: "Descreva o que precisa. Abrimos o WhatsApp com tudo preenchido — você só confirma o envio."
- Lista de vantagens: "Resposta em até 1h pelo WhatsApp", "Sem compromisso", "Atendimento em Ariquemes e região"

**Campos do formulário (`id="quote-form"`):**
Ver documentação completa em `FORM.md`.

**Classes CSS principais:**
- `.form-layout` — Grid externo, `repeat(auto-fit, minmax(min(360px, 100%), 1fr))`, gap 40px
- `.form-intro` — coluna esquerda com texto
- `.form-perks` — lista de vantagens com checkmarks CSS
- `.quote-form` — Grid interno dos campos, `repeat(auto-fill, minmax(min(240px, 100%), 1fr))`
- `.field` — wrapper de cada campo (label + input + error)
- `.field-full` — `grid-column: 1 / -1` (ocupa toda a largura)

**Arquivos:** `index.html` (linhas 238–311), `styles.css` (seção `Formulário`), `script.js`

---

## 6. Trust Bar (`.trust`)

**Objetivo:** Reforçar credibilidade com 4 diferenciais da empresa.

**Estrutura:** 4 itens em grid, sobre fundo petróleo.

**Itens (conteúdo exato):**
1. Atendimento com responsabilidade
2. Serviços residenciais e comerciais
3. Orçamento direto pelo WhatsApp
4. Organização e compromisso

**Classes CSS principais:**
- `.trust` — fundo petróleo, cor creme, padding 52px 0
- `.trust-grid` — `repeat(auto-fill, minmax(min(180px, 100%), 1fr))`, gap 24px
- `.trust-item` — item individual
- `.trust-rule` — linha âmbar 32px acima do texto

**Arquivos:** `index.html` (linhas 313–333), `styles.css` (seção `Confiança`)

---

## 7. Rodapé (`.site-footer`)

**Objetivo:** Fechar a página com identidade visual, tagline e acesso a canais de contato.

**Estrutura:**
```
<footer class="site-footer">
  <div class="footer-inner">
    <div class="footer-brand">
      Logo + "Reparo Certo" + tagline
    </div>
    <div class="footer-links">
      @reparocerto24h (link Instagram) + Botão WhatsApp
    </div>
  </div>
  <div class="footer-bottom">
    © [ano atual] Reparo Certo · Serviços residenciais & comerciais
  </div>
</footer>
```

**Detalhe:** O ano no rodapé é inserido dinamicamente pelo `script.js`:
```js
const ano = document.getElementById("ano");
if (ano) ano.textContent = new Date().getFullYear();
```

**Classes CSS principais:**
- `.site-footer` — fundo `--petrol-dark: #0A2C37`, padding 52px 0 24px
- `.footer-inner` — flexbox, justify-content: space-between, flex-wrap
- `.brand-footer .brand-name` — cor creme (override do padrão petróleo)
- `.footer-tagline` — cor #9DB0B8
- `.footer-links` — flexbox, gap 20px
- `.footer-bottom` — texto direito autoral, cor #7E939C

**Arquivos:** `index.html` (linhas 336–358), `styles.css` (seção `Rodapé`)

---

## Componentes reutilizáveis

### Botão (`.btn`)
Três variações em uso:
- `.btn-primary` — fundo âmbar, texto petróleo escuro
- `.btn-outline-light` — borda translúcida sobre fundo escuro (apenas no hero)
- `.btn-sm` — versão menor (padding reduzido)
- `.btn-block` — largura 100% (apenas no formulário)

### Eyebrow (`.eyebrow`)
Texto introdutório de seção: uppercase, letter-spacing 0.18em, linha âmbar à esquerda via `::before`.
Variação `.eyebrow-light` para uso sobre fundo escuro.

### Container (`.container`)
`max-width: 1120px`, `margin: 0 auto`, `padding: 0 24px`. Usado em todas as seções.
