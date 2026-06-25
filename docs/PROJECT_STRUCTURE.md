# PROJECT_STRUCTURE.md — Estrutura de Arquivos

## Árvore completa do projeto (auditada em 24/06/2026)

```
PROJETO ELSIONE/
│
├── site/                           ← Raiz do site (versionar esta pasta no Git)
│   ├── index.html                  ← Única página HTML do site
│   ├── styles.css                  ← Todos os estilos
│   ├── script.js                   ← Todo o JavaScript
│   ├── README.md                   ← Visão geral do projeto
│   ├── .gitignore                  ← Exclui .vercel do versionamento
│   ├── .vercel/
│   │   ├── project.json            ← IDs do projeto na Vercel (não versionar)
│   │   └── README.txt              ← Gerado pela Vercel CLI automaticamente
│   └── docs/                       ← Documentação técnica
│       ├── ARCHITECTURE.md
│       ├── TECHNICAL_NOTES.md
│       ├── PROJECT_STRUCTURE.md    ← Este arquivo
│       ├── COMPONENTS.md
│       ├── JAVASCRIPT.md
│       ├── FORM.md
│       ├── RESPONSIVE.md
│       ├── DEPLOY.md
│       ├── CUSTOMIZATION_GUIDE.md
│       ├── LIMITATIONS.md
│       ├── ROADMAP.md
│       └── CHANGELOG.md
│
├── logos/                          ← Ativos de marca para redes sociais
│   ├── 01-reparo-certo.png         ← 909×525px, 8KB
│   ├── 02-reparo-certo.png         ← 909×525px, 5KB
│   ├── 03-reparo-certo.png         ← 909×525px, 7KB
│   ├── 04-reparo-certo.png         ← 909×525px, 4KB
│   └── 05-reparo-certo.png         ← 909×525px, 7KB
│
├── carrossel/                      ← Imagens para posts de carrossel no Instagram
│   ├── 01-slide.png                ← 1080×1350px, 102KB
│   ├── 02-slide.png                ← 1080×1350px, 83KB
│   ├── 03-slide.png                ← 1080×1350px, 90KB
│   ├── 04-slide.png                ← 1080×1350px, 92KB
│   ├── 05-slide.png                ← 1080×1350px, 78KB
│   ├── 06-slide.png                ← 1080×1350px, 75KB
│   ├── 07-slide.png                ← 1080×1350px, 78KB
│   ├── 08-slide.png                ← 1080×1350px, 79KB
│   ├── 09-slide.png                ← 1080×1350px, 86KB
│   ├── 10-slide.png                ← 1080×1350px, 90KB
│   └── 11-slide.png                ← 1080×1350px, 113KB
│
└── destaques/                      ← Capas de destaques do Instagram
    ├── 01-cover.png                ← 909×525px, 2KB
    ├── 02-cover.png                ← 909×525px, 2KB
    ├── 03-cover.png                ← 909×525px, 3KB
    ├── 04-cover.png                ← 909×525px, 2KB
    └── 05-cover.png                ← 909×525px, 2KB
```

---

## Descrição de cada arquivo

### `site/index.html`
Única página HTML do site. Contém toda a estrutura semântica: header, main (hero, serviços, como funciona, formulário, trust bar) e footer. Todos os ícones são SVG inline — não há imagens externas referenciadas.

### `site/styles.css`
Arquivo de estilos completo. Contém: variáveis CSS (tokens), reset básico, estilos de botões, header, hero, seções, grid de serviços, steps, formulário, trust bar e rodapé. Inclui três breakpoints de media query (@media max-width: 680px, 640px e 480px) mais uma regra `prefers-reduced-motion`.

### `site/script.js`
JavaScript vanilla. Contém: constante do número WhatsApp, constante da mensagem padrão, função `abrirWhatsApp()`, listeners dos botões de orçamento rápido, lógica de validação do formulário, função `montarMensagem()`, listener de submit do formulário, e handler do card "Outros serviços".

### `site/README.md`
Documentação introdutória do projeto. Visão geral, como rodar localmente, como alterar WhatsApp, como fazer deploy e checklist de validação.

### `site/.gitignore`
Contém apenas uma linha: `.vercel`. Exclui a pasta de configuração da Vercel CLI do versionamento.

### `site/.vercel/project.json`
Gerado automaticamente pela Vercel CLI. Contém `projectId`, `orgId` e `projectName`. Não deve ser versionado (já está no `.gitignore`).

---

## Pastas fora de `site/` — importante

As pastas `logos/`, `carrossel/` e `destaques/` **não fazem parte do site**. São ativos de marketing e redes sociais armazenados localmente. Nenhum arquivo dessas pastas é referenciado pelo código do site.

---

## O que NÃO existe no projeto

- Nenhuma pasta `assets/`, `images/`, `fonts/` ou `icons/`
- Nenhum arquivo `.css` adicional além de `styles.css`
- Nenhum arquivo `.js` adicional além de `script.js`
- Nenhum `package.json`, `node_modules/`, `yarn.lock` ou similar
- Nenhum arquivo de configuração de build (webpack, vite, rollup, etc.)
- Nenhum arquivo de teste
- Nenhum arquivo de variáveis de ambiente (`.env`)
