# Pesquisa de referências

Uma referência só conta quando **vira** algo na tela. Buscar muito e aplicar pouco é o erro mais comum: dezenas de referências olhadas e uma entrega genérica, sem nada do que elas tinham de especial. Por isso a pesquisa aqui tem quatro partes:
1. buscar no lugar certo para o que está sendo construído;
2. buscar pouco e bem;
3. extrair de cada referência escolhida uma **ficha** com o que ela vira;
4. trazer o código e os assets e conferir que tudo virou tela.

**As referências da pessoa vêm primeiro.** Prints, fotos, documentos, um design system ou componentes que ela escolheu entram no quadro antes de qualquer busca, cada um com a sua ficha, e vencem quando divergem de uma referência buscada. A busca completa só as telas e as peças que elas não cobrem.

**Variedade entre produtos:** cada produto parte das suas referências. Busque a partir do assunto e do pedido, e não do último projeto feito. Duas entregas de assuntos diferentes não deveriam sair com a mesma cara.

## 1. Onde buscar, pelo que se está construindo

| Construindo | Busque primeiro | Depois, para as peças | Assets |
|---|---|---|---|
| **Site ou landing inteira** | 21st, seções de sites reais (`find` no tipo padrão), uma busca por tipo de seção: hero, logos, recursos, integrações, depoimentos, preços, perguntas, chamada final, rodapé | Mobbin `search_sections` para mais exemplos da mesma seção; 21st `find` com o tipo `component` para peças (carrossel, acordeão, faixa de logos) | O ZIP de cada seção escolhida (logos, artes, movimento) |
| **Uma seção de site** | 21st, seções daquele tipo, com o tipo de produto na busca | Mobbin `search_sections`; componentes do 21st | O ZIP da seção |
| **App no celular** | Mobbin `search_screens` com `platform: "ios"`, uma busca por tela; `search_flows` para cada fluxo (cadastro, criar item, agendar, pagar) | Escada de componentes: shadcn, depois 21st `find` com o tipo `component` | Logos do 21st (`find` com o tipo `logo`); artes de estados vazios |
| **App ou painel no computador** | Mobbin `search_screens` com `platform: "web"` | Blocos do shadcn (sidebar, dashboard); 21st `find` com os tipos `template` e `component` | Logos e ícones de integrações |
| **Componente isolado** | `npx shadcn@latest search`, depois 21st `find` com o tipo `component` | 21st `find` com `similar_to` no id de um resultado bom, para achar parecidos | — |
| **Identidade** (cores, fontes) | 21st `find` com o tipo `theme` (com `tag`, como `dark` ou `minimal`) | Os tokens da base | — |
| **Logos de terceiros** | 21st `find` com o tipo `logo` (o primeiro resultado vem com o SVG) | O ZIP de uma seção de logos; o pacote `simple-icons` | O SVG salvo em `src/marca/logos/` |
| **Artes e ilustrações** | Seções de sites do 21st que tenham arte forte (o ZIP traz o SVG) | 21st `find` com o tipo `component` ("isometric illustration", "bento grid", "3d icon") | O SVG da arte como molde |
| **Galeria, quando não há base** | Os dois catálogos do tipo de entrega acima, mais o tipo `inspiration` do 21st | — | — |

Num site, as seções de sites reais do 21st são a fonte principal: elas vêm com código e assets. Num app, as telas do Mobbin mostram como apps reais resolvem cada tela, e as peças vêm do shadcn e do 21st.

## 2. Como escrever a busca

- **Uma coisa por busca:** uma tela, uma seção ou um componente.
- **Com o tipo de produto:** "booking app calendar screen", "online course pricing section", "inventory app product detail". A tela sozinha ("calendar") traz de tudo.
- **Em inglês:** os catálogos estão em inglês. Traduza o tipo de produto e o nome da tela.
- **Sem adjetivos de estilo:** "modern", "clean", "premium" e "bonito" não ajudam. Busque a coisa simples, com `limit` alto (20 a 30), e filtre você mesmo, olhando as imagens.
- **Uma marca citada vai sozinha na busca:** "Google Calendar day view", "linear hero". Confira se o resultado é mesmo daquela marca.
- **Sem resultado bom:**
  - troque o nome da tela por um sinônimo ("schedule", "appointments", "booking");
  - alargue o tipo de produto ("salon booking app" vira "booking app");
  - busque um app conhecido do mesmo ramo pelo nome.
