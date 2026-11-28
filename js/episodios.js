/* ===== CONFIGURAÇÃO DO EPISÓDIO PILOTO =====
   Quando o episódio "It's Fine" for publicado no YouTube:
   1. Cole apenas o código do vídeo em YOUTUBE_ID (ex.: "dQw4w9WgXcQ").
   2. Atualize DURACAO (ex.: "12 min") e CLASSIFICACAO (ex.: "14 anos").
   3. Opcional: informe o caminho da imagem em CAPA (ex.: "img/capa-its-fine.jpg"). */
const YOUTUBE_ID = "uYi_rmfMzok";
const TITULO = "It's Fine";
const ANO = "2026";
const DURACAO = "Disponível";
const CLASSIFICACAO = "Disponível";
const CAPA = "img/Thumb.png";

const EPISODIOS = {
  ep1: {
    numero: "Episódio 1",
    titulo: TITULO,
    nucleo: "NegligêncIA",
    tagClasse: "tag-ia",
    integrantes: [
      "Lucas Rocha",
      "Paulo Tarso",
      "Marco Antonio",
      "Lucas Venuti",
      "Gabryel Batelli"
    ],
    status: DURACAO,
    sinopse:
      "Em um mundo de céu avermelhado e água suja, alto-falantes, cartazes e vídeos sintéticos repetem que está tudo bem — retratando a anestesia coletiva diante de mídias manipuladas e alertas reais.",
    pesquisa: "pesquisa.html#fabrica-ilusoes"
  },
  ep2: {
    numero: "Episódio 2",
    titulo: "EcoFake",
    nucleo: "EcoFake",
    tagClasse: "tag-eco",
    integrantes: [
      "Leon Montemor",
      "Heitor Medeiros",
      "Kebily Kauany",
      "Bentoh Ventania"
    ],
    status: "Em breve",
    sinopse:
      "Investigação sobre como o negacionismo climático, campanhas de greenwashing e boatos durante tragédias ambientais atrasam respostas de prevenção e socorro.",
    pesquisa: "pesquisa.html#fumaca-clima"
  },
  ep3: {
    numero: "Episódio 3",
    titulo: "FakeMed",
    nucleo: "FakeMed",
    tagClasse: "tag-med",
    integrantes: [
      "Beatriz Belloni",
      "Beatriz Borin",
      "Julia Borin",
      "Lívia Mendonça"
    ],
    status: "Em breve",
    sinopse:
      "Análise de como receitas sem comprovação científica, ataques coordenados a vacinas e promessas milagrosas transformam desinformação em risco direto à saúde pública.",
    pesquisa: "pesquisa.html#receitas-perigo"
  },
  ep4: {
    numero: "Episódio 4",
    titulo: "Desmache",
    nucleo: "Eixo integrado",
    tagClasse: "tag-gen",
    nucleosEnvolvidos: "Produção conjunta dos núcleos NegligêncIA, EcoFake e FakeMed.",
    integrantes: [],
    status: "Em breve",
    sinopse:
      "Eixo integrado da minissérie sobre como o machismo estrutural, a misoginia monetizada e o uso de deepfakes são mobilizados para atacar e silenciar mulheres na internet.",
    pesquisa: "pesquisa.html#odio-programado"
  }
};

const byId = (id) => document.getElementById(id);

const tituloEl = byId("titulo");
const metaEl = byId("meta");
const classifEl = byId("classif");
const heroBgEl = byId("heroBg");
const assistirBtn = byId("assistir");
const modal = byId("modal");
const modalTitulo = byId("modalTitulo");
const abrirYoutubeLink = byId("abrirYoutube");
const fecharBtn = byId("fechar");
const playerContainer = byId("video");

if (tituloEl) {
  tituloEl.textContent = TITULO;
}

if (metaEl) {
  metaEl.textContent = `${EPISODIOS.ep1.numero} • ${ANO} • ${DURACAO} • Núcleo ${EPISODIOS.ep1.nucleo}`;
}

if (classifEl) {
  classifEl.textContent = CLASSIFICACAO;
}

if (heroBgEl && CAPA.trim()) {
  heroBgEl.style.backgroundImage = `url("${CAPA.trim()}")`;
  heroBgEl.classList.add("com-capa");
}

function extrairYoutubeId(valor) {
  const bruto = valor.trim();
  if (!bruto) return "";

  const matchCurto = bruto.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{6,})/);
  if (matchCurto) return matchCurto[1];

  return bruto.replace(/[^A-Za-z0-9_-]/g, "");
}

