window.PokePortal = window.PokePortal || {};

(function () {
  const cachePokemon = new Map();

  async function buscarPokemon(slug) {
    const chave = String(slug || "").trim().toLowerCase();
    if (!chave) {
      throw new Error("Slug de Pokémon inválido");
    }

    if (cachePokemon.has(chave)) {
      return cachePokemon.get(chave);
    }

    const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(chave)}`);
    if (!resposta.ok) {
      throw new Error(`Falha ao buscar "${chave}" na PokéAPI`);
    }

    const dados = await resposta.json();
    cachePokemon.set(chave, dados);
    return dados;
  }

  function obterImagemOficial(dados) {
    return (
      dados?.sprites?.other?.["official-artwork"]?.front_default ||
      dados?.sprites?.front_default ||
      ""
    );
  }

  function obterImagemShiny(dados) {
    return (
      dados?.sprites?.other?.["official-artwork"]?.front_shiny ||
      dados?.sprites?.front_shiny ||
      obterImagemOficial(dados)
    );
  }

  function obterUrlSom(dados) {
    return dados?.cries?.latest || dados?.cries?.legacy || "";
  }

  function pegarStatBase(dados, nomeStat) {
    const listaStats = Array.isArray(dados?.stats) ? dados.stats : [];
    const stat = listaStats.find((item) => item.stat?.name === nomeStat);
    return stat ? stat.base_stat : 0;
  }

  window.PokePortal.api = {
    buscarPokemon,
    obterImagemOficial,
    obterImagemShiny,
    obterUrlSom,
    pegarStatBase
  };
})();