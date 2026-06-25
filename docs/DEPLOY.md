# DEPLOY.md — Deploy e Publicação

---

## Situação atual

| Campo | Valor |
|---|---|
| **Hospedagem** | Vercel |
| **Plano** | Gratuito (Hobby) |
| **URL de produção** | https://reparo-certo.vercel.app |
| **Domínio customizado** | Não configurado |
| **Project ID** | prj_9scuY9fYTOr7DXnxfbk9BNVSXiJg |
| **Org ID** | team_X3WWBBCICxB23ZJa8yC5JlEk |
| **Project Name** | reparo-certo |
| **Build step** | Nenhum — site estático puro |
| **Output directory** | Raiz da pasta `site/` |

---

## Como rodar localmente

O site não precisa de build. Basta abrir o `index.html` no navegador.

Para simular um servidor (recomendado para evitar restrições de `file://`):

```bash
# Python 3 (disponível na maioria dos sistemas)
cd site
python3 -m http.server 5173
# Acesse: http://localhost:5173

# Node.js (requer npx)
cd site
npx serve .
# Acesse: http://localhost:3000 (porta informada no terminal)
```

---

## Como fazer novo deploy (Vercel CLI)

### Pré-requisito: instalar a Vercel CLI
```bash
npm install -g vercel
```

### Deploy em produção
```bash
cd site
vercel --prod
```

Na primeira vez, a CLI pede login e configuração do projeto. A partir da segunda vez, usa o `.vercel/project.json` automaticamente.

### Deploy de preview (não substitui produção)
```bash
cd site
vercel
```
Gera uma URL de preview única para teste antes de publicar em produção.

---

## Como fazer deploy via interface web da Vercel

1. Acesse https://vercel.com e faça login
2. Selecione o projeto **reparo-certo**
3. Vá em **Settings → Git** para verificar a integração com o repositório
4. Com o repositório conectado: qualquer push para a branch principal dispara deploy automático
5. Sem repositório: use o botão **Redeploy** na última deployment

---

## Deploy automático via Git (configuração futura)

Quando o projeto for subido ao GitHub:
1. Acesse o projeto na Vercel → **Settings → Git**
2. Conecte o repositório GitHub
3. Configure:
   - **Branch:** `main` (ou a branch principal)
   - **Root Directory:** `site` (se o repositório tiver a pasta `site/` como subpasta)
4. A partir disso, cada push para `main` dispara deploy automático em produção

---

## Como adicionar domínio customizado

1. Compre o domínio (ex: `reparocerto.com.br`) em um registrador (Registro.br, GoDaddy, etc.)
2. No painel da Vercel, vá em **Settings → Domains**
3. Adicione o domínio desejado
4. Configure os registros DNS conforme indicado pela Vercel:
   - `A record` apontando para o IP da Vercel, ou
   - `CNAME record` apontando para `cname.vercel-dns.com`
5. Aguarde propagação (pode levar até 24h)

---

## Arquivos que participam do deploy

Apenas os arquivos da pasta `site/` são enviados:
- `index.html`
- `styles.css`
- `script.js`

A pasta `.vercel/` é ignorada pelo `.gitignore` e não é versionada, mas a Vercel CLI a usa localmente para identificar o projeto.

As pastas `logos/`, `carrossel/` e `destaques/` **não são deployadas** — ficam apenas no computador local.

---

## Checklist antes de cada deploy

- [ ] Alterações testadas localmente no navegador
- [ ] Testado em celular (aba anônima) ou simulador mobile do DevTools
- [ ] Número do WhatsApp correto em `script.js`
- [ ] Formulário funciona e abre WhatsApp corretamente
- [ ] Nenhum erro de console no browser
