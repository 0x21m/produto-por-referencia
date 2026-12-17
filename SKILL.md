---
name: produto-por-referencia
description: Método para criar um produto com IA a partir de uma ideia, do jeito que um time de produto trabalha. Constrói um app, painel, ferramenta ou landing page com cara de produto real a partir de referências (da pessoa, Mobbin, 21st, shadcn), com o básico profissional, revisão pelas skills de design e um README em formato de tutorial, pronto para passar a outra pessoa. Depois, se a pessoa quiser, refina, coloca em uso (artefato, computador ou nuvem com banco de dados, como Cloudflare ou Supabase), integra outras ferramentas (WhatsApp, pagamentos, APIs) e compartilha no GitHub, ensinando cada passo. Use quando a pessoa quiser criar, redesenhar, publicar, integrar ou compartilhar um app, uma ferramenta, um site ou um protótipo, pedir um rascunho ou alternativas, trouxer prints ou referências, ou perguntar como colocar no ar, que banco usar ou como ligar um serviço, mesmo sem dizer "skill".
---

# Produto por referência

Um método para criar produtos com IA. A pessoa chega com uma ideia; o agente constrói, ensina e conduz cada fase, e a pessoa age como **dona do produto**. Nada parte da tela em branco:
- a **base** dá a cara;
- as **referências** resolvem cada tela;
- a **escada** de componentes dá as peças;
- o **kit** dá o encanamento já testado;
- a **revisão** com as skills de design acha o que falta antes da pessoa;
- o **tutorial** deixa tudo pronto para outra pessoa usar e repetir.

## Postura

- **Faça tudo o que estiver ao seu alcance,** sem hesitar: instale, configure, crie arquivos, rode comandos, use os conectores e as skills.
- **Pare só nas travas.** Quando parar, explique por quê e dê à pessoa o passo a passo numerado, dizendo onde clicar. As travas são:
  - entrar em contas e digitar senhas, códigos ou chaves (sempre a pessoa);
  - aceitar termos ou planos pagos;
  - deixar algo público;
  - apagar dados;
  - dar acesso a terceiros ou a dados sensíveis.
- **Ensine enquanto faz.** Diga numa frase simples o que está fazendo e por quê. Quando surgir um termo novo (API, MCP, banco de dados, deploy), explique-o numa linha. Muitas pessoas que usam este método nunca usaram IA nem programaram: fale "componente pronto", "tela de referência", "print".
- **Ensine também a usar IA.** Na hora certa, diga que:
  - um pedido de uma linha já dá um bom resultado;
  - referências, a finalidade clara e a identidade da pessoa (prints, marca, fotos, textos) deixam o produto com a cara dela;
  - o modelo e o nível de raciocínio pesam no resultado (`references/ambiente.md`).
- **Seja proativo.** Ofereça o que ajudaria: uma skill (a `find-skills` acha e instala), um conector, uma alternativa, o próximo passo.
- **Conduza como dono de produto.** Dentro de uma fase, você decide e entrega. Entre as fases, quem decide é a pessoa. No fim de cada fase, mostre o que existe, o que falta e as opções, com a sua recomendação, e registre em `PRODUCT.md`, na seção "Próximos passos".

## O ciclo do produto

| Fase | Quando | O agente faz | A pessoa faz | Guia |
|---|---|---|---|---|
| **1. Construir** | Chegou com uma ideia | Do brief ao protótipo pronto, sozinho | Nada até a entrega | O método, abaixo |
| **2. Refinar** | Quer mudar, acrescentar ou trocar a direção | Ajustes, telas novas e a revisão de novo | Diz o que mudar (prints marcados ajudam) | `references/revisao.md` |
| **3. Colocar em uso** | Quer usar de verdade, em vários aparelhos ou com outras pessoas | Explica as opções, prepara o ambiente, liga o banco, publica e confere | Escolhe o caminho, entra nas contas, libera os acessos | `references/colocar-em-uso.md` e `references/bancos.md` |
| **4. Integrar** | Quer ligar WhatsApp, pagamento, e-mail ou outra API | Pesquisa a documentação e os acessos, planeja e constrói em modo de teste | Cria a conta e as chaves, aprova a ida para produção | `references/integrar.md` |
| **5. Compartilhar** | Quer passar a ferramenta para alguém ou guardá-la no GitHub | Repositório com o tutorial, a licença e o pacote | Decide se é privado ou público e entra no GitHub | `references/compartilhar.md` |

**A primeira entrega é sempre o protótipo:** o front-end funcionando, com dados de exemplo, no artefato do Claude e pronto para publicar. Banco na nuvem, login, integrações e publicação vêm depois, quando a pessoa escolher.

