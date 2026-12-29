/* Gerador de declaração de uso de IA em pesquisa.
 *
 * Acompanha o Apêndice A de "Introdução à Pesquisa Científica Assistida
 * por IA". Roda inteiramente no navegador: não há fetch, XHR, WebSocket,
 * beacon, formulário com action nem armazenamento. Essa restrição é
 * deliberada e é a razão de o arquivo ser um só, sem dependência externa
 * — uma biblioteca de CDN seria uma requisição de rede, e o art. 7º da
 * Portaria CNPq nº 3.004/2026 veda inserir conteúdo sob sigilo em
 * ferramenta de terceiro. O título de um projeto não submetido é conteúdo
 * sob sigilo.
 *
 * As listas de fases e finalidades abaixo são as do art. 4º, II e III, da
 * Portaria CNPq nº 3.004/2026, nas palavras do próprio texto. O texto diz
 * "dentre outros": as listas são exemplificativas, e é por isso que há
 * sempre um campo livre.
 */

"use strict";

/* ─────────────────────────────────────────────── vocabulário ── */

const FASES = [
  ["concepcao",  "concepção",                  "conception"],
  ["coleta",     "coleta de dados",            "data collection"],
  ["analise",    "análise de dados",           "data analysis"],
  ["codigo",     "geração de códigos numéricos", "generation of numerical code"],
  ["redacao",    "redação",                    "writing"],
  ["revisao",    "revisão",                    "revision"],
  ["submissao",  "submissão",                  "submission"],
];

const FINS = [
  ["gramatical", "apoio à revisão gramatical",   "grammar checking"],
  ["sumarizar",  "sumarização",                  "summarisation"],
  ["tabelas",    "estruturação de tabelas",      "structuring of tables"],
  ["consistencia", "análise de consistência",    "consistency checking"],
  ["correcao",   "correção",                     "correction"],
  ["gerarcodigo", "geração ou correção de código", "generation or correction of code"],
  ["traducao",   "tradução",                     "translation"],
  ["busca",      "busca preliminar de referências", "preliminary reference search"],
  ["formatacao", "formatação",                   "formatting"],
];

/* Cada atestado é uma frase e o dispositivo que a exige. Marcar por
 * padrão é correto porque cada um deles é obrigação, não opção: quem
 * precisa desmarcar tem um problema a resolver antes de submeter. */
const ATESTADOS = [
  {
    id: "sigilo",
    rotulo: "Nenhum conteúdo sob sigilo foi inserido nas ferramentas",
    disp: { cnpq: "CNPq 3.004, art. 7º", capes: "CAPES 494, art. 18" },
    pt: "Nenhum conteúdo sujeito a sigilo, confidencialidade ou restrição " +
        "de acesso foi inserido nas ferramentas acima.",
    en: "No confidential, restricted or otherwise protected content was " +
        "entered into the tools listed above.",
  },
  {
    id: "revisao",
    rotulo: "Revisei e validei integralmente todo o conteúdo produzido",
    disp: { cnpq: "CNPq 3.004, art. 6º, § 1º", capes: "CAPES 494, art. 32" },
    pt: "Todo o conteúdo produzido com esse auxílio foi integralmente " +
        "revisado e validado por mim. A responsabilidade pelo conteúdo " +
        "final é integral e indelegável.",
    en: "All content produced with this assistance was fully reviewed and " +
        "validated by me. Responsibility for the final content is entire " +
        "and non-delegable.",
  },
  {
    id: "referencias",
    rotulo: "Verifiquei individualmente a existência e a exatidão de cada referência",
    disp: { cnpq: "CNPq 3.004, art. 6º",
            capes: "CAPES 494, art. 29, IV, e art. 30, par. ún., IV" },
    pt: "A existência e a exatidão de cada referência citada foram " +
        "verificadas individualmente contra o registro do editor.",
    en: "The existence and accuracy of every cited reference were checked " +
        "individually against the publisher's record.",
  },
  {
    id: "autoria",
    rotulo: "Nenhuma autoria ou coautoria foi atribuída a sistema de IA",
    disp: { cnpq: "CNPq 2.664, art. 9º, I, d",
            capes: "CAPES 494, art. 30, par. ún., III" },
    pt: "Nenhuma autoria ou coautoria foi atribuída a sistema de " +
        "inteligência artificial, e nenhum conteúdo gerado por IA foi " +
        "apresentado como de autoria humana.",
    en: "No authorship or co-authorship was attributed to an artificial " +
        "intelligence system, and no AI-generated content was presented " +
        "as human-authored.",
  },
  {
    id: "nucleo",
    rotulo: "O núcleo do esforço intelectual não foi delegado à ferramenta",
    disp: { capes: "CAPES 494, art. 30 e par. ún., I e V" },
    pt: "As hipóteses, o desenho metodológico, a interpretação dos " +
        "resultados e as conclusões são de minha autoria intelectual " +
        "substantiva.",
    en: "The hypotheses, study design, interpretation of results and " +
        "conclusions are my own substantive intellectual work.",
  },
  {
    id: "termos",
    rotulo: "Li os termos de uso quanto a treinamento com os dados inseridos",
    disp: { cnpq: "CNPq 3.004, art. 6º, § 2º" },
    pt: "Os termos de uso das ferramentas empregadas foram consultados " +
        "quanto à eventual utilização dos dados inseridos para " +
        "treinamento de modelos.",
    en: "The terms of use of the tools employed were reviewed with " +
        "respect to any use of the submitted data for model training.",
  },
];

