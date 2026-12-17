# Mapa: qual ferramenta em cada momento

**Antes de usar:** confira o que está instalado nesta máquina: a lista de skills disponíveis e os conectores (MCP) ligados. Use a primeira escolha quando existir. De onde vem cada skill e cada conector, e como instalar, está em `ambiente.md`; as bibliotecas compatíveis, em `bibliotecas.md`.

**Quando faltar algo:** siga o plano B e diga à pessoa, uma vez, o que ajudaria instalar. A skill `find-skills` acha e instala skills; os conectores se adicionam nas configurações do Claude. Continue o trabalho sem esperar a instalação.

## Base e referências (etapas 0 a 2)

| Momento | Primeira escolha | Plano B |
|---|---|---|
| **Referências da pessoa** (prints, fotos, documentos, componentes, design system) | Leia ou abra cada uma primeiro; componente colado se instala no projeto; documento vira brief e conteúdo | — (elas vêm antes de qualquer busca) |
| **Onde e como buscar, e o que extrair** | `pesquisa.md` (catálogo por tipo de entrega, escrita da busca, quantidade, fichas) | — |
| **Telas e fluxos de apps reais** | Conector Mobbin: `search_screens` para telas, `search_flows` para fluxos (cadastro, checkout, onboarding), `search_sections` para seções de sites | Busca na web por prints do app ou do tipo de app; para sites, o `find` do 21st com o tipo `site`. |
| **Seções de sites reais** (inclusive de um site citado como base) | 21st: `find` com o tipo padrão (sites), por exemplo "linear hero"; para ver todas as seções de um site, o catálogo em 21st.dev/community/sites | Abra o site num navegador próprio e tire prints de cada seção. |
| **Inventário da base** | Os prints da base, lidos seção por seção | O que a pessoa descreveu, completado com o que o tipo de produto costuma ter. |
| **Galeria, quando não há base** | Mobbin e 21st `find`; grave em `referencias/galeria.md`. Para a pessoa ver as opções, o `show` do 21st. | Uma lista com links e uma frase por opção. |
| **Componentes prontos** | A escada: o projeto, depois o shadcn (skill `shadcn` e `npx shadcn@latest search`), depois o 21st (`find` com o tipo `component`; o código vem com `find` e o `id`) | Só o shadcn e os registries da comunidade (`npx shadcn@latest search @<registry>`). |
| **Peça que não existe pronta** | 21st: `create` (usa créditos da conta 21st) | Faça à mão a partir da referência mais próxima e anote o motivo no quadro. |
| **Brief em `PRODUCT.md`** | Skill `impeccable`, comando `init`, respondido por você com o que deduziu | Escreva o `PRODUCT.md` à mão, com os itens da etapa 1. |
| **Identidade** (nome, logo, cores, fontes) | Temas do 21st (`find` com o tipo `theme`) e skill `frontend-design` | Uma cor de destaque com bom contraste, uma fonte livre parecida com a da base e um símbolo geométrico simples em SVG. |

## Construção e refino (etapas 3 e 4)

| Momento | Primeira escolha | Plano B |
|---|---|---|
| **Encanamento do app** (dados, confirmação, Desfazer, lixeira, moldura, gaveta, QA, prints) | O kit: `assets/kit/LEIA.md` | Construa cada peça seguindo `dados.md` e `basico-profissional.md`, e teste a camada de dados. |
| **Compor com componentes** | Skill `shadcn` (composição, variantes, ícones nos botões) | A documentação do componente: `npx shadcn@latest docs <componente>`. |
| **Assets das seções de referência** (logos, artes, movimento) | 21st `find` com o `id` da seção (`site/NN-section`): o ZIP de `urls.zip` traz o código e os assets; copie só a pasta `src/section/` | Prints da seção, com as artes refeitas em SVG no mesmo estilo. |
| **Logos reais** | 21st `find` com o tipo `logo` (devolve o SVG) | O pacote `simple-icons` (SVG de milhares de marcas) ou o kit de marca no site da empresa. |
| **Mockups e artes** | 21st `find` com o tipo `component` ("logo cloud", "isometric illustration", "bento grid", "app mockup"); veja `cara-de-real.md` | SVG feito à mão em `src/marca/`, no traço e na cor da base. |
| **Fotos e imagens** | Uma ferramenta de geração de imagem, se houver na sessão (veja "Fotos" em `cara-de-real.md`) | Fotos de bancos livres (Unsplash, Pexels) baixadas para `public/fotos/`, com a origem no `CONTEUDO.md`. |
| **Telas em paralelo** | Subagentes, um por tela, cada um com os seus arquivos | Uma tela por vez, na ordem do fluxo principal. |
| **Celular de verdade** | Skill `mobile-native` | Os itens de celular de `basico-profissional.md`, mais `touch-action: manipulation` nos botões. |
| **Uma animação** | Skill `animate` | De 150 a 300 ms, saída suave (`ease-out`); só `transform` e `opacity`; respeite `prefers-reduced-motion`. |
| **Vários elementos juntos** | Skill `choreograph` | Um elemento principal se move e os outros seguem com pequeno atraso (30 a 60 ms); nunca tudo ao mesmo tempo. |
| **Gestos, gavetas e sheets** | A `Gaveta` do kit (estilo fixo, veja `basico-profissional.md`); skills `gestures` e `apple-design` para outros gestos | O Drawer do shadcn (vaul) com a forma de `basico-profissional.md`; o gesto sempre tem um botão equivalente. |
| **Toque e polimento** | Skill `emil-design-eng` | Botões com resposta ao toque (`:active` levemente menor); menus abrem a partir do botão que os abriu. |
| **Avisos com Desfazer** | Skill `ask-sonner` (ou o `toast` do shadcn em projetos Base UI) | Um aviso fixo embaixo, com o texto e o botão Desfazer, que some em 5 segundos. |
| **Textos da interface** | Skill `design:ux-copy` | Botão com verbo e objeto ("Salvar anotação"); a confirmação diz o que vai acontecer; o estado vazio diz o próximo passo. |
| **`DESIGN.md`** | Skill `impeccable`, comando `document` | Escreva à mão as cores (tokens), tipografia, espaçamentos, raios e componentes usados, com o porquê das escolhas. |