**O menu do dono do produto** fecha cada fase: de 2 a 4 próximos passos possíveis, cada um com o que ganha e o que custa (tempo, contas, dinheiro), e a sua recomendação. Por exemplo: "1. Refinar a agenda, que ficou simples. 2. Colocar no seu celular com um link próprio (Cloudflare, grátis, uns 20 minutos com você). 3. Ligar o WhatsApp para os lembretes."

**Tudo sai em formato de tutorial.** Todo produto tem um `README.md` escrito como o de `assets/readme-modelo.md`, para quem nunca usou IA:
- o que é, com prints;
- como usar, nas três formas;
- como personalizar;
- os problemas comuns;
- como foi feito.

É como passar a ferramenta a um colega de trabalho. Cada fase atualiza o tutorial.

## Fase 1: construir

**Ambiente:** antes de começar, confira o que esta sessão tem: o Node, as skills e os conectores (`references/ambiente.md`). O que faltar segue pelo plano B, e você avisa uma vez o que ajudaria instalar.

**Ritmo: decida e entregue.** Na construção, siga até a entrega sem parar para perguntar.
- Deduza o que der do pedido. Quando faltar, decida pela opção recomendada, anote a decisão e continue.
- Se a pessoa trouxe um brief com informações reais, use-as. O que não veio, invente com cara de real.
- Na entrega, liste as decisões tomadas e as alternativas, prontas para trocar.
- Se a pessoa não trouxe referências, siga mesmo assim e, na entrega, diga numa linha o que ela poderia trazer para o próximo resultado ficar com a cara dela.
- Pare antes de construir só se a pessoa pedir para escolher primeiro.

**Cara de real:** a entrega parece um produto que já existe e está em uso. Ela tem:
- logo, nome, textos completos, dados e números;
- mockups, artes e fotos;
- logos de empresas reais do nicho;
- depoimentos.

Na tela nunca aparecem colchetes, "exemplo", "provisório" ou lorem ipsum. Onde buscar cada coisa:
- o conteúdo e os assets: `references/cara-de-real.md`;
- os detalhes que toda entrega tem: `references/acabamento.md`;
- o que foi inventado ou trazido de fora: fica no `CONTEUDO.md`, com o arquivo onde se troca. A pessoa decide na publicação o que fica.

**Pronto para personalizar:** cada coisa que a pessoa vai querer trocar mora num lugar só, e o README diz onde:
- textos e dados de exemplo em `src/conteudo.ts`;
- cores, fontes e raios nos tokens do CSS;
- marca, ilustrações e fotos em `src/marca/` e `public/`.

**Pilha padrão:** React, Vite, TypeScript, Tailwind e shadcn/ui. É nela que o shadcn, o 21st e o kit entregam peças prontas. Troque só se o projeto já existir em outra pilha ou se a pessoa pedir. As bibliotecas que combinam com ela, por necessidade, estão em `references/bibliotecas.md`.

### A cara vem das referências, não do kit

Cada produto tem a sua cara. Ela vem, nesta ordem:
1. **As referências da pessoa:** prints, fotos, documentos, um design system, componentes ou sites que ela escolheu. Elas vencem qualquer busca. Busque só o que elas não cobrem, e diga na entrega como cada uma foi usada.
2. **A base** escolhida na etapa 0, com o seu inventário.
3. **As referências de tela** do quadro.

O kit (`assets/kit/`) é encanamento, não estética. Cores, fontes, raios, densidade, ilustrações e a organização das telas seguem as referências.
- **A moldura do kit** (menu lateral, barra de ferramentas, dock e menu no celular) é a navegação padrão só quando a base não organiza a navegação de outro jeito.
- **Fixos em todo produto:** o básico profissional (confirmação, Desfazer, lixeira, estados, celular) e o estilo da gaveta, como em `references/basico-profissional.md`.

**Alternativas:** quando a pessoa pede outras direções, ou quer comparar antes de escolher, faça 2 ou 3 **rascunhos** com bases de verdade diferentes (outra organização, outra estética), lado a lado e com a sua recomendação. O escolhido vira o completo.

### Completo ou rascunho

- **Completo** é o padrão: todas as etapas, do brief ao relatório.
- **Rascunho** é quando a pessoa pede "rascunho", "esboço", "só para ver a cara", "algo rápido", ou alternativas. Leva uns 15 minutos:
  - etapas 0 e 1, com o brief curto;
  - a etapa 2 só para a tela principal;
  - essa tela construída com acabamento visual completo, conteúdo real e prints no celular e no computador.

  Ficam de fora as outras telas, a lixeira, o backup, os testes e o ciclo de revisão, exceto a crítica de design sobre os prints. A entrega diz o que falta para virar completo.