/* As listas abaixo são de conveniência, não de recomendação: estão em
 * ordem alfabética dentro de cada grupo, e o livro é agnóstico a modelo.
 * Elas existem porque digitar o nome da ferramenta à mão produz
 * "chatgpt", "ChatGPT 4", "Chat GPT" na mesma declaração, e uma
 * declaração não é auditável se o mesmo objeto aparece com três nomes.
 * Nenhuma lista é exaustiva, e é por isso que todas terminam em "Outro". */

const OUTRO = "__outro";

const FERRAMENTAS = [
  ["Modelos de linguagem de uso geral", [
    "ChatGPT (OpenAI)", "Claude (Anthropic)", "Copilot (Microsoft)",
    "DeepSeek", "Gemini (Google)", "Grok (xAI)", "Llama (Meta)",
    "Mistral", "Qwen (Alibaba)",
  ]],
  ["Agentes e assistentes de código", [
    "Claude Code", "Codex CLI", "Cursor", "Gemini CLI", "GitHub Copilot",
    "Jupyter AI", "Windsurf",
  ]],
  ["Busca, triagem e literatura", [
    "ASReview", "Connected Papers", "Consensus", "Elicit", "Litmaps",
    "Perplexity", "Rayyan", "Research Rabbit", "Scite",
    "Semantic Scholar",
  ]],
  ["Escrita, revisão e tradução", [
    "DeepL", "Grammarly", "LanguageTool", "Paperpal", "Trinka",
    "Writefull",
  ]],
  ["Imagem e figura", [
    "BioRender (recursos de IA)", "DALL-E", "Midjourney",
    "Stable Diffusion",
  ]],
  ["Transcrição e áudio", ["Otter.ai", "Whisper (OpenAI)"]],
];

/* Técnicas de IA preditiva, em pares [português, inglês], porque a
 * declaração sai nos dois idiomas e "floresta aleatória" não é o nome
 * que um editor internacional espera ler. */
const TECNICAS = [
  ["Aprendizado supervisionado", [
    ["floresta aleatória (random forest)", "random forest"],
    ["gradient boosting (XGBoost, LightGBM)", "gradient boosting (XGBoost, LightGBM)"],
    ["k-vizinhos mais próximos (k-NN)", "k-nearest neighbours (k-NN)"],
    ["máquina de vetores de suporte (SVM)", "support vector machine (SVM)"],
    ["regressão linear regularizada (LASSO, ridge)", "regularised linear regression (LASSO, ridge)"],
    ["regressão logística", "logistic regression"],
  ]],
  ["Redes neurais", [
    ["ajuste fino de modelo pré-treinado", "fine-tuning of a pre-trained model"],
    ["rede neural convolucional (CNN)", "convolutional neural network (CNN)"],
    ["rede neural densa (MLP)", "multilayer perceptron (MLP)"],
    ["rede neural recorrente (RNN, LSTM)", "recurrent neural network (RNN, LSTM)"],
    ["transformer", "transformer"],
  ]],
  ["Não supervisionado e redução de dimensão", [
    ["agrupamento hierárquico", "hierarchical clustering"],
    ["análise de componentes principais (PCA)", "principal component analysis (PCA)"],
    ["detecção de anomalia", "anomaly detection"],
    ["k-médias (k-means)", "k-means clustering"],
    ["UMAP ou t-SNE", "UMAP or t-SNE"],
  ]],
  ["Modelos probabilísticos", [
    ["modelo bayesiano hierárquico", "hierarchical Bayesian model"],
    ["modelo oculto de Markov (HMM)", "hidden Markov model (HMM)"],
    ["Naive Bayes", "naive Bayes"],
  ]],
];

const FINS_IAP = [
  ["Tarefa", [
    ["agrupar amostras", "cluster samples"],
    ["classificação binária", "binary classification"],
    ["classificação multiclasse", "multiclass classification"],
    ["detectar anomalias", "detect anomalies"],
    ["gerar sequências", "generate sequences"],
    ["imputar valores ausentes", "impute missing values"],
    ["predizer estrutura", "predict structure"],
    ["predizer interação", "predict interaction"],
    ["regressão de valor contínuo", "continuous-value regression"],
    ["segmentar imagem", "segment images"],
    ["selecionar variáveis", "select features"],
  ]],
];

