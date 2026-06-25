# JAVASCRIPT.md — Documentação do script.js

Arquivo: `site/script.js`
Tipo: JavaScript vanilla (ES5 compatível, sem módulos, sem transpilação)
Tamanho auditado: 144 linhas

---

## Constantes globais

```js
const WHATSAPP_NUMBER = "5511995400890";
```
Número do WhatsApp para o qual todas as mensagens são enviadas. Formato: código do país (55) + DDD + número, somente dígitos. **Este é o único lugar no projeto onde o número está definido.**

```js
const MENSAGEM_PADRAO = "Olá, Reparo Certo! Gostaria de solicitar um orçamento.";
```
Mensagem enviada pelos botões de orçamento rápido (header, hero, rodapé). Não é a mensagem do formulário.

---

## Funções

### `abrirWhatsApp(mensagem)`

**Localização:** linha 19

**Descrição:** Abre o WhatsApp Web em nova aba com a mensagem fornecida pré-preenchida no campo de texto.

**Parâmetro:** `mensagem` (string) — texto que será codificado no URL

**Comportamento:**
```js
function abrirWhatsApp(mensagem) {
  const url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(mensagem);
  window.open(url, "_blank", "noopener");
}
```
- Constrói a URL: `https://wa.me/5511995400890?text=<mensagem codificada>`
- Abre em nova aba com `_blank`
- `noopener` por segurança (a nova aba não tem acesso ao `window.opener`)

---

### `definirErro(id, mensagem)`

**Localização:** linha 46

**Descrição:** Aplica ou remove o estado de erro em um campo do formulário.

**Parâmetros:**
- `id` (string) — id do campo HTML
- `mensagem` (string) — texto de erro. String vazia remove o erro.

**Comportamento:**
- Encontra o `<div class="field">` pai via `.closest(".field")`
- Encontra o elemento `[data-error-for="<id>"]` (o `<small class="error">`)
- Se mensagem não vazia: adiciona classe `.invalid` ao `.field` e exibe o texto
- Se mensagem vazia: remove classe `.invalid` e limpa o texto

---

### `validar()`

**Localização:** linha 70

**Descrição:** Valida todos os campos obrigatórios do formulário.

**Retorno:** `true` se todos os campos válidos, `false` se houver algum inválido.

**Comportamento:**
- Itera sobre `CAMPOS_OBRIGATORIOS`
- Verifica se `el.value.trim()` não é vazio
- Chama `definirErro()` em cada campo
- Ao terminar, foca no primeiro campo inválido encontrado (`primeiroInvalido.focus()`)

---

### `montarMensagem()`

**Localização:** linha 87

**Descrição:** Lê os valores do formulário e monta a mensagem formatada para o WhatsApp.

**Retorno:** String multilinhas com os dados do formulário.

**Formato da mensagem gerada:**
```
Olá, Reparo Certo! Quero solicitar um orçamento.

Nome: [valor do campo nome]
Telefone: [valor do campo telefone]
Cidade/Bairro: [valor do campo cidade]
Serviço desejado: [valor do campo servico]
Descrição: [valor do campo descricao]
Melhor período: [valor do campo periodo, ou "Sem preferência" se vazio]
```

---

## Constantes de configuração de validação

```js
const CAMPOS_OBRIGATORIOS = [
  { id: "nome",      msg: "Informe seu nome." },
  { id: "telefone",  msg: "Informe um telefone para contato." },
  { id: "cidade",    msg: "Informe a cidade ou o bairro." },
  { id: "servico",   msg: "Selecione o serviço desejado." },
  { id: "descricao", msg: "Descreva o que você precisa." },
];
```

O campo `periodo` **não está** nessa lista — é opcional.

---

## Event Listeners

### 1. Botões de orçamento rápido — `[data-whatsapp]`

**Localização:** linha 26

