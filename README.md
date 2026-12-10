[README.md](https://github.com/user-attachments/files/36160142/README.md)
# PokéPortal

**Grupo Prysma · SENAI · Técnico em Desenvolvimento de Sistemas · Vinhedo, 2026**

O PokéPortal reúne 24 Pokémon em quatro catálogos de cartas interativas. O visitante pode escolher um tipo, abrir a ficha de um Pokémon, comparar sua aparência normal com a versão Shiny e ouvir seu som. A ficha também apresenta atributos, habilidades e movimentos.

O projeto aplica HTML5, CSS3 e JavaScript ao consumo da [PokéAPI](https://pokeapi.co/). O navegador consulta a API diretamente e atualiza a interface sem recarregar a página ao abrir uma ficha.

[Execução](#como-executar) · [Catálogos](#catálogos) · [Requisitos funcionais](#requisitos-funcionais) · [Requisitos não funcionais](#requisitos-não-funcionais) · [Regras de negócio](#regras-de-negócio) · [Testes](#roteiro-de-testes) · [Equipe](#equipe)

## Como executar

1. Clone o [repositório do grupo](https://github.com/m3llito/API-Pokedex) e entre na pasta do projeto.

   ```bash
   git clone https://github.com/m3llito/API-Pokedex.git
   cd API-Pokedex
   ```

2. Abra a pasta no VS Code. Com a extensão **Live Server** instalada, clique com o botão direito em `index.html` e selecione **Open with Live Server**.
3. Clique em **Explorar catálogo**, escolha **Sombrio** e abra **Ver detalhes** na carta de Umbreon. Experimente **Shiny**, **Ouvir som** e **Voltar**.

Como alternativa ao Live Server, execute `python -m http.server 8000` na raiz do projeto, com Python 3 instalado, e acesse [localhost:8000](http://localhost:8000/).

O projeto dispensa instalação de pacotes npm, servidor de aplicação próprio, banco de dados e chave de API. As consultas, imagens oficiais e gravações de áudio dependem de conexão com a internet.

## Catálogos

A [página inicial](index.html) apresenta quatro cards de navegação. Cada um abre uma página com seis cartas individuais. Um Pokémon com dois tipos pode aparecer em um catálogo que corresponda a qualquer um deles.

| Catálogo | Pokémon selecionados |
| --- | --- |
| [Sombrio](pages/sombrio.html) | Umbreon, Zoroark, Weavile, Tyranitar, Houndoom e Absol |
| [Psíquico](pages/psiquico.html) | Hypno, Espeon, Kadabra, Mew, Wobbuffet e Slowpoke |
| [Elétrico](pages/eletrico.html) | Zeraora, Luxray, Ampharos, Raikou, Zapdos e Dedenne |
| [Fada](pages/fada.html) | Dachsbun, Gardevoir, Xerneas, Sylveon, Primarina e Jigglypuff |

## Organização do código

| Arquivo ou pasta | Responsabilidade |
| --- | --- |
| [index.html](index.html) | Apresentação, acesso às categorias e informações do projeto. |
| [equipe.html](equipe.html) | Fotos, funções e perfis dos seis integrantes. |
| [pages/](pages/) | Quatro catálogos, cada um com uma grade de cartas e uma seção de detalhes. |
| [css/global.css](css/global.css) | Cores, tipografia, cabeçalho, menu e rodapé. |
| [css/style.css](css/style.css) | Página inicial, equipe e estilos compartilhados com os catálogos. |
| [css/catalogo.css](css/catalogo.css) | Bordas duplas, temas, botões, fichas e grades responsivas. |
| [script/pokeApi.js](script/pokeApi.js) | Consultas HTTP, cache e leitura de imagens, sons e atributos. |
| [script/detalhes.js](script/detalhes.js) | Atualização da ficha, alternância Shiny, áudio e retorno à grade. |
| [script/catalogo.js](script/catalogo.js) | Listas por tipo, descrições, associação das cartas e eventos de clique. |
| [img/](img/) | Logotipo, ilustração inicial, símbolos dos tipos e fotos da equipe. |

## Integração com a PokéAPI

A aplicação usa o método HTTP `GET` no endpoint `https://pokeapi.co/api/v2/pokemon/{nome-ou-id}`. Uma consulta de exemplo é [GET /pokemon/umbreon](https://pokeapi.co/api/v2/pokemon/umbreon). A interface atual consulta os nomes definidos pelo grupo.

1. Ao abrir o catálogo, `catalogo.js` identifica a categoria e relaciona cada carta à lista de Pokémon pelo atributo `data-pokemon`.
2. A função `buscarPokemon()` normaliza o identificador e consulta um `Map` em memória. Se a chave já existir, a função reutiliza o objeto armazenado.
3. Caso contrário, `fetch()` envia a requisição. O código verifica `resposta.ok`, interpreta o JSON com `resposta.json()` e salva o resultado no cache da página.
4. O catálogo preenche as imagens. Ao selecionar **Ver detalhes**, o JavaScript atualiza o DOM e alterna a visibilidade das seções de catálogo e ficha com `hidden`.
5. O botão **Shiny** troca a imagem usando o objeto já carregado. O botão **Som** usa a URL de áudio retornada pela API. Recarregar a página reinicia o cache em memória.

| Origem | Informações exibidas |
| --- | --- |
| HTML dos catálogos | Estrutura das cartas, nomes, números e etiquetas de tipos da grade. |
| JavaScript local | Seleção dos Pokémon, descrições em português e tradução dos quatro tipos principais. |
| PokéAPI | Imagens, sons, nome, número e tipos da ficha, atributos, habilidades e movimentos. |

## Escopo e critérios de avaliação

As tabelas mantêm a numeração dos 30 itens do planejamento do PokéCards TCG, apresentado no site como PokéPortal. A situação reflete a leitura do código da versão de 10/12/2026.

- **Implementado** indica que o código contém o comportamento descrito.
- **Parcial** identifica uma parte que ainda precisa de ajuste.
- **Pendente** indica uma funcionalidade ausente na versão analisada.
- **A validar** indica que a avaliação exige um teste visual ou de uso.

## Requisitos funcionais

Os requisitos funcionais descrevem as ações que o sistema deve oferecer ao visitante.

| ID | Requisito | Situação | Evidência ou pendência |
| --- | --- | --- | --- |
| RF01 | Apresentar o projeto na página inicial. | Implementado | A página reúne apresentação, categorias, tecnologias e créditos. |
| RF02 | Consultar a PokéAPI para obter informações dos Pokémon. | Implementado | A função `buscarPokemon()` faz requisições GET. |
| RF03 | Exibir os Pokémon em cartas colecionáveis. | Implementado | Cada catálogo apresenta seis cartas com ações de som e detalhes. |
| RF04 | Exibir nome, imagem, número e tipo em cada carta. | Implementado | O HTML contém os textos e o JavaScript preenche a imagem. |
| RF05 | Permitir pesquisa por nome ou número de identificação. | Pendente | A interface oferece seleção pelas cartas. Falta o campo de pesquisa. |
| RF06 | Exibir os resultados da pesquisa sem recarregar a página. | Pendente | A ficha já é dinâmica. A pesquisa ainda precisa ser implementada. |
| RF07 | Permitir a consulta da ficha individual de um Pokémon. | Implementado | O botão Ver detalhes abre a ficha e permite retornar à grade. |
| RF08 | Permitir navegação entre as seis páginas do portal. | Implementado | O menu reúne Início, os quatro tipos e Equipe. |
| RF09 | Informar quando uma pesquisa não encontrar resultados. | Pendente | Falta uma mensagem visível para consultas sem resultado. |
| RF10 | Atualizar a interface conforme os dados consultados. | Implementado | Ao trocar de Pokémon, o código atualiza imagem, identificação, tipos, atributos e listas da ficha. |

## Requisitos não funcionais

Os requisitos não funcionais definem as tecnologias, a organização e os critérios de qualidade do portal.

| ID | Requisito | Situação | Evidência ou pendência |
| --- | --- | --- | --- |
| RNF01 | Desenvolver a interface com HTML5, CSS3 e JavaScript moderno. | Implementado | O projeto usa elementos semânticos, folhas de estilo externas e recursos de ES6 e versões posteriores. |
| RNF02 | Utilizar a PokéAPI como fonte externa de dados. | Implementado | As consultas estão centralizadas em `script/pokeApi.js`. |
| RNF03 | Oferecer navegação intuitiva e organizada. | A validar | Verificar se um novo visitante consegue abrir uma ficha e retornar ao catálogo sem orientação. |
| RNF04 | Adaptar a interface a computadores, tablets e celulares. | Implementado | As regras de mídia alteram grades, menu, tipografia e espaçamentos. |
| RNF05 | Organizar o layout com Flexbox e CSS Grid. | Implementado | Flexbox alinha os componentes internos e Grid distribui as cartas. |
| RNF06 | Realizar consultas assíncronas com `fetch` e `async/await`. | Implementado | A função de consulta aguarda a resposta HTTP e a leitura do JSON. |
| RNF07 | Manter textos legíveis e elementos bem distribuídos. | A validar | Conferir contraste, foco, leitura e ausência de cortes em telas pequenas. |
| RNF08 | Separar e identificar os arquivos para facilitar a manutenção. | Parcial | Os scripts têm funções distintas. Há estilos repetidos no menu, na equipe e no catálogo. |
| RNF09 | Tratar falhas de comunicação com a API. | Parcial | O código verifica o status HTTP e captura erros. Falta exibir o aviso ao visitante. |
| RNF10 | Manter uma identidade visual consistente entre as páginas. | Implementado | A paleta global, a tipografia e o menu são compartilhados. Cada tipo possui uma cor própria. |

## Regras de negócio

As regras de negócio definem como o portal deve selecionar, identificar e apresentar os dados dos Pokémon.

| ID | Regra | Situação | Aplicação na versão atual |
| --- | --- | --- | --- |
| RN01 | Identificar cada Pokémon pelo nome e pelo número da PokéAPI. | Parcial | A ficha usa `name` e `id` da API. A grade usa valores cadastrados no HTML. |
| RN02 | Manter as informações das cartas de acordo com os dados da API. | Parcial | O cadastro manual permite divergências. A carta de Espeon inclui uma etiqueta Fada indevida. |
| RN03 | Aceitar nomes ou números válidos nas pesquisas. | Pendente | O endpoint aceita os dois identificadores. Falta a entrada do usuário. |
| RN04 | Informar ao visitante quando o Pokémon pesquisado não existir. | Pendente | Falta apresentar uma mensagem de Pokémon não encontrado. |
| RN05 | Exibir nas cartas apenas informações disponibilizadas pela API. | Parcial | Há campos locais na grade e descrições personalizadas na ficha. A equipe deve revisar a origem desses conteúdos. |
| RN06 | Representar um Pokémon por carta e impedir repetições na mesma listagem. | Implementado | Cada uma das quatro listas atuais contém seis identificadores distintos. |
| RN07 | Carregar os dados conforme a necessidade de consulta. | Implementado | A página consulta os seis Pokémon do tipo aberto e reutiliza as respostas durante a navegação na ficha. |
| RN08 | Avisar o visitante quando a consulta à API falhar. | Pendente | Os erros de rede são registrados no console. Falta o aviso na interface. |
| RN09 | Exibir apenas resultados compatíveis com o critério de pesquisa. | Pendente | A seleção por categoria está disponível. A pesquisa por nome ou número ainda não existe. |
| RN10 | Preservar a identidade do portal durante a navegação. | Implementado | O tema da categoria acompanha a passagem da grade para a ficha. |

## Funcionalidades complementares

- **Versão Shiny.** A ficha alterna as ilustrações e comunica o estado do botão por `aria-pressed`. Se a variante estiver indisponível, a função de imagem usa a versão normal.
- **Áudio.** O código procura a gravação mais recente em `cries.latest` e usa `cries.legacy` como alternativa.
- **Atributos.** Barras representam HP, ataque, defesa e velocidade. A escala atual termina em 150, o que limita a representação de valores superiores.
- **Habilidades e movimentos.** A ficha identifica habilidades ocultas e exibe os quatro primeiros movimentos retornados pela API.
- **Acessibilidade.** O CSS oferece foco visível para navegação por teclado e considera a preferência de redução de movimento.

## Roteiro de testes

Os passos abaixo servem para reproduzir e validar os comportamentos do portal. Os testes de mídia exigem conexão com a internet e áudio habilitado.

| Teste | Procedimento | Resultado esperado |
| --- | --- | --- |
| Navegação | Clique em Explorar catálogo e abra cada categoria. | A página rola até as categorias e cada link abre o catálogo correspondente. |
| Cartas | Confira os quatro catálogos. | Cada grade mostra seis Pokémon distintos, com imagem, nome, número e tipo. |
| Consulta e cache | Abra a aba Rede do navegador, filtre por `/api/v2/pokemon/` e recarregue um catálogo. Aguarde o carregamento e abra uma ficha. | As seis consultas iniciais aparecem. A ficha reutiliza os dados já armazenados sem repetir a consulta do Pokémon. |
| Ficha | Abra Umbreon, volte e selecione Absol. | A ficha troca de conteúdo e a lista de habilidades do Pokémon anterior é removida. |
| Shiny | Ative e desative a opção em uma ficha com imagem alternativa disponível. | A imagem e o estado do botão acompanham a seleção. |
| Som | Clique em Som em duas cartas diferentes, uma após a outra. | O segundo áudio interrompe o primeiro quando as gravações estão disponíveis. |
| Responsividade | Teste larguras de 1280, 750 e 390 pixels. | Os catálogos exibem três, duas e uma coluna, respectivamente. A página inicial exibe duas, duas e uma. |
| Teclado | Use Tab e Enter para acessar os links e botões. | O foco fica visível e os controles podem ser acionados. |

## Pendências do Marco 3

- [ ] Exibir um indicador de carregamento enquanto as consultas estiverem em andamento.
- [ ] Exibir mensagens de falha de rede diretamente na interface e permitir nova tentativa.
- [ ] Implementar a pesquisa por nome ou número com atualização dinâmica e aviso de resultado inexistente.
- [ ] Sincronizar os textos da grade com a API e corrigir a etiqueta de Espeon.
- [ ] Corrigir os títulos das abas Elétrico e Sombrio, que ainda indicam Tipo Fada.
- [ ] Revisar a escala dos atributos e consolidar as regras CSS duplicadas.

## Equipe

| Integrante | Responsabilidade |
| --- | --- |
| [Maria Clara Fialho Trombetta](https://github.com/mariatrombetta) | Liderança e levantamento de requisitos |
| [Vítor Turatti de Mello](https://github.com/m3llito) | Vice-liderança e criação do repositório |
| [Matheus Kafka Favotto](https://github.com/mtkafka650-ship-it) | Desenvolvimento da interface em HTML e CSS |
| [Yasmin Gabrielly Lima Nascimento](https://github.com/yasmingnascimento-cmd) | Desenvolvimento em JavaScript e integração com a API |
| [Isaac da Silva Campos](https://github.com/isaacampos929) | Levantamento de requisitos |
| [Rebecka de Almeida Machado](https://github.com/r3beckadealmeidamachado-dev) | Levantamento de requisitos |

## Referências

- [Documentação da PokéAPI](https://pokeapi.co/docs/v2)
- [Repositório do PokéPortal](https://github.com/m3llito/API-Pokedex)
- [MDN — Uso da Fetch API](https://developer.mozilla.org/pt-BR/docs/Web/API/Fetch_API/Using_Fetch)

Projeto acadêmico do Grupo Prysma, desenvolvido no curso Técnico em Desenvolvimento de Sistemas do SENAI.