/* ─────────────────────────────────────────────── utilidades ── */

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function el(tag, attrs, filhos) {
  const n = document.createElement(tag);
  for (const k in (attrs || {})) {
    if (k === "class") n.className = attrs[k];
    else if (k === "text") n.textContent = attrs[k];
    else if (k === "html") n.innerHTML = attrs[k];
    else n.setAttribute(k, attrs[k]);
  }
  (filhos || []).forEach((f) => n.appendChild(f));
  return n;
}

/* Junta uma lista em prosa: "a, b e c" — nunca "a, b, c", que num
 * documento normativo lê como lista truncada. */
function serie(itens, e) {
  if (itens.length === 0) return "";
  if (itens.length === 1) return itens[0];
  return itens.slice(0, -1).join(", ") + " " + e + " " + itens[itens.length - 1];
}

/* ─────────────────────────────────────── selects com "Outro" ── */

/* Preenche um <select> a partir de grupos. `pares` diz se cada item é
 * [pt, en] em vez de uma string só. O valor da opção é sempre o rótulo em
 * português, e o inglês fica no data-en — assim o que o usuário escolheu
 * continua legível no DOM, que é o que uma pessoa inspeciona quando
 * desconfia da ferramenta. */
function preenche(sel, grupos, pares, vazio) {
  sel.appendChild(el("option", { value: "", text: vazio || "Selecione…" }));
  grupos.forEach(([titulo, itens]) => {
    const g = el("optgroup", { label: titulo });
    itens.forEach((item) => {
      const pt = pares ? item[0] : item;
      const o = el("option", { value: pt, text: pt });
      if (pares) o.dataset.en = item[1];
      g.appendChild(o);
    });
    sel.appendChild(g);
  });
  sel.appendChild(el("option", { value: OUTRO, text: "Outro (especificar)" }));
}

/* Liga o select ao seu campo livre: o campo só existe na tela quando
 * "Outro" está selecionado. */
function ligaOutro(sel, campo) {
  const mostra = () => {
    campo.hidden = sel.value !== OUTRO;
    if (!campo.hidden) campo.focus();
  };
  sel.addEventListener("change", mostra);
  mostra();
}

/* O valor efetivo de um par select + campo livre, no idioma pedido. */
function valorEscolha(sel, campo, idioma) {
  if (!sel) return "";
  if (sel.value === OUTRO) return campo ? campo.value.trim() : "";
  if (idioma === "en") {
    const o = sel.selectedOptions[0];
    if (o && o.dataset.en) return o.dataset.en;
  }
  return sel.value;
}

/* ─────────────────────────────────────────── ferramentas UI ── */

let contador = 0;

function caixas(nome, lista, prefixo) {
  const grade = el("div", { class: "caixas" });
  lista.forEach(([id, pt]) => {
    const inp = el("input", { type: "checkbox", value: id });
    inp.dataset.grupo = nome;
    const lab = el("label", { class: "chk" }, [inp, el("span", { text: pt })]);
    grade.appendChild(lab);
  });
  return el("div", { class: "grupo" }, [
    el("div", { class: "rotulo", text: prefixo }), grade,
  ]);
}

function novaFerramenta(foco) {
  contador += 1;
  const n = contador;
  const bloco = el("div", { class: "ferramenta" });
  bloco.dataset.n = String(n);

  const btnRemover = el("button", {
    type: "button", class: "remover", text: "remover",
  });
  btnRemover.addEventListener("click", () => {
    bloco.remove();
    if (!$("#ferramentas .ferramenta")) novaFerramenta(false);
    gerar();
  });

  bloco.appendChild(el("header", {}, [
    el("h3", { text: "Ferramenta " + n }), btnRemover,
  ]));

  const nome = el("select", {});
  nome.dataset.campo = "nome";
  preenche(nome, FERRAMENTAS, false);
  const nomeOutro = el("input", {
    type: "text", placeholder: "nome da ferramenta, como ela se apresenta",
  });
  nomeOutro.dataset.campo = "nome-outro";
  nomeOutro.className = "outro";
  ligaOutro(nome, nomeOutro);

  const versao = el("input", {
    type: "text", placeholder: "ex.: Opus 4.5 — deixe vazio se não houver versão pública",
  });
  versao.dataset.campo = "versao";

  bloco.appendChild(el("div", { class: "linha" }, [
    el("label", { text: "Ferramenta ou modelo" }, [nome, nomeOutro]),
    el("label", { text: "Versão" }, [versao]),
  ]));

  bloco.appendChild(caixas("fase", FASES,
    "Fases da pesquisa em que foi usada (art. 4º, II)"));
  bloco.appendChild(caixas("fim", FINS,
    "Finalidades específicas de uso (art. 4º, III)"));

  const outro = el("input", {
    type: "text",
    placeholder: "ex.: geração de nomes de variável; checagem de unidades de diluição",
  });
  outro.dataset.campo = "outro";
  bloco.appendChild(el("label", {
    text: "Outras finalidades, separadas por ponto e vírgula",
  }, [outro]));

  $("#ferramentas").appendChild(bloco);
  bloco.addEventListener("input", gerar);
  bloco.addEventListener("change", gerar);
  if (foco) nome.focus();
  return bloco;
}