```js
document.querySelectorAll("[data-whatsapp]").forEach(function (btn) {
  btn.addEventListener("click", function () {
    abrirWhatsApp(MENSAGEM_PADRAO);
  });
});
```

Seleciona todos os elementos com atributo `data-whatsapp` (header, hero, rodapé) e adiciona listener de clique que chama `abrirWhatsApp` com `MENSAGEM_PADRAO`.

**Elementos afetados (3 no total):**
- Botão no header (ícone WhatsApp)
- Botão "Falar no WhatsApp" no hero
- Botão "Falar no WhatsApp" no rodapé

---

### 2. Limpeza de erro em tempo real

**Localização:** linha 60

```js
CAMPOS_OBRIGATORIOS.forEach(function (campo) {
  const el = document.getElementById(campo.id);
  el.addEventListener("input", function () {
    if (el.value.trim()) definirErro(campo.id, "");
  });
  el.addEventListener("change", function () {
    if (el.value.trim()) definirErro(campo.id, "");
  });
});
```

Para cada campo obrigatório, escuta tanto `input` (digitação) quanto `change` (para `<select>`). Assim que o usuário preenche o campo, o erro some imediatamente sem precisar resubmeter o formulário.

---

### 3. Submit do formulário

**Localização:** linha 103

```js
if (form) {
  form.addEventListener("submit", function (evento) {
    evento.preventDefault();
    if (!validar()) return;
    abrirWhatsApp(montarMensagem());
  });
}
```

- `evento.preventDefault()` impede o comportamento padrão do form (reload da página / envio HTTP)
- Só abre o WhatsApp se `validar()` retornar `true`

---

### 4. Card "Outros serviços"

**Localização:** linha 114

**Função interna `irParaOutros()`:**
```js
function irParaOutros() {
  // 1. Seleciona "Outro" no <select id="servico">
  const selectServico = document.getElementById("servico");
  if (selectServico) {
    selectServico.value = "Outro";
    selectServico.dispatchEvent(new Event("change")); // dispara a limpeza de erro
    definirErro("servico", "");
  }

  // 2. Rola até a seção do formulário
  const secaoOrcamento = document.getElementById("orcamento");
  if (secaoOrcamento) {
    secaoOrcamento.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // 3. Foca no textarea após 500ms (aguarda scroll terminar)
  setTimeout(function () {
    const descricao = document.getElementById("descricao");
    if (descricao) descricao.focus();
  }, 500);
}
```

**Listeners do card:**
- `click` — chama `irParaOutros()`
- `keydown` com `Enter` ou `Espaço` — chama `irParaOutros()` (acessibilidade via teclado)

---

### 5. Ano no rodapé

**Localização:** linha 142

```js
const ano = document.getElementById("ano");
if (ano) ano.textContent = new Date().getFullYear();
```

Preenche automaticamente o elemento `<span id="ano">` com o ano atual. Evita que o copyright fique desatualizado.

---

## Fluxo completo de submit do formulário

```
Usuário clica "Enviar pedido pelo WhatsApp"
           │
           ▼
    evento "submit" capturado
    evento.preventDefault()
           │
           ▼
       validar()
           │
    ┌──────┴──────┐
    │             │
  false         true
    │             │
    ▼             ▼
Foca no 1°   montarMensagem()
campo          │
inválido       ▼
(retorna)  abrirWhatsApp(mensagem)
               │
               ▼
     window.open("https://wa.me/...")
               │
               ▼
  WhatsApp abre em nova aba
  com mensagem pré-preenchida
               │
               ▼
  Usuário confirma envio no WhatsApp
```

---

## O que o JavaScript NÃO faz

- Não envia dados para nenhum servidor
- Não salva nenhum dado (sem localStorage, sem cookies, sem fetch/XHR)
- Não manipula CSS ou classes (exceto `.invalid` no formulário)
- Não faz animações
- Não tem rotas ou navegação SPA
- Não carrega conteúdo dinamicamente
- Não tem estado global além das constantes
