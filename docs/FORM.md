# FORM.md — Formulário de Orçamento

Documentação completa do formulário existente em `index.html` (`id="quote-form"`).

---

## Visão geral

O formulário **não envia dados para nenhum servidor**. Ao ser submetido, o JavaScript monta uma mensagem de texto e abre o WhatsApp com essa mensagem pré-preenchida. O usuário confirma o envio manualmente no WhatsApp.

---

## Campos do formulário

| # | ID | Tipo | Label | Obrigatório | Observações |
|---|---|---|---|---|---|
| 1 | `nome` | `<input type="text">` | Nome | Sim | `autocomplete="name"` |
| 2 | `telefone` | `<input type="tel">` | Telefone | Sim | `inputmode="tel"`, placeholder `(00) 00000-0000`, `autocomplete="tel"` |
| 3 | `cidade` | `<input type="text">` | Cidade / Bairro | Sim | — |
| 4 | `servico` | `<select>` | Serviço desejado | Sim | 10 opções + vazio inicial |
| 5 | `descricao` | `<textarea>` | Descrição do problema | Sim | `rows="4"`, placeholder explicativo, `resize: vertical` |
| 6 | `periodo` | `<select>` | Melhor período para atendimento | **Não** | Rótulo com "(opcional)", 4 opções + "Sem preferência" |

### Opções do campo `servico`
```
(vazio) — "Selecione um serviço"
Instalação de suporte para TV
Instalação de ventilador de teto
Troca de chuveiros
Troca de torneiras
Instalação de cortinas e persianas
Instalação de quadros e prateleiras
Pequenos reparos elétricos
Pequenos reparos hidráulicos
Manutenção residencial em geral
Outro
```

### Opções do campo `periodo`
```
(vazio) — "Sem preferência"
Manhã
Tarde
Noite
Fim de semana
```

---

## Layout dos campos (CSS Grid)

O `<form class="quote-form">` usa `grid-template-columns: repeat(auto-fill, minmax(min(240px, 100%), 1fr))`.

- Em telas largas: campos `nome`, `telefone`, `cidade` e `servico` ficam lado a lado em pares.
- Em telas estreitas: todos os campos ficam em coluna única.

Os campos `descricao`, `periodo` e o botão de envio têm a classe `.field-full` (`grid-column: 1 / -1`), ocupando sempre a largura total independente do número de colunas.

---

## Validação

### Regra
Todos os campos marcados como obrigatórios são validados ao submeter. A validação é: `campo.value.trim() !== ""`.

Não há validação de formato (ex: o campo telefone não verifica se é um número válido — apenas se não está vazio).

### Feedback visual
- Campo inválido: adiciona classe `.invalid` ao `.field` (wrapper), que aplica borda vermelha `#C84B31` e fundo `#FCF3F1` ao input/select/textarea.
- Mensagem de erro: elemento `<small class="error" data-error-for="<id>">` abaixo de cada campo exibe o texto de erro.
- O erro é limpo em tempo real: assim que o usuário começa a digitar/selecionar, o erro some sem precisar resubmeter.
- Ao tentar submeter com erros, o foco vai para o **primeiro** campo inválido.

### Mensagens de erro (exatas)

| Campo | Mensagem |
|---|---|
| nome | "Informe seu nome." |
| telefone | "Informe um telefone para contato." |
| cidade | "Informe a cidade ou o bairro." |
| servico | "Selecione o serviço desejado." |
| descricao | "Descreva o que você precisa." |

---

## Mensagem montada (formato exato)

Ao submeter com sucesso, a seguinte mensagem é montada e enviada ao WhatsApp:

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

## Como o WhatsApp é aberto

```
URL: https://wa.me/5511995400890?text=<mensagem codificada com encodeURIComponent>
Modo: window.open(url, "_blank", "noopener")
```

Abre em nova aba. O WhatsApp Web (desktop) ou o app (mobile) exibe a mensagem pré-preenchida, aguardando confirmação do envio pelo usuário.

---

## Como alterar o número do WhatsApp

Edite **apenas** esta linha em `script.js`:
```js
const WHATSAPP_NUMBER = "5511995400890";
```
Formato: código do país + DDD + número, somente dígitos, sem espaços ou símbolos.

---

## Como adicionar um novo campo

1. Em `index.html`, adicione dentro do `<form id="quote-form">`:
```html
<div class="field">
  <label for="novo-campo">Rótulo <span class="req">*</span></label>
  <input type="text" id="novo-campo" name="novo-campo" />
  <small class="error" data-error-for="novo-campo"></small>
</div>
```

2. Se for campo de largura total, adicione a classe `field-full` ao `<div>`.

3. Se for obrigatório, adicione ao array `CAMPOS_OBRIGATORIOS` em `script.js`:
```js
{ id: "novo-campo", msg: "Mensagem de erro." },
```

4. Para incluir na mensagem do WhatsApp, edite a função `montarMensagem()` em `script.js`.

---

## Como remover um campo

1. Remova o `<div class="field">` correspondente do `index.html`.
2. Remova o item do array `CAMPOS_OBRIGATORIOS` no `script.js` (se obrigatório).
3. Remova a linha correspondente de `montarMensagem()` no `script.js`.

---

## Atributo `novalidate`

O formulário tem `<form novalidate>`. Isso **desativa** a validação nativa do browser para que apenas a validação JavaScript customizada seja exibida. A validação existe e funciona — está no `script.js`.