function lerFerramentas() {
  return $$("#ferramentas .ferramenta").map((b) => {
    const val = (c) => {
      const n = b.querySelector('[data-campo="' + c + '"]');
      return n ? n.value.trim() : "";
    };
    const marcadas = (g) =>
      Array.from(b.querySelectorAll('[data-grupo="' + g + '"]:checked'))
        .map((i) => i.value);
    const sel = b.querySelector('[data-campo="nome"]');
    const selOutro = b.querySelector('[data-campo="nome-outro"]');
    return {
      nome: valorEscolha(sel, selOutro),
      versao: val("versao"),
      fases: marcadas("fase"),
      fins: marcadas("fim"),
      outros: val("outro").split(";").map((s) => s.trim()).filter(Boolean),
    };
  }).filter((f) => f.nome !== "");
}

/* ───────────────────────────────────────────── atestados UI ── */

function montaAtestados() {
  const caixa = $("#atestados");
  ATESTADOS.forEach((a) => {
    const inp = el("input", { type: "checkbox", value: a.id, checked: "checked" });
    inp.dataset.atestado = "1";
    const disp = [a.disp.cnpq, a.disp.capes].filter(Boolean).join(" · ");
    caixa.appendChild(el("label", { class: "chk" }, [
      inp,
      el("span", {}, [
        document.createTextNode(a.rotulo),
        el("span", { class: "disp", text: disp }),
      ]),
    ]));
  });
  caixa.addEventListener("change", gerar);
}

/* ───────────────────────────────────────────────── geração ── */

/* As partes da última declaração gerada, para o .docx. */
let ULTIMA = { titulo: "", abertura: "", itens: [], paragrafos: [] };

function rotuloFase(id, idioma) {
  const f = FASES.find((x) => x[0] === id);
  return f ? (idioma === "en" ? f[2] : f[1]) : id;
}

function rotuloFim(id, idioma) {
  const f = FINS.find((x) => x[0] === id);
  return f ? (idioma === "en" ? f[2] : f[1]) : id;
}

function fundamento(base, idioma) {
  if (base === "nenhuma") return "";
  // Os atos são brasileiros: o nome fica em português mesmo na versão em
  // inglês, porque é por ele que um editor estrangeiro os localiza. O que
  // muda é a conjunção interna da citação, que é texto corrido.
  const cnpq = idioma === "en"
    ? "Portaria CNPq nº 3.004/2026, art. 4"
    : "Portaria CNPq nº 3.004/2026, art. 4º";
  const capes = idioma === "en"
    ? "Portaria CAPES nº 494/2026, arts. 14 and 32"
    : "Portaria CAPES nº 494/2026, arts. 14 e 32";
  const alvo = base === "cnpq" ? [cnpq]
             : base === "capes" ? [capes] : [cnpq, capes];
  if (idioma === "en") {
    const agencia = base === "capes"
      ? "the Brazilian research funding agency CAPES"
      : base === "cnpq"
      ? "the Brazilian research funding agency CNPq"
      : "the Brazilian research funding agencies CNPq and CAPES";
    return ", pursuant to " + serie(alvo, "and") + ", of " + agencia;
  }
  return ", nos termos da " + serie(alvo, "e da");
}

function frasesFerramenta(f, idioma) {
  const nome = f.versao ? f.nome + ", versão " + f.versao : f.nome;
  const nomeEn = f.versao ? f.nome + ", version " + f.versao : f.nome;
  const fases = f.fases.map((i) => rotuloFase(i, idioma));
  const fins = f.fins.map((i) => rotuloFim(i, idioma)).concat(f.outros);

  if (idioma === "en") {
    let s = "**" + nomeEn + "**";
    s += fases.length ? " — used during " + serie(fases, "and") : " — used";
    s += fins.length ? ", for " + serie(fins, "and") + "." : ".";
    return s;
  }
  let s = "**" + nome + "**";
  s += fases.length ? " — utilizada na fase de " + serie(fases, "e")
                    : " — utilizada";
  s += fins.length ? ", com a finalidade de " + serie(fins, "e") + "." : ".";
  return s;
}

