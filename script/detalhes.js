window.PokePortal = window.PokePortal || {};

(function () {
  const TRADUCAO_TIPOS = {
    fairy: "Fada",
    psychic: "Psíquico",
    electric: "Elétrico",
    dark: "Sombrio"
  };

  const CLASSES_TEMA_DETALHE = [
    "detalhe-eletrico",
    "detalhe-fada",
    "detalhe-sombrio",
    "detalhe-psiquico"
  ];

  let pokemonAtual = null;
  let shinyAtivo = false;
  let audioAtual = null;

  function obterApi() {
    return window.PokePortal?.api || null;
  }

  function formatarNome(nome) {
    if (!nome) return "";
    return nome.charAt(0).toUpperCase() + nome.slice(1).replace(/-/g, " ");
  }

  function formatarDecimalPtBr(valorDivididoPorDez) {
    return valorDivididoPorDez.toFixed(1).replace(".", ",");
  }

  function obterTemaDaPagina() {
    const secCatalogo = document.getElementById("sec-catalogo");
    const tipoAttr = (
      secCatalogo?.dataset.tipo ||
      document.body?.dataset.tipo ||
      ""
    ).toLowerCase();

    if (tipoAttr.includes("eletr")) {
      return { classe: "detalhe-eletrico", rotulo: "Tipo Elétrico" };
    }
    if (tipoAttr.includes("sombri") || tipoAttr.includes("dark")) {
      return { classe: "detalhe-sombrio", rotulo: "Tipo Sombrio" };
    }
    if (
      tipoAttr.includes("psíqui") ||
      tipoAttr.includes("psiqui") ||
      tipoAttr.includes("psychic")
    ) {
      return { classe: "detalhe-psiquico", rotulo: "Tipo Psíquico" };
    }
    if (tipoAttr.includes("fada") || tipoAttr.includes("fairy")) {
      return { classe: "detalhe-fada", rotulo: "Tipo Fada" };
    }

    return null;
  }

  function aplicarTemaDetalhes(dados) {
    const secDetalhes = document.getElementById("sec-detalhes");
    if (!secDetalhes) return;

    const tipos = (dados?.types || []).map((item) => item?.type?.name).filter(Boolean);
    const temaPagina = obterTemaDaPagina();

    let classeAtiva = temaPagina?.classe || "";
    if (!classeAtiva) {
      if (tipos.includes("electric")) classeAtiva = "detalhe-eletrico";
      else if (tipos.includes("dark")) classeAtiva = "detalhe-sombrio";
      else if (tipos.includes("psychic")) classeAtiva = "detalhe-psiquico";
      else if (tipos.includes("fairy")) classeAtiva = "detalhe-fada";
    }

    secDetalhes.dataset.tipoPokemon = tipos[0] || "";
    secDetalhes.classList.remove(...CLASSES_TEMA_DETALHE);
    if (classeAtiva) {
      secDetalhes.classList.add(classeAtiva);
    }

    const btnVoltar = document.getElementById("btn-voltar");
    if (btnVoltar && temaPagina?.rotulo) {
      btnVoltar.textContent = `← Voltar para ${temaPagina.rotulo}`;
    }
  }

  function renderizarTipos(dados) {
    const container = document.getElementById("detalhe-tipos");
    if (!container) return;
    container.innerHTML = "";

    (dados?.types || []).forEach(({ type }) => {
      if (!type?.name) return;
      const badge = document.createElement("span");
      badge.textContent = TRADUCAO_TIPOS[type.name] || formatarNome(type.name);
      container.appendChild(badge);
    });
  }

  function renderizarMedidas(dados) {
    const medidasEl = document.getElementById("detalhe-medidas");
    if (!medidasEl) return;

    const alturaTexto = typeof dados?.height === "number" && !Number.isNaN(dados.height)
      ? `${formatarDecimalPtBr(dados.height / 10)} m`
      : "-- m";

    const pesoTexto = typeof dados?.weight === "number" && !Number.isNaN(dados.weight)
      ? `${formatarDecimalPtBr(dados.weight / 10)} kg`
      : "-- kg";

    medidasEl.textContent = `Altura: ${alturaTexto} | Peso: ${pesoTexto}`;
  }

  function renderizarHabilidadesEMovimentos(dados) {
    const lista = document.getElementById("detalhe-lista");
    if (!lista) return;
    lista.innerHTML = "";

    (dados?.abilities || []).forEach(({ ability, is_hidden }) => {
      if (!ability?.name) return;
      const item = document.createElement("li");
      const nome = ability.name.replace(/-/g, " ");
      item.textContent = `Habilidade: ${nome}${is_hidden ? " (Oculta)" : ""}`;
      lista.appendChild(item);
    });

    (dados?.moves || []).slice(0, 4).forEach(({ move }) => {
      if (!move?.name) return;
      const item = document.createElement("li");
      item.textContent = `Movimento: ${move.name.replace(/-/g, " ")}`;
      lista.appendChild(item);
    });
  }

  function obterSrcImagem(dados, shiny) {
    const api = obterApi();
    if (shiny) {
      if (typeof api?.obterImagemShiny === "function") {
        return api.obterImagemShiny(dados);
      }
      return (
        dados?.sprites?.other?.["official-artwork"]?.front_shiny ||
        dados?.sprites?.front_shiny ||
        ""
      );
    }

    if (typeof api?.obterImagemOficial === "function") {
      return api.obterImagemOficial(dados);
    }
    return (
      dados?.sprites?.other?.["official-artwork"]?.front_default ||
      dados?.sprites?.front_default ||
      ""
    );
  }

  function obterSom(dados) {
    const api = obterApi();
    if (typeof api?.obterUrlSom === "function") {
      return api.obterUrlSom(dados);
    }
    return dados?.cries?.latest || dados?.cries?.legacy || "";
  }

  function obterStat(dados, nomeStat) {
    const api = obterApi();
    if (typeof api?.pegarStatBase === "function") {
      return api.pegarStatBase(dados, nomeStat);
    }
    const encontrado = (dados?.stats || []).find((item) => item?.stat?.name === nomeStat);
    return encontrado ? encontrado.base_stat : 0;
  }

  function atualizarImagemDetalhe() {
    if (!pokemonAtual) return;
    const img = document.getElementById("detalhe-img");
    const btnShiny = document.getElementById("btn-shiny");
    if (!img) return;

    const nomeFormatado = formatarNome(pokemonAtual.name);

    if (shinyAtivo) {
      img.src = obterSrcImagem(pokemonAtual, true);
      img.alt = `Ilustração Shiny de ${nomeFormatado}`;
      if (btnShiny) {
        btnShiny.setAttribute("aria-pressed", "true");
        btnShiny.textContent = "✨ Shiny: Ligado";
      }
    } else {
      img.src = obterSrcImagem(pokemonAtual, false);
      img.alt = `Ilustração oficial de ${nomeFormatado}`;
      if (btnShiny) {
        btnShiny.setAttribute("aria-pressed", "false");
        btnShiny.textContent = "✨ Shiny";
      }
    }
  }

  function tocarSomPokemon() {
    if (!pokemonAtual) return;
    const urlSom = obterSom(pokemonAtual);
    if (!urlSom) {
      console.warn(`Áudio não disponível para ${pokemonAtual.name}`);
      return;
    }

    if (audioAtual) {
      audioAtual.pause();
      audioAtual.currentTime = 0;
    }

    audioAtual = new Audio(urlSom);
    audioAtual.play().catch((erro) => console.error("Erro ao tocar som:", erro));
  }

  async function abrirDetalhesPokemon(slug, descricaoPersonalizada = "") {
    const api = obterApi();
    if (!api || typeof api.buscarPokemon !== "function") {
      console.error("PokePortal.api não está disponível para buscar detalhes.");
      return;
    }

    const secCatalogo = document.getElementById("sec-catalogo");
    const secDetalhes = document.getElementById("sec-detalhes");

    try {
      const dados = await api.buscarPokemon(slug);
      pokemonAtual = dados;
      shinyAtivo = false;

      aplicarTemaDetalhes(dados);
      atualizarImagemDetalhe();

      const nomeEl = document.getElementById("detalhe-nome");
      if (nomeEl) {
        nomeEl.textContent = formatarNome(dados.name);
      }

      const numeroEl = document.getElementById("detalhe-numero");
      if (numeroEl) {
        numeroEl.textContent = `Nº ${String(dados.id).padStart(4, "0")}`;
      }

      renderizarTipos(dados);
      renderizarMedidas(dados);

      const descEl = document.getElementById("detalhe-descricao");
      if (descEl) {
        descEl.textContent = descricaoPersonalizada;
      }

      const hpEl = document.getElementById("stat-hp");
      const atkEl = document.getElementById("stat-atk");
      const defEl = document.getElementById("stat-def");
      const spdEl = document.getElementById("stat-spd");

      if (hpEl) hpEl.value = obterStat(dados, "hp");
      if (atkEl) atkEl.value = obterStat(dados, "attack");
      if (defEl) defEl.value = obterStat(dados, "defense");
      if (spdEl) spdEl.value = obterStat(dados, "speed");

      renderizarHabilidadesEMovimentos(dados);

      if (secCatalogo) secCatalogo.hidden = true;
      if (secDetalhes) secDetalhes.hidden = false;
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (erro) {
      console.error("Erro ao abrir detalhes do Pokémon:", erro);
    }
  }

  function iniciarDetalhes() {
    const secCatalogo = document.getElementById("sec-catalogo");
    const secDetalhes = document.getElementById("sec-detalhes");
    const btnVoltar = document.getElementById("btn-voltar");
    const btnSom = document.getElementById("btn-som");
    const btnShiny = document.getElementById("btn-shiny");

    btnSom?.addEventListener("click", tocarSomPokemon);

    btnShiny?.addEventListener("click", () => {
      shinyAtivo = !shinyAtivo;
      atualizarImagemDetalhe();
    });

    btnVoltar?.addEventListener("click", () => {
      if (audioAtual) {
        audioAtual.pause();
        audioAtual.currentTime = 0;
      }
      shinyAtivo = false;
      if (secDetalhes) {
        secDetalhes.hidden = true;
        secDetalhes.classList.remove(...CLASSES_TEMA_DETALHE);
        delete secDetalhes.dataset.tipoPokemon;
      }
      if (secCatalogo) secCatalogo.hidden = false;
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  window.PokePortal.detalhes = {
    abrirDetalhesPokemon,
    iniciarDetalhes
  };
})();