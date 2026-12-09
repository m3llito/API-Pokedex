(function () {
  if (!window.PokePortal || !window.PokePortal.api || !window.PokePortal.detalhes) {
    console.error("PokePortal.api ou PokePortal.detalhes não carregados antes do catalogo.js.");
    return;
  }

  const { buscarPokemon, obterImagemOficial, obterUrlSom } = window.PokePortal.api;
  const { abrirDetalhesPokemon, iniciarDetalhes } = window.PokePortal.detalhes;

  const POKEMONS_FADA = [
    {
      slug: "dachsbun",
      descricao: "Dachsbun é um Pokémon inspirado em cães da raça dachshund com a aparência de um pão dourado e recém-assado. Introduzido na região de Paldea como a evolução de Fidough, ele possui uma pele cuja superfície endurece quando exposta a calor intenso, exalando um aroma delicioso e reconfortante que estimula o crescimento do trigo, o que o torna um companheiro muito valorizado por agricultores. Em batalha, destaca-se pela sua excelente resistência física e pela habilidade única Well-Baked Body, que absorve completamente ataques de fogo para aumentar ainda mais sua defesa."
    },
    {
      slug: "gardevoir",
      descricao: "Gardevoir é um Pokémon elegante de aparência humanóide que lembra uma dançarina usando um longo vestido branco esvoaçante. Introduzido na região de Hoenn como uma das evoluções finais de Ralts e Kirlia, ele é famoso por sua lealdade absoluta e pela capacidade de prever o futuro. Quando sente que seu Treinador está em perigo, Gardevoir libera sua energia psicocinética em potência máxima, chegando a distorcer as dimensões e criar pequenos buracos negros para protegê-lo, mesmo que isso coloque sua própria vida em risco. Em combate, destaca-se pelo imenso poder ofensivo especial e por habilidades versáteis como Trace (que copia a habilidade do oponente) e Synchronize"
    },
    {
      slug: "xerneas",
      descricao: "Xerneas é um Pokémon Lendário majestoso que lembra um grande cervo com chifres imponentes que brilham em sete cores diferentes. Originário da região de Kalos, ele é conhecido como o Pokémon da Vida, possuindo o poder divino de compartilhar a vida eterna através dos seus chifres iluminados. Dizem as lendas que, quando sua existência de mil anos chega ao fim, Xerneas libera toda a sua energia vital nos seres vivos ao seu redor e se transforma em uma árvore gigante, permanecendo adormecido nessa forma por outro milênio antes de despertar novamente. Em combate, destaca-se pela habilidade Fairy Aura e pelo movimento exclusivo Geomancy, que eleva drasticamente seus atributos em um único turno."
    },
    {
      slug: "sylveon",
      descricao: "Sylveon é um Pokémon gracioso de pelagem branca e detalhes em rosa e azul, famoso pelos grandes laços adornados com longas antenas que lembram fitas esvoaçantes. Introduzido na região de Kalos como uma das evoluções de Eevee, ele é conhecido como o Pokémon Entrelaçador por enrolar suas fitas no braço de seu Treinador para sentir suas emoções e caminhar ao seu lado. Em combate, utiliza essas mesmas fitas para emitir uma aura tranquilizante que elimina a hostilidade dos oponentes, fazendo-os baixar a guarda antes de atacar. Apesar da aparência delicada, Sylveon é extremamente destemido e enfrenta adversários muito maiores que ele sem hesitar, destacando-se pela alta defesa especial e pela habilidade oculta Pixilate, que potencializa movimentos sonoros como Hyper Voice."
    },
    {
      slug: "primarina",
      descricao: "Primarina é um Pokémon gracioso que lembra uma mistura de leão-marinho e sereia, com longos cabelos azuis presos por pérolas e uma cauda elegante. Introduzida na região de Alola como a evolução final de Popplio e Brionne, ela é conhecida como a Pokémon Solista por controlar balões de água por meio da sua voz melodiosa. Em combate, transforma suas apresentações musicais em ataques devastadores: enquanto alguns balões explodem ao tocar o oponente, outros servem de apoio estratégico, tudo coordenado como uma verdadeira ópera. Seu movimento exclusivo, Sparkling Aria, libera uma enxurrada de bolhas que causa dano e ainda cura queimaduras dos alvos atingidos, e sua habilidade oculta Liquid Voice converte qualquer golpe baseado em som em ataques aquáticos."
    },
    {
      slug: "jigglypuff",
      descricao: "Jigglypuff é um Pokémon pequeno, redondo e rosado, famoso por seus enormes olhos azuis expressivos e pelo topete enrolado no topo da cabeça. Originário da região de Kanto como a evolução de Igglybuff, ele é conhecido como o Pokémon Balão graças ao seu corpo elástico que pode inflar bastante ao puxar o ar. Sua característica mais marcante é a capacidade de ajustar livremente o comprimento de onda de sua voz para cantar uma canção de ninar hipnótica, fazendo com que qualquer oponente ou ouvinte caia em um sono profundo. Em batalha, destaca-se pela alta quantidade de pontos de vida e por movimentos sonoros, além de evoluir para Wigglytuff quando exposto a uma Pedra da Lua (Moon Stone)."
    }
  ];

  const POKEMONS_ELETRICO = [
    {
      slug: "zeraora",
      descricao: "Zeraora é um Pokémon Mítico ágil e veloz que gera uma poderosa carga elétrica nas almofadas de suas patas e mãos. Introduzido na região de Alola, ele acumula eletricidade intensa em seu corpo para desferir golpes rápidos e precisos, como seu movimento exclusivo Plasma Fists, mantendo-se sempre alerta durante o combate."
    },
    {
      slug: "luxray",
      descricao: "Luxray é um Pokémon de aparência felina e imponente, evolução final de Shinx e Luxio na região de Sinnoh. Seus olhos possuem visão de raio-x que atravessa paredes e obstáculos sólidos, permitindo enxergar o que está escondido ou detectar intenções e perigos à distância."
    },
    {
      slug: "ampharos",
      descricao: "Ampharos é um Pokémon de Johto evoluído de Flaaffy, conhecido pela esfera brilhante na ponta da cauda e pelo anel luminoso na cabeça. A luz intensa de sua cauda serve como farol para orientar embarcações e viajantes em locais escuros ou distantes."
    },
    {
      slug: "raikou",
      descricao: "Raikou é um dos Pokémon Lendários das feras de Johto, associado ao trovão e aos raios. Carrega nuvens de tempestade nas costas e dispara descargas elétricas de grande potência enquanto avança em alta velocidade."
    },
    {
      slug: "zapdos",
      descricao: "Zapdos é um Pokémon Lendário pássaro de Kanto ligado às tempestades elétricas. Dizem que surge quando o céu escurece e que o estalar de suas penas acompanha trovões fortes."
    },
    {
      slug: "dedenne",
      descricao: "Dedenne é um pequeno Pokémon roedor introduzido em Kalos, conhecido por suas bochechas elétricas e pela cauda que funciona como antena para se comunicar com outros Dedenne e captar ondas elétricas."
    }
  ];

  const POKEMONS_SOMBRIO = [
    {
      slug: "umbreon",
      descricao: "Umbreon é um Pokémon noturno e elegante, evolução de Eevee sob a luz da lua em Johto. Quando exposto ao luar ou empolgado em batalha, os anéis amarelos em seu corpo passam a brilhar intensamente, intimidando adversários na escuridão."
    },
    {
      slug: "weavile",
      descricao: "Weavile é um Pokémon ágil e astuto introduzido em Sinnoh como evolução de Sneasel. Costuma caçar em grupos coordenados, usando suas garras afiadas para deixar marcas em árvores e comunicar estratégias aos companheiros."
    },
    {
      slug: "houndoom",
      descricao: "Houndoom é um Pokémon imponente de Johto conhecido pelo uivo arrepiante que ecoa à noite e pelas chamas tóxicas que libera. Em matilhas, o Houndoom com chifres mais afiados e voltados para trás assume a liderança."
    },
    {
      slug: "absol",
      descricao: "Absol é um Pokémon solitário de Hoenn com um chifre em forma de foice capaz de pressentir desastres naturais. Apesar de às vezes ser mal interpretado por aparecer antes de catástrofes, ele busca alertar as pessoas sobre o perigo."
    },
    {
      slug: "zoroark",
      descricao: "Zoroark é um Pokémon astuto de Unova mestre em criar ilusões realistas. Ele consegue alterar a paisagem ao redor ou assumir aparências para proteger sua matilha e confundir quem se aproxima."
    },
    {
      slug: "tyranitar",
      descricao: "Tyranitar é um Pokémon colossal e destemido de Johto com uma couraça praticamente impenetrável. Sua força física é tamanha que pode alterar o relevo ao redor durante disputas e combates intensos."
    }
  ];

  const POKEMONS_PSIQUICO = [
    {
      slug: "hypno",
      descricao: "Hypno é um Pokémon de Kanto que carrega um pêndulo hipnótico na mão. O balançar constante do objeto e seu olhar fixo induzem um estado de sonolência profunda em quem observa por muito tempo."
    },
    {
      slug: "espeon",
      descricao: "Espeon é uma evolução de Eevee originária de Johto, conhecida pela pelagem aveludada e pela gema na testa. Ele usa sua sensibilidade psíquica para prever os próximos movimentos do oponente e sentir correntes de ar."
    },
    {
      slug: "kadabra",
      descricao: "Kadabra é a evolução de Abra em Kanto que amplifica seus poderes psíquicos ao segurar uma colher de prata. Emite ondas alfa fortes que podem causar tontura ou dores de cabeça em quem está por perto."
    },
    {
      slug: "mew",
      descricao: "Mew é um Pokémon Mítico de Kanto envolto em mistério, famoso por carregar o código genético de todos os Pokémon. Brincalhão e invisível quando deseja, consegue aprender uma enorme variedade de movimentos."
    },
    {
      slug: "wobbuffet",
      descricao: "Wobbuffet é um Pokémon de Johto com corpo azul arredondado e uma cauda escura que ele faz questão de manter escondida. Em batalha, prefere resistir a golpes e contra-atacar em vez de iniciar o ataque."
    },
    {
      slug: "slowpoke",
      descricao: "Slowpoke é um Pokémon calmo e descontraído de Kanto, conhecido pelo olhar tranquilo e pela demora em notar que está sendo mordido ou atacado. Sua cauda é docinha e costuma atrair outros Pokémon."
    }
  ];

  const LISTAS_POR_TIPO = {
    fada: POKEMONS_FADA,
    eletrico: POKEMONS_ELETRICO,
    sombrio: POKEMONS_SOMBRIO,
    psiquico: POKEMONS_PSIQUICO
  };

  function obterTipoDaPagina() {
    const secCatalogo = document.getElementById("sec-catalogo");
    const atributoTipo = (
      secCatalogo?.dataset.tipo ||
      document.body?.dataset.tipo ||
      ""
    ).toLowerCase();

    if (atributoTipo.includes("eletr")) return "eletrico";
    if (atributoTipo.includes("sombri") || atributoTipo.includes("dark")) return "sombrio";
    if (atributoTipo.includes("psíqui") || atributoTipo.includes("psiqui") || atributoTipo.includes("psychic")) return "psiquico";
    if (atributoTipo.includes("fada") || atributoTipo.includes("fairy")) return "fada";

    const titulo = (document.getElementById("titulo-pokedex")?.textContent || "").toLowerCase();
    if (titulo.includes("elétric") || titulo.includes("eletric")) return "eletrico";
    if (titulo.includes("sombri") || titulo.includes("dark")) return "sombrio";
    if (titulo.includes("psíqui") || titulo.includes("psiqui") || titulo.includes("psychic")) return "psiquico";
    if (titulo.includes("fada") || titulo.includes("fairy")) return "fada";

    const caminho = decodeURIComponent(window.location.pathname || "").toLowerCase();
    if (caminho.includes("eletrico") || caminho.includes("elétrico")) return "eletrico";
    if (caminho.includes("sombrio") || caminho.includes("dark")) return "sombrio";
    if (caminho.includes("psiquico") || caminho.includes("psíquico")) return "psiquico";
    if (caminho.includes("fada") || caminho.includes("fairy")) return "fada";

    const textosCards = Array.from(document.querySelectorAll("#grade-cards article"))
      .map((art) => `${art.dataset.pokemon || ""} ${art.querySelector("h2")?.textContent || ""}`.toLowerCase())
      .join(" ");

    for (const [tipo, lista] of Object.entries(LISTAS_POR_TIPO)) {
      if (lista.some((p) => textosCards.includes(p.slug))) {
        return tipo;
      }
    }

    return "fada";
  }

  let tipoAtual = "fada";
  let listaPokemons = POKEMONS_FADA;
  let audioCardAtual = null;

  function sincronizarCardsNoDom() {
    tipoAtual = obterTipoDaPagina();
    listaPokemons = LISTAS_POR_TIPO[tipoAtual] || POKEMONS_FADA;

    const secCatalogo = document.getElementById("sec-catalogo");
    if (secCatalogo) {
      secCatalogo.dataset.tipo = tipoAtual;
    }

    listaPokemons.forEach((pokemon) => {
      const card =
        document.querySelector(`#grade-cards article[data-pokemon="${pokemon.slug}"]`) ||
        Array.from(document.querySelectorAll("#grade-cards article")).find(
          (art) => art.querySelector("h2")?.textContent.trim().toLowerCase() === pokemon.slug
        );

      if (!card) return;

      card.dataset.pokemon = pokemon.slug;
      card.classList.toggle("card-eletrico", tipoAtual === "eletrico");
      card.classList.toggle("card-fada", tipoAtual === "fada");
      card.classList.toggle("card-sombrio", tipoAtual === "sombrio");
      card.classList.toggle("card-psiquico", tipoAtual === "psiquico");

      card.querySelectorAll(".btn-som-card, .btn-detalhes").forEach((btn) => {
        if (!btn.dataset.pokemon) {
          btn.dataset.pokemon = pokemon.slug;
        }
      });
    });
  }

  async function carregarImagensCards() {
    for (const pokemon of listaPokemons) {
      const card =
        document.querySelector(`#grade-cards article[data-pokemon="${pokemon.slug}"]`) ||
        Array.from(document.querySelectorAll("#grade-cards article")).find(
          (art) => art.querySelector("h2")?.textContent.trim().toLowerCase() === pokemon.slug
        );

      const img = card?.querySelector("img");
      if (!img) {
        console.warn(`Card ou <img> não encontrado para: ${pokemon.slug}`);
        continue;
      }

      try {
        const dados = await buscarPokemon(pokemon.slug);
        const url = obterImagemOficial(dados);

        if (!url) {
          console.warn(`Sem imagem oficial na API para: ${pokemon.slug}`);
          continue;
        }

        img.loading = "eager";
        img.src = url;
        img.alt = `Ilustração oficial de ${pokemon.slug}`;
      } catch (erro) {
        console.error(`Erro ao carregar imagem de ${pokemon.slug}:`, erro);
      }
    }
  }

  function registrarBotoesSomCard() {
    document.querySelectorAll(".btn-som-card").forEach((botao) => {
      botao.addEventListener("click", async () => {
        const card = botao.closest("article");
        const slug = (
          botao.dataset.pokemon ||
          card?.dataset.pokemon ||
          card?.querySelector("h2")?.textContent ||
          ""
        )
          .trim()
          .toLowerCase();
        if (!slug) return;

        try {
          const dados = await buscarPokemon(slug);
          const urlSom = obterUrlSom(dados);
          if (!urlSom) {
            console.warn(`Áudio não disponível para ${slug}`);
            return;
          }

          if (audioCardAtual) {
            audioCardAtual.pause();
            audioCardAtual.currentTime = 0;
          }

          audioCardAtual = new Audio(urlSom);
          audioCardAtual.play().catch((erro) => console.error("Erro ao tocar som:", erro));
        } catch (erro) {
          console.error(erro);
        }
      });
    });
  }

  function registrarBotoesDetalhes() {
    document.querySelectorAll(".btn-detalhes").forEach((botao) => {
      botao.addEventListener("click", () => {
        const card = botao.closest("article");
        const slug = (
          botao.dataset.pokemon ||
          card?.dataset.pokemon ||
          card?.querySelector("h2")?.textContent ||
          ""
        )
          .trim()
          .toLowerCase();

        const item = listaPokemons.find((p) => p.slug === slug);
        if (slug) {
          abrirDetalhesPokemon(slug, item?.descricao || "");
        }
      });
    });
  }

  function inicializarCatalogo() {
    sincronizarCardsNoDom();
    iniciarDetalhes();
    registrarBotoesSomCard();
    registrarBotoesDetalhes();
    carregarImagensCards();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inicializarCatalogo);
  } else {
    inicializarCatalogo();
  }
})();