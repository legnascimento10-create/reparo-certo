/* ============================================================
   Reparo Certo — script.js
   Site estático: validação de formulário + envio pelo WhatsApp.
   ============================================================ */

/* >>> CONFIGURAÇÃO <<<
   Altere apenas a linha abaixo para trocar o número do WhatsApp.
   Formato: código do país + DDD + número, somente dígitos.
   Ex.: Brasil (55) + DDD (11) + 995400890  ->  "5511995400890"        */
const WHATSAPP_NUMBER = "5511995400890";

/* Mensagem usada nos botões "Solicitar orçamento" (cabeçalho, hero, rodapé) */
const MENSAGEM_PADRAO =
  "Olá, Reparo Certo! Gostaria de solicitar um orçamento.";

/* ------------------------------------------------------------ */

/** Abre o WhatsApp (nova aba) com a mensagem indicada. */
function abrirWhatsApp(mensagem) {
  const url =
    "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(mensagem);
  window.open(url, "_blank", "noopener");
}

/* Botões de orçamento rápido */
document.querySelectorAll("[data-whatsapp]").forEach(function (btn) {
  btn.addEventListener("click", function () {
    abrirWhatsApp(MENSAGEM_PADRAO);
  });
});

/* ------------------------------------------------------------
   Formulário de orçamento
   ------------------------------------------------------------ */
const form = document.getElementById("quote-form");

/* Campos obrigatórios e suas mensagens de erro */
const CAMPOS_OBRIGATORIOS = [
  { id: "nome", msg: "Informe seu nome." },
  { id: "telefone", msg: "Informe um telefone para contato." },
  { id: "cidade", msg: "Informe a cidade ou o bairro." },
  { id: "servico", msg: "Selecione o serviço desejado." },
  { id: "descricao", msg: "Descreva o que você precisa." },
];

function definirErro(id, mensagem) {
  const campo = document.getElementById(id);
  const wrapper = campo.closest(".field");
  const erro = document.querySelector('[data-error-for="' + id + '"]');
  if (mensagem) {
    wrapper.classList.add("invalid");
    if (erro) erro.textContent = mensagem;
  } else {
    wrapper.classList.remove("invalid");
    if (erro) erro.textContent = "";
  }
}

/* Limpa o erro assim que o usuário corrige o campo */
CAMPOS_OBRIGATORIOS.forEach(function (campo) {
  const el = document.getElementById(campo.id);
  el.addEventListener("input", function () {
    if (el.value.trim()) definirErro(campo.id, "");
  });
  el.addEventListener("change", function () {
    if (el.value.trim()) definirErro(campo.id, "");
  });
});

function validar() {
  let valido = true;
  let primeiroInvalido = null;
  CAMPOS_OBRIGATORIOS.forEach(function (campo) {
    const el = document.getElementById(campo.id);
    if (!el.value.trim()) {
      definirErro(campo.id, campo.msg);
      valido = false;
      if (!primeiroInvalido) primeiroInvalido = el;
    } else {
      definirErro(campo.id, "");
    }
  });
  if (primeiroInvalido) primeiroInvalido.focus();
  return valido;
}

function montarMensagem() {
  const v = function (id) {
    return document.getElementById(id).value.trim();
  };
  const periodo = v("periodo") || "Sem preferência";
  return (
    "Olá, Reparo Certo! Quero solicitar um orçamento.\n\n" +
    "Nome: " + v("nome") + "\n" +
    "Telefone: " + v("telefone") + "\n" +
    "Cidade/Bairro: " + v("cidade") + "\n" +
    "Serviço desejado: " + v("servico") + "\n" +
    "Descrição: " + v("descricao") + "\n" +
    "Melhor período: " + periodo
  );
}

if (form) {
  form.addEventListener("submit", function (evento) {
    evento.preventDefault();
    if (!validar()) return;
    abrirWhatsApp(montarMensagem());
  });
}

/* ------------------------------------------------------------
   Card "Outros serviços" — rola ao formulário e pré-se