function criarElemento(tag, classe, texto) {
  const el = document.createElement(tag);
  if (classe) el.className = classe;
  if (typeof texto === "string") el.textContent = texto;
  return el;
}

function abrirPiloto() {
  if (!modal || !playerContainer || !modalTitulo) return;

  modalTitulo.textContent = `${EPISODIOS.ep1.numero} — ${TITULO}`;
  playerContainer.replaceChildren();

  const videoId = extrairYoutubeId(YOUTUBE_ID);

  if (videoId) {
    if (abrirYoutubeLink) {
      abrirYoutubeLink.href = `https://youtu.be/${encodeURIComponent(videoId)}`;
      abrirYoutubeLink.hidden = false;
    }
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;
    iframe.title = `${TITULO} — ${EPISODIOS.ep1.nucleo}`;
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    iframe.loading = "eager";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    playerContainer.appendChild(iframe);
  } else {
    if (abrirYoutubeLink) abrirYoutubeLink.hidden = true;
    const preview = criarElemento("div", "modal-preview");
    const badges = criarElemento("div", "cartao-badges");
    badges.appendChild(criarElemento("span", "tag em-edicao", "Em edição"));
    badges.appendChild(criarElemento("span", "tag tag-ia", `Núcleo ${EPISODIOS.ep1.nucleo}`));

    const heading = criarElemento("h3", "", `“${TITULO}” está em fase final de edição`);
    const aviso = criarElemento(
      "p",
      "",
      "O episódio piloto produzido pelo núcleo NegligêncIA está em pós-produção e será publicado nesta página em breve."
    );

    const acoes = criarElemento("div", "acoes");
    const linkPesquisa = criarElemento("a", "btn", "Ler a Pesquisa Completa");
    linkPesquisa.href = "pesquisa.html";
    acoes.appendChild(linkPesquisa);

    preview.append(badges, heading, aviso, acoes);
    playerContainer.appendChild(preview);
  }

  modal.showModal();
}

function abrirPreviewEpisodio(chave) {
  const ep = EPISODIOS[chave];
  if (!ep || !modal || !playerContainer || !modalTitulo) return;

  modalTitulo.textContent = `${ep.numero} — ${ep.titulo}`;
  if (abrirYoutubeLink) abrirYoutubeLink.hidden = true;
  playerContainer.replaceChildren();

  const preview = criarElemento("div", "modal-preview");

  const badges = criarElemento("div", "cartao-badges");
  badges.appendChild(criarElemento("span", "tag em-breve", ep.status));
  badges.appendChild(criarElemento("span", `tag ${ep.tagClasse}`, ep.nucleo));

  const heading = criarElemento("h3", "", `${ep.titulo} (${ep.numero})`);
  const sinopse = criarElemento("p", "", ep.sinopse);

  const equipe = criarElemento("p", "equipe");
  if (ep.nucleosEnvolvidos) {
    const rotulo = criarElemento("strong", "", "Realização: ");
    equipe.append(rotulo, document.createTextNode(ep.nucleosEnvolvidos));
  } else {
    const rotuloEquipe = criarElemento("strong", "", "Integrantes: ");
    equipe.append(rotuloEquipe, document.createTextNode(`${ep.integrantes.join(", ")}.`));
  }

  const acoes = criarElemento("div", "acoes");
  const linkCapitulo = criarElemento("a", "btn", "Ler capítulo na Pesquisa");
  linkCapitulo.href = ep.pesquisa;
  acoes.appendChild(linkCapitulo);

  preview.append(badges, heading, sinopse, equipe, acoes);
  playerContainer.appendChild(preview);

  modal.showModal();
}

if (assistirBtn) {
  assistirBtn.addEventListener("click", abrirPiloto);
}

document.querySelectorAll(".cartao[data-ep]").forEach((card) => {
  card.addEventListener("click", () => {
    const epKey = card.getAttribute("data-ep");
    if (epKey === "ep1") {
      abrirPiloto();
    } else if (epKey) {
      abrirPreviewEpisodio(epKey);
    }
  });
});

if (fecharBtn && modal) {
  fecharBtn.addEventListener("click", () => modal.close());
}

if (modal && playerContainer) {
  modal.addEventListener("click", (event) => {
    if (event.target !== modal) return;
    const rect = modal.getBoundingClientRect();
    const clicouFora =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;
    if (clicouFora) {
      modal.close();
    }
  });

  modal.addEventListener("close", () => {
    playerContainer.replaceChildren();
  });
}