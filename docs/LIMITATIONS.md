# LIMITATIONS.md — Limitações do Projeto

Este documento lista tudo o que **não existe** no projeto atualmente. Consulte antes de assumir que alguma funcionalidade está disponível.

---

## Infraestrutura

| Item | Status |
|---|---|
| Banco de dados | ❌ Não existe |
| Backend / servidor de aplicação | ❌ Não existe |
| API própria | ❌ Não existe |
| Servidor de e-mail | ❌ Não existe |
| Armazenamento de arquivos | ❌ Não existe |
| Variáveis de ambiente | ❌ Não existe |
| Webhooks | ❌ Não existe |
| Automações (n8n, Zapier, Make) | ❌ Não existe |

---

## Autenticação e acesso

| Item | Status |
|---|---|
| Login / autenticação | ❌ Não existe |
| Painel administrativo | ❌ Não existe |
| Área do cliente | ❌ Não existe |
| Controle de acesso / permissões | ❌ Não existe |
| Cadastro de usuários | ❌ Não existe |
| Recuperação de senha | ❌ Não existe |

---

## Funcionalidades do site

| Item | Status |
|---|---|
| Agendamento online | ❌ Não existe |
| Calendário de disponibilidade | ❌ Não existe |
| Sistema de orçamento com cálculo | ❌ Não existe |
| Chat ao vivo | ❌ Não existe |
| Notificações push | ❌ Não existe |
| E-mail de confirmação ao cliente | ❌ Não existe |
| Galeria de fotos de serviços realizados | ❌ Não existe |
| Blog ou seção de notícias | ❌ Não existe |
| Avaliações / reviews de clientes | ❌ Não existe |
| Mapa de cobertura de atendimento | ❌ Não existe |
| Múltiplos idiomas | ❌ Não existe |
| Modo escuro | ❌ Não existe |
| Busca | ❌ Não existe |

---

## Gerenciamento de conteúdo

| Item | Status |
|---|---|
| CMS (WordPress, Contentful, Sanity, etc.) | ❌ Não existe |
| Edição de conteúdo sem alterar código | ❌ Não existe |
| Gerenciamento de serviços sem código | ❌ Não existe |

---

## Rastreamento e analytics

| Item | Status |
|---|---|
| Google Analytics | ❌ Não existe |
| Meta Pixel (Facebook/Instagram) | ❌ Não existe |
| Google Tag Manager | ❌ Não existe |
| Hotjar ou similar (mapa de calor) | ❌ Não existe |
| Rastreamento de conversões | ❌ Não existe |

---

## E-commerce

| Item | Status |
|---|---|
| Carrinho de compras | ❌ Não existe |
| Pagamento online | ❌ Não existe |
| PIX, cartão, boleto | ❌ Não existe |

---

## Técnico

| Item | Status |
|---|---|
| Múltiplas páginas | ❌ Site de página única apenas |
| Service Worker / PWA | ❌ Não existe |
| Manifest para instalação como app | ❌ Não existe |
| Favicon | ❌ Não identificado durante a auditoria |
| Open Graph image | ❌ Não identificado durante a auditoria (meta tag existe, mas sem imagem definida) |
| Sitemap.xml | ❌ Não existe |
| Robots.txt | ❌ Não existe |
| Compressão de imagens automatizada | ❌ Não existe (sem build step) |
| Testes automatizados | ❌ Não existe |
| CI/CD configurado | ❌ Não existe (deploy manual via CLI) |
| Integração com GitHub Actions | ❌ Não existe |

---

## Observações

**O que o formulário FAZ:**
Monta uma mensagem de texto e abre o WhatsApp. O usuário precisa confirmar o envio manualmente.

**O que o formulário NÃO faz:**
- Não envia e-mail
- Não salva os dados em lugar nenhum
- Não notifica o proprietário automaticamente se o usuário fechar o WhatsApp sem enviar
- Não tem confirmação de recebimento para o cliente
