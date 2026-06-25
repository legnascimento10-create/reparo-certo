# CUSTOMIZATION_GUIDE.md — Guia de Customização

Guia para alterar o site sem precisar entender programação avançada. Cada seção indica exatamente qual arquivo abrir e o que alterar.

---

## 1. Alterar o número do WhatsApp

**Arquivo:** `site/script.js`
**Linha:** 10

Encontre:
```js
const WHATSAPP_NUMBER = "5511995400890";
```

Troque pelo novo número. Use apenas dígitos: código do país (55 para Brasil) + DDD + número.

Exemplo — novo número (11) 99999-9999:
```js
const WHATSAPP_NUMBER = "5511999999999";
```

**Este é o único lugar onde o número está definido.** Todos os botões de WhatsApp do site usam esse valor.

---

## 2. Alterar a mensagem dos botões rápidos de WhatsApp

Os botões do header, hero e rodapé enviam uma mensagem padrão (não os dados do formulário).

**Arquivo:** `site/script.js`
**Linha:** 13–14

Encontre:
```js
const MENSAGEM_PADRAO =
  "Olá, Reparo Certo! Gostaria de solicitar um orçamento.";
```

Substitua pelo texto desejado.

---

## 3. Alterar o nome do Instagram

**Arquivo:** `site/index.html`

Existem três ocorrências do handle `@reparocerto24h` no HTML:

1. **Header** (link do Instagram, linha ~40):
   ```html
   <a class="nav-instagram brand-instagram" href="https://instagram.com/reparocerto24h" ...>
     <span class="nav-instagram-text">@reparocerto24h</span>
   ```

2. **Rodapé** (link, linha ~351):
   ```html
   <a href="https://instagram.com/reparocerto24h" ...>@reparocerto24h</a>
   ```

Substitua `reparocerto24h` pelo novo handle nas duas ocorrências (URL e texto visível).

---

## 4. Alterar o nome do site (marca)

**Arquivo:** `site/index.html`

Existem duas ocorrências do nome visível:

1. **Header** (linha ~30):
   ```html
   <span class="brand-name">Reparo <span class="amber">Certo</span></span>
   ```

2. **Rodapé** (linha ~345):
   ```html
   <span class="brand-name">Reparo <span class="amber">Certo</span></span>
   ```

A palavra dentro de `<span class="amber">` aparece em laranja. Altere conforme necessário.

Há também o `<title>` da página e as meta tags no `<head>` (linhas 6–13):
```html
<title>Reparo Certo | ...</title>
<meta property="og:title" content="Reparo Certo | ..." />
```

---

## 5. Alterar a cidade de atendimento

**Arquivo:** `site/index.html`

Ocorrências de "Ariquemes":
- Eyebrow do hero (linha ~54): `"Atendimento em Ariquemes e região"`
- Formulário — item da lista (linha ~248): `"Atendimento em Ariquemes e região"`
- Meta description no `<head>` (linha ~7)

**Arquivo:** `site/script.js`
- Não há referência à cidade no JavaScript.

---

## 6. Alterar textos do hero

**Arquivo:** `site/index.html` (linhas 54–62)

```html
<p class="eyebrow eyebrow-light">Atendimento em Ariquemes e região</p>
<h1 class="hero-title">O reparo que você precisa, <span class="amber">na hora certa.</span></h1>
<p class="hero-subtitle">Elétrica, hidráulica, montagem e muito mais — para sua casa ou negócio. Orçamento gratuito direto no WhatsApp.</p>
```

Edite os textos diretamente. O `<span class="amber">` colore o texto em laranja.

---

## 7. Alterar a paleta de cores

**Arquivo:** `site/styles.css` (linhas 6–21)