function textoIAP(idioma) {
  if (!$("#tem-iap").checked) return "";
  const t = valorEscolha($("#iap-tecnica"), $("#iap-tecnica-outro"), idioma);
  const d = $("#iap-dados").value.trim();
  const fi = valorEscolha($("#iap-fim"), $("#iap-fim-outro"), idioma);
  const v = $("#iap-val").value.trim();
  if (!t && !d && !fi) return "";
  if (idioma === "en") {
    let s = "This work involved training a predictive artificial " +
            "intelligence model" + (t ? " of the " + t + " type" : "") +
            (d ? ", on " + d : "") + (fi ? ", for " + fi : "") + ".";
    if (v) s += " " + v.charAt(0).toUpperCase() + v.slice(1) + ".";
    return s;
  }
  let s = "Este trabalho envolveu o treinamento de modelo de inteligência " +
          "artificial preditiva" + (t ? " do tipo " + t : "") +
          (d ? ", sobre " + d : "") + (fi ? ", para " + fi : "") + ".";
  if (v) s += " " + v.charAt(0).toUpperCase() + v.slice(1) + ".";
  return s;
}

function gerar() {
  const idioma = $('input[name="idioma"]:checked').value;
  const formato = $('input[name="formato"]:checked').value;
  const base = $('input[name="base"]:checked').value;

  const fs = lerFerramentas();
  const avisos = [];

  const titulo = idioma === "en"
    ? "Declaration of use of artificial intelligence tools"
    : "Declaração de uso de ferramentas de inteligência artificial";

  if (fs.length === 0 && !$("#tem-iap").checked) {
    $("#saida").value = idioma === "en"
      ? "Fill in at least one tool above, and the declaration appears here."
      : "Preencha ao menos uma ferramenta acima, e a declaração aparece aqui.";
    mostraAvisos([]);
    return;
  }

  const abertura = idioma === "en"
    ? "I hereby declare the use of the following artificial intelligence " +
      "tools in the preparation of this work" + fundamento(base, idioma) + ":"
    : "Declaro o uso das seguintes ferramentas de inteligência artificial " +
      "na elaboração deste trabalho" + fundamento(base, idioma) + ":";

  const itens = fs.map((f) => frasesFerramenta(f, idioma));

  fs.forEach((f) => {
    if (f.fases.length === 0) {
      avisos.push(idioma === "en"
        ? "“" + f.nome + "”: no research phase marked. Art. 4º, II requires it."
        : "“" + f.nome + "”: nenhuma fase marcada. O art. 4º, II a exige.");
    }
    if (f.fins.length === 0 && f.outros.length === 0) {
      avisos.push(idioma === "en"
        ? "“" + f.nome + "”: no purpose given. Art. 4º, III requires it."
        : "“" + f.nome + "”: nenhuma finalidade indicada. O art. 4º, III a exige.");
    }
    if (!f.versao) {
      avisos.push(idioma === "en"
        ? "“" + f.nome + "”: no version. Art. 4º, I requires it when available."
        : "“" + f.nome + "”: sem versão. O art. 4º, I a exige quando disponível.");
    }
  });

  const marcados = ATESTADOS.filter((a) =>
    $('#atestados input[value="' + a.id + '"]').checked);
  ATESTADOS.filter((a) => !marcados.includes(a)).forEach((a) => {
    avisos.push((idioma === "en" ? "Unchecked: " : "Desmarcado: ") +
      a.rotulo + " (" + [a.disp.cnpq, a.disp.capes].filter(Boolean).join("; ") + ")");
  });

  const paragrafos = marcados.map((a) => a[idioma]);
  const iap = textoIAP(idioma);
  if (iap) paragrafos.push(iap);
  if ($("#tem-iap").checked && !iap) {
    avisos.push(idioma === "en"
      ? "Predictive model marked but not described. Art. 9º requires a formal declaration."
      : "Modelo preditivo marcado mas não descrito. O art. 9º exige declaração formal.");
  }

  mostraAvisos(avisos);
  // O .docx precisa das partes, não do texto já montado: negrito, lista
  // numerada e parágrafos são estruturas, e remontá-las a partir de texto
  // corrido seria adivinhação.
  ULTIMA = { titulo: titulo, abertura: abertura, itens: itens,
             paragrafos: paragrafos };
  const nota = $("#nota-docx");
  if (nota) nota.hidden = formato !== "docx";
  $("#saida").value = compoe(titulo, abertura, itens, paragrafos,
                             formato === "docx" ? "texto" : formato);
}

