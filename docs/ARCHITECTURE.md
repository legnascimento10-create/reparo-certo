# ARCHITECTURE.md — Arquitetura do Projeto

## Visão Geral

O Reparo Certo é um **site estático de página única (single-page)** sem nenhuma dependência de framework, build tool, banco de dados ou backend.

Todo o funcionamento ocorre no navegador do usuário. Não há servidor de aplicação, não há processamento server-side, não há armazenamento de dados.

---

## Diagrama de arquitetura

```
Usuário (navegador)
        │
        ▼
   Vercel CDN
  (site estático)
        │
        ▼
┌───────────────────────────────────────────┐
│               index.html                  │
│  ┌─────────────┐   ┌────────────────────┐ │
│  │  styles.css  │   │    script.js       │ │
│  │  (estilos)   │   │  (comportamentos)  │ │
│  └─────────────┘   └────────────────────┘ │
│                                           │
│  ┌─────────────────────────────────────┐  │
│  │         Google Fonts CDN            │  │
│  │    (Sora, carregada externamente)   │  │
│  └─────────────────────────────────────┘  │
└───────────────────────────────────────────┘
        │
        ▼ (ao submeter formulário ou clicar botão WhatsApp)
  wa.me/5511995400890
  (WhatsApp Web / App)
```

---

## Camadas do projeto

### 1. Estrutura (index.html)
Toda a estrutura HTML do site está em um único arquivo. Não há templates, partials ou includes. O que está no arquivo é exatamente o que é servido.

### 2. Apresentação (styles.css)
Todos os estilos em um único arquivo CSS. Não há preprocessador (Sass, Less), não há PostCSS, não há CSS Modules, não há Tailwind.

### 3. Comportamento (script.js)
Toda a lógica em um único arquivo JavaScript vanilla. Não há módulos ES6 importados, não há bundler, não há transpilação.

---

## Fluxo de dados

O site não persiste dados. O único fluxo de informação é:

```
Usuário preenche formulário
        │
        ▼
script.js valida campos
        │
        ▼
script.js monta string de mensagem
        │
        ▼
Abre wa.me com mensagem no parâmetro ?text=
        │
        ▼
WhatsApp recebe e exibe a mensagem pré-preenchida
        │
        ▼
Usuário confirma envio manualmente no WhatsApp
```

Nenhum dado é enviado para servidores do projeto. Nenhum dado é armazenado.

---

## Dependências externas

| Dependência | Tipo | URL | Obrigatória |
|---|---|---|---|
| Google Fonts (Sora) | CDN / Fonte | fonts.googleapis.com | Não — site funciona com fallback system-ui |
| WhatsApp Web | Serviço externo | wa.me | Sim — é o canal de contato |
| Vercel | Hospedagem | vercel.com | Sim (produção) |

Não há pacotes npm. Não há `package.json`. Não há `node_modules`.

---

## Decisão: por que sem framework?

O site tem uma única página, conteúdo estático e um único comportamento dinâmico (formulário → WhatsApp). Usar um framework acrescentaria complexidade de build, dependências e manutenção desnecessárias para este escopo.

---

## Limitações da arquitetura atual

Documentadas em `LIMITATIONS.md`.