```css
:root {
  --petrol: #0E3F4F;        /* Cor principal escura */
  --petrol-dark: #0A2C37;   /* Hover e rodapé */
  --amber: #EE8A24;         /* Destaques e CTAs */
  --amber-dark: #D9781A;    /* Hover dos botões */
  --cream: #F6F4EF;         /* Fundo alternativo */
  --bg: #FBFAF7;            /* Fundo geral */
  --surface: #FFFFFF;       /* Cards e formulário */
  --text: #16323C;          /* Texto principal */
  --muted: #5C7079;         /* Texto secundário */
  --border: #E4E2DB;        /* Bordas */
  --border-strong: #D5DAD7; /* Bordas hover */
}
```

Altere os valores hexadecimais. A mudança se propaga automaticamente por todo o site.

---

## 8. Alterar a fonte

**Arquivo:** `site/index.html` (linha 18)

```html
<link href="https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
```

Troque `Sora` pelo nome da nova fonte no Google Fonts.

**Arquivo:** `site/styles.css` (linha 33)

```css
font-family: "Sora", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
```

Troque `"Sora"` pelo nome da nova fonte.

---

## 9. Adicionar um serviço

**Arquivo:** `site/index.html`

Dentro de `<ul class="services-grid">`, copie um card existente e cole antes do card "Outros serviços":

```html
<li class="service-card">
  <span class="service-icon" aria-hidden="true">
    <!-- Cole aqui um SVG de ícone -->
  </span>
  <h3 class="service-name">Nome do novo serviço</h3>
</li>
```

Adicione também o serviço ao `<select id="servico">` no formulário:
```html
<option>Nome do novo serviço</option>
```

---

## 10. Remover um serviço

**Arquivo:** `site/index.html`

Remova o `<li class="service-card">` correspondente da `<ul class="services-grid">`.

Remova também o `<option>` correspondente do `<select id="servico">`.

---

## 11. Alterar os textos da seção "Como funciona"

**Arquivo:** `site/index.html` (linhas 213–234)

Cada step tem um título e um texto:
```html
<li class="step">
  <span class="step-num">1</span>
  <h3 class="step-title">Você informa o serviço</h3>
  <p class="step-text">Conte o que precisa pelo formulário ou direto no WhatsApp.</p>
</li>
```

---

## 12. Alterar os itens do Trust Bar

**Arquivo:** `site/index.html` (linhas 315–332)

Cada item:
```html
<div class="trust-item">
  <span class="trust-rule" aria-hidden="true"></span>
  <p>Atendimento com responsabilidade</p>
</div>
```

---

## 13. Alterar a tagline do rodapé

**Arquivo:** `site/index.html` (linha ~347)
```html
<p class="footer-tagline">Atendimento em Ariquemes e região.</p>
```

---

## 14. Alterar o logo

O logo atual é um SVG gerado inline no HTML — é um ícone geométrico (casa com checkmark), não uma imagem externa.

Para trocar por um logo diferente:

**Opção A — Trocar o SVG inline:**
Em `index.html`, localize as tags `<svg class="brand-mark" viewBox="0 0 120 120">` (aparecem no header e no rodapé) e substitua pelo novo SVG.

**Opção B — Usar uma imagem PNG/SVG externa:**
1. Coloque o arquivo do logo dentro da pasta `site/` (ex: `site/logo.png`)
2. Substitua o `<svg class="brand-mark">` por `<img src="logo.png" class="brand-mark" alt="Logo" />`
3. Ajuste o tamanho via CSS em `.brand-mark`

---

## Regras que NÃO devem ser alteradas sem análise técnica

- A constante `WHATSAPP_NUMBER` não deve ter espaços, `+`, `-` ou outros caracteres
- O `id="quote-form"` não deve ser alterado (referenciado pelo JavaScript)
- Os `id` dos campos do formulário (`nome`, `telefone`, `cidade`, `servico`, `descricao`, `periodo`) não devem ser alterados (referenciados pelo JavaScript)
- O `id="card-outros"` não deve ser alterado (referenciado pelo JavaScript)
- O atributo `data-whatsapp` nos botões não deve ser removido (usado pelo JavaScript)