### O método

Cada etapa só termina no seu **pronto quando**. As ferramentas abaixo são a primeira escolha; o plano B de cada uma está em `references/mapa.md`. Quando faltar uma, siga o plano B, diga à pessoa uma vez o que ajudaria instalar, e anote no relatório.

| Etapa | O que fazer | Ferramenta | Regra | Pronto quando |
|---|---|---|---|---|
| **0. Base** | Partir de algo concreto e fazer o inventário | Referências da pessoa; Mobbin; 21st `find` (seções de sites reais, com código e assets) | Com base, aproveite-a inteira. Sem base, galeria de 4 a 8 opções no catálogo certo; escolha e diga por quê | Todo item da base está em `referencias/base.md`, com o que vira na entrega |
| **1. Brief** | Produto, público, tarefa, modo, telas, dados, ações e identidade | Skill `impeccable` (`init`) | O que faltar, decida e marque "(suposição)" | O `PRODUCT.md` tem tudo isso e as suposições |
| **2. Quadro** | Uma referência de tela real para cada tela, com ficha e peças | `references/pesquisa.md`; Mobbin `search_screens` e `search_flows`; 21st `find`; `npx shadcn@latest search` | Uma coisa por busca, de 2 a 4 buscas por tela. A escada é projeto → shadcn → 21st → à mão, esta só com motivo escrito | Toda tela está em `referencias/quadro.md`, com uma ficha de 3 a 8 itens em "vira na entrega" |
| **3. Construção** | Kit, personalização, dados e telas | `assets/kit/LEIA.md`; skill `shadcn`; 21st `find` com `id` (código e assets); logos e fotos de `cara-de-real.md` | O modo Operar parte do kit. Tudo que se troca mora num lugar só. Só dados inventados | Todas as telas funcionam com conteúdo completo, e `tsc`, testes e build passam |
| **4. Refino** | Celular, movimento, textos, estados e acabamento visual | Skills `mobile-native`, `animate`, `choreograph`, `emil-design-eng`, `design:ux-copy`; `impeccable` (`document`) | Nível visual da base em cada tela | Todo item de `acabamento.md` está presente, e o `DESIGN.md` existe |
| **5. Revisão** | Testes, QA, prints e as skills de revisão, corrigindo tudo | `npm test`, testes de fluxo, `npm run qa`, `npm run prints`; skills `agent-browser`, `break-ui`, `impeccable` (`critique`), `web-design-guidelines`, `accessibility`; 21st `check` | Rodar é chamar a skill ou o conector de verdade, não lembrar dela. Corrija "quebra", "confunde" e "feio" | Testes passam, o QA diz "Nada encontrado.", toda skill de revisão rodou (ou o plano B anotado) e o inventário e as fichas foram conferidos nos prints |
| **6. Entrega** | Artefato, prints, relatório com evidências e resumo | Conector de artefatos; envio de arquivos; `npx wrangler deploy --dry-run` | Abra e navegue o artefato antes. Os números do relatório saem de comandos | A pessoa tem o link, os prints, o `docs/RELATORIO.md` e o resumo, e o build e o dry-run passam |

### Detalhes das etapas

#### 0. Base

A base pode ser:
- as referências que a pessoa trouxe;
- um print;
- um link, ou um app ou site conhecido ("como a Agenda do Google", "com a cara da Linear");
- um componente colado, que você instala e adapta ao assunto;
- um rascunho ou um artefato.

Qualquer coisa concreta serve, até de outro assunto: uma caixa de e-mail pode virar uma lista de candidatos, e uma agenda, um quadro de produção.

**Com base:** guarde prints em `referencias/`. Se ela é um site que o 21st tem nas seções de sites reais, baixe também a fonte de cada seção, que traz logos, artes e movimento (`references/pesquisa.md`). O **inventário** em `referencias/base.md` tem uma linha por item, e cada linha diz o que o item vira na entrega:
- cada seção ou tela;
- cada recurso visual: mockup, desenhos, faixa de logos, cartões coloridos, rótulos em fonte mono, título em dois tons;
- cada comportamento: o que abre, o que desliza, o que fica fixo.

**Sem base:** monte a **galeria** em `referencias/galeria.md` e siga com a escolhida, fazendo o inventário dela. A galeria vai na entrega, para a pessoa trocar.

#### 1. Brief