- **No Mobbin:**
  - `platform` é `ios` para celular e `web` para computador;
  - use `output_destination: "code"` e o mesmo `task_intent` em inglês em todas as buscas da tarefa;
  - `mode: "deep"` para buscas com nuance, `standard` para as rápidas.
- **No 21st:**
  - `type` escolhe o catálogo;
  - `tag` filtra um estilo;
  - `similar_to` acha parecidos;
  - o código de um resultado vem com outro `find`, passando o `id` dele.

## 3. Quanto buscar

- **Por tela ou seção:** de 2 a 4 buscas, até ter **1 escolhida e 1 ou 2 alternativas**. Achou, pare.
- **Na entrega inteira:** um app de 6 telas fica em torno de 15 a 25 buscas. Mais buscas não melhoram o produto; o que melhora é aplicar o que foi achado.
- **Escolha olhando as imagens**, nunca pelo título ou pela descrição do resultado.

## 4. A ficha: o que extrair de cada referência escolhida

Para cada referência escolhida, escreva uma ficha em `referencias/fichas.md`. A linha dela no `quadro.md` aponta para a ficha.

- **Origem:** o link (`mobbin_url` ou a página do 21st) e o print salvo.
- **Estrutura:** a grade, as colunas, a ordem dos blocos e o que é maior na tela.
- **Peças:** os componentes que a compõem (lista com ações, chips de filtro, gaveta, abas, carrossel).
- **Medidas e densidade:** quantos itens cabem na tela, o espaçamento e o tamanho do título em relação ao texto.
- **Acabamento:** os detalhes que a fazem parecer real (veja `acabamento.md`), como contador na aba, pilha de avatares, selo colorido, rótulo em fonte mono ou arte isométrica.
- **Comportamento:** o que abre, o que desliza, o que fica fixo, os estados.
- **Textos:** o padrão de títulos, botões e rótulos.
- **Assets:** o que trazer (logos, arte, ícones) e de qual arquivo.
- **Vira na entrega:** de 3 a 8 itens concretos e conferíveis, cada um com a tela onde aparece. É a parte que importa; o resto da ficha serve para escrevê-la bem.

Uma referência sem itens em "vira na entrega" sai do quadro.

**Exemplo** (faixa de clientes da Laravel, para a landing de um curso):
- **Estrutura:** uma faixa de altura baixa, com rótulo à esquerda e de 5 a 6 logos à direita, em células.
- **Acabamento:** bordas finas entre as células, rótulo em fonte mono e caixa alta, marcas de canto na cor de destaque.
- **Assets:** o arquivo de logos do ZIP, como molde do tamanho e do alinhamento.
- **Vira na entrega:**
  - landing, logo abaixo do hero: faixa com o rótulo "Alunos de" e 6 logos reais de empresas que contratam recrutadores;
  - células com borda fina;
  - rótulo em fonte mono e caixa alta;
  - marcas de canto na cor do curso.

## 5. Trazer o código e os assets

- **Componente do 21st:**
  - `find` com o `id` traz o código;
  - instale como o resultado indica e ligue as cores aos tokens do projeto;
  - depois passe o arquivo no `check` do 21st.
- **Seção de site do 21st:**
  - `find` com o `id` (`site/NN-section`) traz o link do ZIP, do print e da prévia;
  - baixe o ZIP e guarde a pasta `src/section/` em `referencias/fontes/<site>-<secao>/`;
  - leve para o projeto as logos (em `src/marca/logos/`) e use as artes e o CSS de movimento como molde;
  - para aproveitar a seção inteira, parta do código dela e troque o nome, a logo, os textos e a cor de destaque pelos do projeto, ligados aos tokens.
- **Tela do Mobbin:**
  - o Mobbin dá imagens, não código;
  - baixe a imagem grande (`image_url`, que expira em 30 dias) para `referencias/` e cite o `mobbin_url`;
  - se a resposta trouxer `ai_usage_notice`, mostre o texto dele à pessoa sem mudar nada.
- **Logo de terceiro:** o SVG do `find` com o tipo `logo` vai para `src/marca/logos/<marca>.svg`, com o nome da marca no `CONTEUDO.md`.

Decida e traga você mesmo: instale as logos, faça as artes e escolha as imagens que o produto pede, sem esperar a pessoa pedir cada uma.

## 6. Conferir que virou

- Construa cada tela com a ficha dela aberta. Os itens de "vira na entrega" são a lista de tarefas da tela.
- Na revisão, ponha o print da referência ao lado do print da tela e marque cada item.
- Item que não virou: construa agora, ou escreva na ficha por que não coube neste produto.
