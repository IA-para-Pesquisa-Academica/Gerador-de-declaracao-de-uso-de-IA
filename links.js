"use strict";

/* "em breve" nos links que ainda são placeholder.
 *
 * Enquanto o endereço tiver "SEU-" — SEU-CODIGO, SEU-ASIN, SEU-PERFIL —, o
 * destino não existe e clicar leva a uma página de erro. Em vez de manter
 * uma lista de quais já estão no ar, o próprio endereço decide: trocado o
 * placeholder pelo link real, o selo some sozinho e o link volta a ser
 * clicável. Sem isso, alguém vai publicar o livro e esquecer de tirar o
 * "em breve" de um dos sete.
 */
function marcaEmBreve(raiz) {
  var links = raiz.querySelectorAll('a[href*="SEU-"]');
  Array.prototype.forEach.call(links, function (a) {
    a.classList.add("em-breve");
    a.setAttribute("aria-disabled", "true");
    a.removeAttribute("target");
    var titulo = a.getAttribute("title") || a.getAttribute("aria-label") || "";
    a.setAttribute("title", titulo ? titulo + " — em breve" : "em breve");
    var onde = a.querySelector(".rotulo") || a.querySelector("span");
    if (onde && onde.children.length) {
      var selo = document.createElement("span");
      selo.className = "selo-breve";
      selo.textContent = "em breve";
      onde.appendChild(selo);
    }
    a.addEventListener("click", function (e) { e.preventDefault(); });
  });
}

document.addEventListener("DOMContentLoaded", function () {
  marcaEmBreve(document);
});