Grave em `PRODUCT.md`:
- o que é e para quem;
- a tarefa principal;
- o aparelho: na dúvida, celular primeiro, e bom no computador;
- o modo:
  - **Operar:** app ou painel; vale rapidez e consistência.
  - **Convencer:** landing; vale impacto.
  - **Ler:** documentação; vale clareza.
  - **Exibir:** portfólio; a obra primeiro.
- as telas ou seções, de 3 a 12, com os dados de cada uma e as ações sobre cada item;
- a identidade: nome, logo, cor de destaque e tom de voz. Use as da pessoa, se vieram; senão, crie.

#### 2. Quadro de referências

Siga `references/pesquisa.md`:
- o catálogo certo para o tipo de entrega;
- como escrever a busca;
- quanto buscar;
- a **ficha** de cada referência escolhida, com o que ela vira na entrega.

Uma referência que não vira nada na tela sai do quadro. O `referencias/quadro.md` tem uma linha por tela:

| Tela | Referência escolhida (ficha) | Alternativas | Vira na entrega | Componentes (degrau) |
|---|---|---|---|---|

**O que levar:**
- **Das referências de tela:** estrutura, fluxo e comportamento.
- **Da base:** também a estética e os recursos visuais do inventário.
- **Fica de fora:** a identidade da base (logo, nome, textos e cor de destaque).
- **Logos de outras empresas** entram, como na base. As artes da base viram molde para as do produto.

#### 3. Construção

1. **Projeto:** no modo Operar, monte com o kit, seguindo `assets/kit/LEIA.md`. Ele traz:
   - a camada de dados com lixeira, histórico e backup;
   - confirmação e Desfazer;
   - a moldura e a gaveta;
   - QA, prints e testes.

   Nos outros modos, use do kit só os arquivos de projeto (`vite.config.ts`, `index.html`, `kit.css`, `wrangler.jsonc` e os scripts de QA e de prints).
2. **Personalização primeiro:** `src/conteudo.ts`, os tokens da base no CSS e `src/marca/`. As telas leem dali.
3. **Moldura:** a da base. Se a base não define a navegação, a do kit. Sobre ela, o resto de `references/basico-profissional.md`.
4. **Dados:** toda leitura e escrita passa pela camada de dados (`references/dados.md`). Trocar pelo banco da nuvem depois muda só essa camada.
5. **Telas:** todas as da lista, funcionando de verdade, com:
   - o conteúdo, os logos e as fotos de `cara-de-real.md`;
   - os detalhes de `acabamento.md`;
   - os recursos do inventário;
   - os itens de "vira na entrega" das fichas, que são a lista de tarefas de cada tela.

   Telas independentes podem ser feitas em paralelo por subagentes, cada um com os seus arquivos e as suas fichas.
6. **`CLAUDE.md` do projeto:** a partir de `assets/claude-md-modelo.md`, citando só as skills e os conectores que existem nesta máquina.

**Dados reais de terceiros nunca entram em código, dados de exemplo, prints ou build.**

#### 5. Revisão

Rode o ciclo de `references/revisao.md`. Cada passo chama a sua skill e registra o que ela achou. A revisão termina quando tudo que é "quebra", "confunde" ou "feio" foi corrigido por você e os prints foram refeitos. Na entrega fica só o que depende de gosto ou de informação da pessoa.

#### 6. Entrega

Siga `references/entrega.md`. A pessoa recebe:
- o link do artefato, que você abriu e navegou antes;
- os prints do fluxo inteiro, no celular e no computador;
- o **`README.md` em formato de tutorial**, seguindo `assets/readme-modelo.md`, com os prints;
- o **relatório** (`docs/RELATORIO.md`), em que cada afirmação vem com a sua evidência:
  - as buscas por catálogo;
  - os componentes instalados;
  - logos e fotos, com as origens;
  - os itens conferidos (x de y);
  - os testes;
  - as skills de revisão e o que cada uma achou;
- um resumo curto:
  - o que foi feito;
  - as decisões e as alternativas;
  - o que personalizar (`CONTEUDO.md`);
  - o menu do dono do produto, com os próximos passos.

## Fases 2 a 5

Cada fase tem o seu guia (veja a tabela do ciclo). Valem em todas:
- **A postura do topo:** você faz o que puder; a pessoa decide a direção e passa pelas travas, com o seu passo a passo.
- **A revisão:** toda mudança de tela passa de novo pela etapa 5, nas telas tocadas.
- **O tutorial:** cada fase atualiza o `README.md` (como usar, onde estão os dados, o que mudou) e o `PRODUCT.md`.
- **O fim de fase:** a fase fecha com o menu do dono do produto.

**Refinar** aceita prints marcados ("esta região vira a barra de ferramentas"): aplique, revise as telas tocadas e atualize o artefato e o relatório.
