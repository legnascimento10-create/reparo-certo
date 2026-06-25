# Reparo Certo — Site Institucional

Landing page estática e responsiva da **Reparo Certo** (@reparocerto24h), empresa de pequenos reparos, instalações e manutenções residenciais e comerciais em **Ariquemes - RO, Brasil**.

O site apresenta a empresa, lista os serviços e permite ao cliente enviar pedido de orçamento direto pelo **WhatsApp** — sem banco de dados, sem login, sem backend.

---

## Informações rápidas

| Campo | Valor |
|---|---|
| **URL de produção** | https://reparo-certo.vercel.app |
| **Hospedagem** | Vercel (plano gratuito) |
| **Stack** | HTML5 + CSS3 + JavaScript puro |
| **Frameworks** | Nenhum |
| **Build step** | Nenhum |
| **Dependências externas** | Google Fonts (Sora) |
| **Instagram** | @reparocerto24h |
| **WhatsApp** | 5511995400890 |

---

## Estrutura de arquivos

```
PROJETO ELSIONE/
├── site/                   Código-fonte do site (raiz do repositório Git)
│   ├── index.html          Página principal (única página do site)
│   ├── styles.css          Todos os estilos e responsividade
│   ├── script.js           Validação do formulário + integração WhatsApp
│   ├── README.md           Este arquivo
│   ├── .gitignore          Ignora a pasta .vercel
│   ├── .vercel/
│   │   └── project.json    Configuração do projeto na Vercel (não versionar)
│   └── docs/               Documentação técnica completa
│       ├── ARCHITECTURE.md
│       ├── TECHNICAL_NOTES.md
│       ├── PROJECT_STRUCTURE.md
│       ├── COMPONENTS.md
│       ├── JAVASCRIPT.md
│       ├── FORM.md
│       ├── RESPONSIVE.md
│       ├── DEPLOY.md
│       ├── CUSTOMIZATION_GUIDE.md
│       ├── LIMITATIONS.md
│       ├── ROADMAP.md
│       └── CHANGELOG.md
├── logos/                  Variações do logotipo (uso em redes sociais — NÃO no site)
├── carrossel/              Imagens para carrossel do Instagram (NÃO no site)
└── destaques/              Capas de destaques do Instagram (NÃO no site)
```

---

## Como rodar localmente

O site é estático — basta abrir o `index.html` no navegador, ou usar um servidor local:

```bash
# Python (disponível na maioria dos sistemas)
cd site
python3 -m http.server 5173

# Node.js
cd site
npx serve .
```

Acesse `http://localhost:5173` no navegador.

---

## Como alterar o número do WhatsApp

Abra `script.js` e edite **somente** a linha:

```js
const WHATSAPP_NUMBER = "5511995400890";
```

Formato: código do país + DDD + número, somente dígitos, sem espaços ou símbolos.
Este é o único lugar no projeto onde o número está definido.

---

## Como fazer deploy

```bash
npm i -g vercel
cd site
vercel --prod
```

Veja `docs/DEPLOY.md` para instruções completas.

---

## Checklist de validação após alterações

- [ ] Layout no celular (cards e formulário em coluna única)
- [ ] Layout no desktop (grade de serviços e formulário em duas colunas)
- [ ] Botões WhatsApp (header, hero e rodapé) abrem o WhatsApp corretamente
- [ ] Envio do formulário monta a mensagem e abre o WhatsApp em nova aba
- [ ] Validação bloqueia envio com campos obrigatórios vazios e exibe erros
- [ ] Link do Instagram abre @reparocerto