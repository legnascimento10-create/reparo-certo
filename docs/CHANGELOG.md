# CHANGELOG.md

Histórico de alterações do projeto Reparo Certo.
Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/).

---

## [1.0.0] — 2026-06-24

### Lançamento inicial em produção

**URL:** https://reparo-certo.vercel.app

### Implementado

**Estrutura geral**
- Site estático de página única (HTML + CSS + JavaScript puro)
- Fonte Sora (Google Fonts), pesos 400/500/600/700/800
- Deploy na Vercel (plano gratuito)
- `.gitignore` configurado

**Header**
- Sticky com backdrop-filter (desfoque)
- Logo SVG inline (ícone de casa com checkmark)
- Nome "Reparo Certo" com "Certo" em âmbar
- Link do Instagram (@reparocerto24h) como subtítulo abaixo do nome
- Botão WhatsApp sempre como ícone (sem texto, independente do tamanho da tela)

**Hero**
- Fundo petróleo com gradiente radial
- Eyebrow: "Atendimento em Ariquemes e região"
- Título H1: "O reparo que você precisa, na hora certa."
- Subtítulo com descrição dos serviços
- Botão primário: "Falar no WhatsApp" (abre WhatsApp com mensagem padrão)
- Botão secundário: "Ver serviços" (ancora para seção de serviços)

**Serviços**
- Grid responsivo com 9 cards de serviços com ícones SVG inline:
  - Instalação de suporte para TV
  - Instalação de ventilador de teto
  - Troca de chuveiros
  - Troca de torneiras
  - Instalação de cortinas e persianas
  - Instalação de quadros e prateleiras
  - Pequenos reparos elétricos
  - Pequenos reparos hidráulicos
  - Manutenção residencial em geral
- Card especial "Outros serviços" com borda tracejada e comportamento de scroll + pré-seleção no formulário

**Como funciona**
- 4 steps numerados em grid responsivo:
  1. Você informa o serviço
  2. Avaliamos o pedido
  3. Combinamos o orçamento
  4. Agendamos o atendimento

**Formulário de orçamento**
- Layout dois-colunas (texto + formulário), colapsa para uma coluna em mobile
- Campos: Nome, Telefone, Cidade/Bairro, Serviço (select), Descrição (textarea), Período (select, opcional)
- Validação JavaScript (campos obrigatórios, feedback em tempo real)
- Ao submeter: monta mensagem formatada e abre WhatsApp em nova aba
- Atributo `novalidate` — validação customizada no lugar da nativa do browser
- `font-size: 16px` nos campos para prevenir zoom automático no iOS

**Trust Bar**
- 4 diferenciais sobre fundo petróleo:
  - Atendimento com responsabilidade
  - Serviços residenciais e comerciais
  - Orçamento direto pelo WhatsApp
  - Organização e compromisso

**Rodapé**
- Logo + nome + tagline
- Link Instagram + botão WhatsApp
- Ano dinâmico via JavaScript

**Responsividade**
- Estratégia CSS Grid intrínseca (`minmax(min(Xpx, 100%), 1fr)`) sem dependência de media queries para layout de colunas
- Media queries complementares para padding, fontes e comportamentos específicos (640px, 680px, 480px)
- `prefers-reduced-motion` respeitado

**JavaScript**
- `WHATSAPP_NUMBER` centralizado em um único lugar
- `MENSAGEM_PADRAO` para botões rápidos
- Função `abrirWhatsApp()` reutilizada por todos os pontos de contato
- Validação com `definirErro()`, `validar()` e limpeza em tempo real
- `montarMensagem()` para o formulário
- Listener do card "Outros serviços" com scroll + pré-seleção + foco
- Ano do rodapé preenchido dinamicamente

**Ativos de redes sociais (fora do site)**
- 5 variações de logo (PNG, 909×525px)
- 11 slides de carrossel para Instagram (PNG, 1080×1350px)
- 5 capas de destaques para Instagram (PNG, 909×525px)

**Documentação**
- README.md
- docs/ARCHITECTURE.md
- docs/TECHNICAL_NOTES.md
- docs/PROJECT_STRUCTURE.md
- docs/COMPONENTS.md
- docs/JAVASCRIPT.md
- docs/FORM.md
- docs/RESPONSIVE.md
- docs/DEPLOY.md
- docs/CUSTOMIZATION_GUIDE.md
- docs/LIMITATIONS.md
- docs/ROADMAP.md
- docs/CHANGELOG.md

---

*Para versões futuras, adicione uma nova seção no topo deste arquivo com o formato `## [X.Y.Z] — AAAA-MM-DD`.*
