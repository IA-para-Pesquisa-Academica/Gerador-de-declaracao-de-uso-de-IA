/* Alternância entre tema claro e escuro.
 *
 * O estado mora em <html data-tema>, e a escolha é gravada em
 * localStorage sob a chave "tema". É a única coisa que estas páginas
 * guardam, e o texto de privacidade diz isso com todas as letras: o
 * conteúdo digitado continua sem sair da máquina e sem ser gravado.
 *
 * Sem escolha feita, vale a preferência do sistema — por isso o
 * data-tema só é escrito quando a pessoa clica. O trecho que evita o
 * clarão de meio segundo ao carregar está inline no <head> de cada
 * página, porque precisa rodar antes do primeiro quadro.
 */
"use strict";

(function () {
  function escuroAgora() {
    var escolhido = document.documentElement.getAttribute("data-tema");
    if (escolhido) return escolhido === "escuro";
    return window.matchMedia &&
           window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function liga(botao) {
    botao.addEventListener("click", function () {
      var alvo = escuroAgora() ? "claro" : "escuro";
      document.documentElement.setAttribute("data-tema", alvo);
      try { localStorage.setItem("tema", alvo); } catch (e) { /* modo privado */ }
      botao.setAttribute("aria-pressed", alvo === "escuro" ? "true" : "false");
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var b = document.getElementById("tema");
    if (b) liga(b);
  });
})();
