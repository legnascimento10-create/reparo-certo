# ROADMAP.md — Roadmap do Projeto

Este documento lista melhorias e ideias para o futuro. **Nada aqui está implementado.** Consulte `LIMITATIONS.md` para o estado atual.

---

## Status do projeto

**v1.0.0 — Atual** — Site estático publicado, responsivo, com formulário funcional via WhatsApp.

---

## Melhorias previstas (identificadas durante o desenvolvimento)

Itens discutidos e planejados, mas ainda não implementados:

### Infraestrutura
- [ ] Subir código no GitHub (repositório público ou privado)
- [ ] Conectar repositório GitHub ao projeto Vercel para deploy automático
- [ ] Adicionar domínio customizado (ex: reparocerto.com.br)
- [ ] Adicionar link do site no perfil do Instagram (@reparocerto24h) via app mobile

### SEO básico
- [ ] Criar `favicon.ico` e `favicon.svg`
- [ ] Criar `sitemap.xml`
- [ ] Criar `robots.txt`
- [ ] Adicionar Open Graph image (imagem de preview para compartilhamento em redes sociais)
- [ ] Preencher corretamente todas as meta tags Open Graph

---

## Melhorias possíveis (identificadas na auditoria)

Itens que agregariam valor sem grandes mudanças de arquitetura:

### Analytics
- [ ] Google Analytics 4 (rastrear visitas, origens de tráfego)
- [ ] Meta Pixel (rastrear cliques no WhatsApp vindo de anúncios no Instagram/Facebook)
- [ ] Evento de conversão ao abrir o WhatsApp pelo formulário

### UX
- [ ] Confirmação visual após clique nos botões de WhatsApp ("Abrindo WhatsApp...")
- [ ] Máscara de telefone no campo de telefone do formulário
- [ ] Validação de formato do telefone (atualmente só verifica se não está vazio)
- [ ] Scroll suave para o topo ao clicar no logo

### Técnico
- [ ] Pré-carregamento da fonte Sora (`<link rel="preload">`)
- [ ] Minificação de HTML, CSS e JS para reduzir tamanho dos arquivos
- [ ] Compressão de imagens das pastas `logos/`, `carrossel/` e `destaques/`

---

## Ideias futuras (requerem mudança de arquitetura)

Itens que exigiriam backend, banco de dados ou serviços externos:

### Comunicação
- [ ] Envio de e-mail de confirmação ao cliente após o formulário (requer serviço como Resend, SendGrid ou Brevo)
- [ ] Notificação automática ao proprietário quando o formulário é preenchido (mesmo que o usuário não envie pelo WhatsApp)
- [ ] Integração com WhatsApp Business API (envio programático, sem precisar confirmar no app)

### Gestão
- [ ] Painel administrativo para visualizar orçamentos recebidos
- [ ] Agenda online de disponibilidade
- [ ] CMS para gerenciar serviços e textos sem alterar código

### Marketing
- [ ] Galeria de fotos de serviços realizados
- [ ] Seção de depoimentos/avaliações de clientes
- [ ] Blog com dicas de manutenção residencial
- [ ] Integração com Google Meu Negócio

---

## Critério de priorização

Para decidir o que implementar primeiro, sugestão de ordem:
1. **Impacto direto em conversão** (Analytics, Meta Pixel)
2. **Credibilidade** (favicon, domínio próprio, Open Graph)
3. **Operação** (GitHub, deploy automático)
4. **Funcionalidade** (confirmação de e-mail, galeria)