## Revisão (etapa 5)

Cada linha é um passo de `revisao.md`. Rode a primeira escolha de verdade e anote no relatório o que rodou e o que achou.

| Momento | Primeira escolha | Plano B |
|---|---|---|
| **Testes de lógica** | Vitest (`npm test`) | Um script com `assert` do Node para a camada de dados. |
| **QA automático e prints** | Scripts do kit: `npm run qa` e `npm run prints`, com o app em `npm run preview` | Os mesmos scripts adaptados (`scripts/telas.mjs`) num projeto sem o kit. |
| **Testes de fluxo** | Skill `playwright-best-practices` | Um script do Playwright para o fluxo principal. |
| **QA de uso e prints** | Skill `agent-browser` (navegador próprio, com os dados de exemplo) | Skills `webapp-testing` ou `playwright-cli`; o navegador do app só para olhar, nunca para testar ação que apaga. |
| **Casos extremos** | Skill `break-ui` | Teste à mão: nome enorme, campo vazio, 0 itens, 500 itens, texto em outra língua. |
| **Crítica de design** | Skill `impeccable`, comando `critique`; ou `design:design-critique` | Avalie hierarquia (o mais importante aparece primeiro?), clareza e consistência com o `DESIGN.md`. |
| **Diretrizes e código** | Skill `web-design-guidelines` e o `check` do 21st nos arquivos mudados | Contraste mínimo de 4,5:1, foco visível, rótulos em todos os campos e botões de ícone. |
| **Acessibilidade** | Skill `accessibility` | Navegue só pelo teclado e confira os nomes que um leitor de tela leria. |

## Entrega (etapa 6)

| Momento | Primeira escolha | Plano B |
|---|---|---|
| **Artefato** | Conector de artefatos do Claude: `guide` (tópico `pages`), depois `publish_files` com o `dist/` | `npx serve dist` no computador, com os prints mandados à pessoa. |
| **Abrir e conferir o artefato** | Navegador do app (só olhar e navegar) | Pedir à pessoa um print da tela, se não abrir. |
| **Configuração do Cloudflare** | Skill `cloudflare:wrangler` | O `wrangler.jsonc` de `entrega.md`, conferido com `npx wrangler deploy --dry-run`. |
| **Mandar prints e arquivos** | A ferramenta de envio de arquivos da sessão | O caminho completo de cada arquivo na mensagem. |
| **README em formato de tutorial** | `assets/readme-modelo.md`, com os prints de `npm run prints` | O README do Prospect (github.com/0x21m/linkedin-prospect-mapper) como exemplo. |

## Fases 3 a 5: colocar em uso, integrar e compartilhar

| Momento | Primeira escolha | Plano B |
|---|---|---|
| **Explicar onde os dados moram** | `bancos.md`, com os números conferidos na hora no conector do Cloudflare (`docs`) e do Supabase (`search_docs`) | As páginas de preço dos dois serviços, abertas no navegador. |
| **Cloudflare** (Worker, D1, Access) | Conector do Cloudflare, mais as skills `cloudflare:wrangler` e `cloudflare:workers-best-practices` | `npx wrangler`, com o login feito pela pessoa no navegador. |
| **Supabase** (banco, login, RLS) | Conector do Supabase (`apply_migration`, `execute_sql`, `get_advisors`), mais as skills oficiais (`npx skills add supabase/agent-skills`) | `npx supabase`, com o login feito pela pessoa. |
| **Testar o banco sem conta** | `assets/nuvem/testar.mjs` (PGlite e o SQLite do Node) | `npx wrangler dev` com o D1 local. |
| **Achar o acesso a um serviço** (integração) | Skill `find-skills`; os conectores do Claude; `/llms.txt` da documentação | A documentação da API e o SDK oficial. |
| **GitHub** | `gh` (a pessoa entra com `gh auth login`) | O site do GitHub, com o passo a passo para a pessoa. |