function compoe(titulo, abertura, itens, paragrafos, formato) {
  const limpa = (s) => s.replace(/\*\*/g, "");

  if (formato === "markdown") {
    return ["## " + titulo, "", abertura, "",
      ...itens.map((s, i) => (i + 1) + ". " + s), "",
      ...paragrafos.map((p) => p + "\n")].join("\n").trim() + "\n";
  }

  if (formato === "latex") {
    const esc = (s) => s.replace(/\\/g, "\\textbackslash{}")
                        .replace(/([&%$#_{}])/g, "\\$1")
                        .replace(/\*\*(.+?)\*\*/g, "\\textbf{$1}");
    return ["\\section*{" + esc(titulo) + "}", "",
      esc(abertura), "", "\\begin{enumerate}",
      ...itens.map((s) => "  \\item " + esc(s)),
      "\\end{enumerate}", "",
      ...paragrafos.map((p) => esc(p) + "\n")].join("\n").trim() + "\n";
  }

  return [titulo.toUpperCase(), "", limpa(abertura), "",
    ...itens.map((s, i) => (i + 1) + ". " + limpa(s)), "",
    ...paragrafos.map((p) => limpa(p) + "\n")].join("\n").trim() + "\n";
}

/* ─────────────────────────────────────────────────── .docx ── */

/* Um .docx é um ZIP com XML dentro. Escrevê-lo aqui, à mão, é mais
 * trabalho do que chamar uma biblioteca — e é a única forma compatível
 * com a regra desta página: nenhuma dependência externa, porque toda
 * dependência externa viria por rede. São ~70 linhas, e o formato não
 * muda: ZIP com método 0 (armazenado, sem compressão), que o Word, o
 * LibreOffice e o Google Docs abrem sem reclamar. Sem compressão o
 * arquivo fica maior; uma declaração tem três parágrafos, e "maior"
 * aqui é 6 kB em vez de 4.
 */

function crc32(bytes) {
  let c, tabela = crc32.tabela;
  if (!tabela) {
    tabela = crc32.tabela = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
      tabela[n] = c >>> 0;
    }
  }
  let crc = 0xFFFFFFFF;
  for (let i = 0; i < bytes.length; i++) {
    crc = (crc >>> 8) ^ tabela[(crc ^ bytes[i]) & 0xFF];
  }
  return (crc ^ 0xFFFFFFFF) >>> 0;
}

/* ZIP sem compressão. `arquivos` é [[nome, texto], ...]. */
function zip(arquivos) {
  const cod = new TextEncoder();
  const partes = [];
  const central = [];
  let deslocamento = 0;

  const u16 = (v) => [v & 0xFF, (v >>> 8) & 0xFF];
  const u32 = (v) => [v & 0xFF, (v >>> 8) & 0xFF, (v >>> 16) & 0xFF,
                      (v >>> 24) & 0xFF];

  arquivos.forEach(([nome, texto]) => {
    const dados = cod.encode(texto);
    const nomeB = cod.encode(nome);
    const soma = crc32(dados);
    // Data fixa (1980-01-01): um .docx gerado duas vezes com o mesmo
    // conteúdo precisa dar o mesmo arquivo, byte a byte.
    const cab = [].concat(
      u32(0x04034b50), u16(20), u16(0x0800), u16(0), u16(0), u16(33),
      u32(soma), u32(dados.length), u32(dados.length),
      u16(nomeB.length), u16(0));
    partes.push(new Uint8Array(cab), nomeB, dados);

    // Um par por arquivo. push(a, b) empilharia dois itens soltos, e o
    // forEach abaixo desestrutura pares — o diretório central sairia vazio
    // e o .zip abriria sem nenhum arquivo dentro.
    central.push([[].concat(
      u32(0x02014b50), u16(20), u16(20), u16(0x0800), u16(0), u16(0), u16(33),
      u32(soma), u32(dados.length), u32(dados.length),
      u16(nomeB.length), u16(0), u16(0), u16(0), u16(0), u32(0),
      u32(deslocamento)), nomeB]);
    deslocamento += cab.length + nomeB.length + dados.length;
  });

  const dir = [];
  let tamDir = 0;
  central.forEach(([c, n]) => {
    dir.push(new Uint8Array(c), n);
    tamDir += c.length + n.length;
  });
  const fim = new Uint8Array([].concat(
    u32(0x06054b50), u16(0), u16(0), u16(arquivos.length),
    u16(arquivos.length), u32(tamDir), u32(deslocamento), u16(0)));

  return new Blob(partes.concat(dir, [fim]),
                  { type: "application/vnd.openxmlformats-officedocument." +
                          "wordprocessingml.document" });
}

function xmlEsc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/* Um parágrafo de Word. O que vem entre ** no texto sai em negrito. */
function paragrafoDocx(texto, estilo) {
  const titulo = estilo === "titulo";
  const partes = String(texto).split(/\*\*(.+?)\*\*/g);
  let corpo = "";
  partes.forEach((p, i) => {
    if (!p) return;
    const forte = titulo || i % 2 === 1;
    const rPr = forte
      ? "<w:rPr><w:b/>" + (titulo ? '<w:sz w:val="26"/>' : "") + "</w:rPr>"
      : "";
    corpo += "<w:r>" + rPr + '<w:t xml:space="preserve">' + xmlEsc(p) +
             "</w:t></w:r>";
  });
  const pPr = titulo
    ? '<w:pPr><w:spacing w:after="240"/></w:pPr>'
    : estilo === "item"
      ? '<w:pPr><w:spacing w:after="80"/><w:ind w:left="567" w:hanging="283"/></w:pPr>'
      : '<w:pPr><w:spacing w:after="180"/><w:jc w:val="both"/></w:pPr>';
  return "<w:p>" + pPr + corpo + "</w:p>";
}

function docx(titulo, abertura, itens, paragrafos) {
  const corpo = [paragrafoDocx(titulo, "titulo"), paragrafoDocx(abertura)]
    .concat(itens.map((s, i) => paragrafoDocx((i + 1) + ". " + s, "item")))
    .concat(paragrafos.map((p) => paragrafoDocx(p)))
    .join("");

  const documento =
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n' +
    '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">' +
    "<w:body>" + corpo +
    '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/>' +
    '<w:pgMar w:top="1418" w:right="1418" w:bottom="1418" w:left="1418"/>' +
    "</w:sectPr></w:body></w:document>";

  const tipos =
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n' +
    '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
    '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
    '<Default Extension="xml" ContentType="application/xml"/>' +
    '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>' +
    '<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>' +
    "</Types>";

  const rels =
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n' +
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>' +
    "</Relationships>";

  const relsDoc =
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n' +
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>' +
    "</Relationships>";

  // Times New Roman 12 pt: é o que a maioria dos formulários de agência
  // de fomento pede, e trocar fonte em documento recebido é trabalho.
  const estilos =
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n' +
    '<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">' +
    "<w:docDefaults><w:rPrDefault><w:rPr>" +
    '<w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/>' +
    '<w:sz w:val="24"/><w:lang w:val="pt-BR"/>' +
    "</w:rPr></w:rPrDefault></w:docDefaults></w:styles>";

  return zip([
    ["[Content_Types].xml", tipos],
    ["_rels/.rels", rels],
    ["word/_rels/document.xml.rels", relsDoc],
    ["word/document.xml", documento],
    ["word/styles.xml", estilos],
  ]);
}

function mostraAvisos(lista) {
  const caixa = $("#avisos");
  if (lista.length === 0) { caixa.hidden = true; caixa.innerHTML = ""; return; }
  caixa.hidden = false;
  caixa.innerHTML = "";
  caixa.appendChild(el("strong", {
    text: "A declaração está incompleta em relação ao que a norma exige:",
  }));
  const ul = el("ul");
  lista.forEach((t) => ul.appendChild(el("li", { text: t })));
  caixa.appendChild(ul);
}

/* ───────────────────────────────────────────────── ligação ── */

function copiar() {
  const ta = $("#saida");
  ta.select();
  ta.setSelectionRange(0, ta.value.length);
  let ok = false;
  try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
  if (!ok && navigator.clipboard) {
    navigator.clipboard.writeText(ta.value).then(() => sinal("copiado"),
                                                  () => sinal("copie à mão"));
    return;
  }
  sinal(ok ? "copiado" : "copie à mão");
}

function sinal(msg) {
  const a = $("#aviso-copia");
  a.textContent = msg;
  setTimeout(() => { a.textContent = ""; }, 2500);
}

function baixar() {
  const formato = $('input[name="formato"]:checked').value;
  const ext = formato === "markdown" ? "md"
            : formato === "latex" ? "tex"
            : formato === "docx" ? "docx" : "txt";
  // Blob e object URL são locais ao navegador: o arquivo nunca é enviado.
  const b = formato === "docx"
    ? docx(ULTIMA.titulo, ULTIMA.abertura, ULTIMA.itens, ULTIMA.paragrafos)
    : new Blob([$("#saida").value], { type: "text/plain;charset=utf-8" });
  const u = URL.createObjectURL(b);
  const a = el("a", { href: u, download: "declaracao-uso-de-ia." + ext });
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(u);
}

document.addEventListener("DOMContentLoaded", () => {
  montaAtestados();
  novaFerramenta(false);

  $("#add-ferramenta").addEventListener("click", () => novaFerramenta(true));
  $("#tem-iap").addEventListener("change", (e) => {
    $("#iap-campos").hidden = !e.target.checked;
    gerar();
  });
  preenche($("#iap-tecnica"), TECNICAS, true);
  preenche($("#iap-fim"), FINS_IAP, true);
  ligaOutro($("#iap-tecnica"), $("#iap-tecnica-outro"));
  ligaOutro($("#iap-fim"), $("#iap-fim-outro"));
  ["#iap-tecnica", "#iap-tecnica-outro", "#iap-dados", "#iap-fim",
   "#iap-fim-outro", "#iap-val"]
    .forEach((s) => {
      $(s).addEventListener("input", gerar);
      $(s).addEventListener("change", gerar);
    });
  $$('input[name="idioma"], input[name="formato"], input[name="base"]')
    .forEach((r) => r.addEventListener("change", gerar));
  $("#copiar").addEventListener("click", copiar);
  $("#baixar").addEventListener("click", baixar);

  gerar();
  iniciaModalNovidades();
});

function iniciaModalNovidades() {
  const CHAVE_INSCRITO = "novidades-inscrito";
  const CHAVE_SESSAO = "novidades-dispensado";
  const modal = $("#modal-novidades");
  const form = $("#form-novidades");
  const email = $("#novidades-email");
  const enviar = $("#novidades-enviar");
  const agoraNao = $("#novidades-agora-nao");
  const fecharBtn = $("#novidades-fechar");
  const abrirBtn = $("#abrir-novidades");
  const selo = $("#novidades-selo");
  const agradecimento = $("#novidades-agradecimento");
  const estado = $("#novidades-estado");
  const iframe = $("#resposta-novidades");
  const saida = $("#saida");
  const copiarBtn = $("#copiar");
  const baixarBtn = $("#baixar");
  if (!modal || !form || !iframe) return;

  let enviando = false;
  let timerAbertura = null;

  const naoIncomodar = () => {
    try {
      return Boolean(localStorage.getItem(CHAVE_INSCRITO)) ||
             Boolean(sessionStorage.getItem(CHAVE_SESSAO));
    } catch (e) {
      return false;
    }
  };

  const marcaDispensado = () => {
    try { sessionStorage.setItem(CHAVE_SESSAO, "1"); } catch (e) {}
  };

  const marcaInscrito = () => {
    try {
      localStorage.setItem(CHAVE_INSCRITO, "1");
      sessionStorage.setItem(CHAVE_SESSAO, "1");
    } catch (e) {}
  };

  const abrir = (aposEntrega) => {
    if (selo) {
      selo.textContent = aposEntrega
        ? "Declaração pronta · @ia_para_pesquisa"
        : "@ia_para_pesquisa";
    }
    if (agradecimento) {
      agradecimento.hidden = !aposEntrega;
    }
    if (estado) {
      estado.textContent = "";
      estado.className = "estado-avisos modal-estado";
    }
    if (enviar) enviar.disabled = false;
    if (typeof modal.showModal === "function") {
      if (!modal.open) modal.showModal();
    } else {
      modal.setAttribute("open", "");
    }
    if (email) email.focus();
  };

  const agendarAposValor = () => {
    if (naoIncomodar() || modal.open) return;
    if (timerAbertura) clearTimeout(timerAbertura);
    timerAbertura = setTimeout(() => {
      timerAbertura = null;
      if (!naoIncomodar() && !modal.open) abrir(true);
    }, 600);
  };

  const fechar = () => {
    marcaDispensado();
    if (typeof modal.close === "function") {
      if (modal.open) modal.close();
    } else {
      modal.removeAttribute("open");
    }
  };

  if (fecharBtn) fecharBtn.addEventListener("click", fechar);
  if (agoraNao) agoraNao.addEventListener("click", fechar);
  if (abrirBtn) abrirBtn.addEventListener("click", () => abrir(false));

  // Abre no momento de maior reciprocidade: logo após a pessoa copiar ou
  // baixar a declaração pronta (em vez de interromper 0,7 s ao carregar).
  if (copiarBtn) copiarBtn.addEventListener("click", agendarAposValor);
  if (baixarBtn) baixarBtn.addEventListener("click", agendarAposValor);
  if (saida) saida.addEventListener("copy", agendarAposValor);

  modal.addEventListener("cancel", () => marcaDispensado());
  modal.addEventListener("click", (e) => {
    if (e.target === modal) fechar();
  });

  form.addEventListener("submit", () => {
    enviando = true;
    if (enviar) enviar.disabled = true;
    if (estado) {
      estado.textContent = "Enviando…";
      estado.className = "estado-avisos modal-estado";
    }
  });

  iframe.addEventListener("load", () => {
    if (!enviando) return;
    enviando = false;
    marcaInscrito();
    if (estado) {
      estado.textContent = "E-mail registrado. Obrigado!";
      estado.className = "estado-avisos modal-estado bom";
    }
    form.reset();
    setTimeout(() => {
      fechar();
      if (enviar) enviar.disabled = false;
    }, 1500);
  });
}
