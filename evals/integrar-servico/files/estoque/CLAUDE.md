# Arara

App de estoque para uma loja pequena de roupas: peças por tamanho e cor, vendas, entradas, contagem e o que repor. Aparelho principal: **celular**, bom no computador. Modo de design: **Operar**.

- **Pilha:** React, Vite, TypeScript, Tailwind 4 e shadcn/ui (`src/components/ui`). Antes de escrever um componente à mão, suba a escada: o que o projeto já tem, depois o shadcn, depois o 21st. Feito à mão só quando nenhum degrau resolve.
- **Personalizar:**
  - textos e dados de exemplo em `src/conteudo.ts`;
  - cores, fontes e raios nos tokens de `src/index.css`;
  - logo e ilustrações em `src/marca/`.

  As telas leem desses lugares; não espalhe texto nem cor pelo código.
- **Cara de real e acabamento:** conteúdo completo e verossímil, logos reais (canais, pagamento, integrações), artes das peças e os detalhes de produto real (cabeçalho vivo com loja, salvamento, sino e perfil; textura; dock), sem texto de preenchimento na tela. Tudo o que foi inventado ou trazido de fora está no `CONTEUDO.md`; atualize-o quando acrescentar algo.
- **Referências:** `referencias/` guarda a galeria (`galeria.md`), a base Shopify e o inventário (`base.md`), as fichas (`fichas.md`, com o que cada referência vira na tela) e o `quadro.md` (tela, referência, o que vira, componentes). Ao mudar uma tela, consulte a linha e a ficha dela; para buscar referência nova, siga o guia de pesquisa da skill interface-por-referencia.
- **Dados:** toda leitura e escrita passa por `src/lib/dados.ts` (veja `dados.test.ts`). Regras do estoque em `src/lib/estoque.ts`. Dados reais de terceiros nunca entram em código, testes, prints ou build.
- **Ações:** toda ação que muda ou apaga dados pergunta antes e oferece Desfazer (`src/lib/app.tsx`); apagar vai para a lixeira; tudo fica no histórico.
- **Visual:** o `DESIGN.md` guarda as cores, a tipografia, os espaçamentos e os componentes; o `PRODUCT.md` guarda o brief.
- **Endereço:** a tela fica no hash (`#produtos`, `#produto-p01`…). Nunca escreva no hash ao abrir; só quando a pessoa navega (`src/lib/rota.ts`).
- **Publicar:** `npm run deploy` (build + Cloudflare, com o `wrangler.jsonc` deste projeto). Quem faz o login no Cloudflare é a dona da conta.

## Skills: quando usar cada uma

**Construir ou mudar uma tela**

| Passo | Ferramenta |
|---|---|
| 1. Referência antes de desenhar: telas de apps reais e componentes prontos. | Mobbin `search_screens` (iOS) e `search_flows`; 21st `find` (tipos `component` e `logo`) |
| 2. Compor com o que já está em `src/components/ui`. | `shadcn` |
| 3. Planejar uma tela nova antes do código; o resto do trabalho visual. | `impeccable` |
| 4. Em toda tela: campos com 16 px, áreas seguras, `100dvh`, toque. | `mobile-native` |
| 5. Movimento: uma animação; vários elementos; gestos e gavetas; toque e polimento. | `animate`; `choreograph`; `gestures` + `apple-design`; `emil-design-eng` |
| 6. Avisos, confirmações e estados vazios, em português. | `design:ux-copy` |

**Revisão visual**, antes de entregar qualquer mudança de tela:
1. Prints em 375×812 e 1280×800, com os estados (vazio, carregando, erro, cheio), em tema claro e escuro. `webapp-testing` ou `playwright-cli` (navegador próprio)
2. Base, cara de real e acabamento: o inventário de `referencias/base.md` e os detalhes de produto real continuam todos na tela, e não há texto de preenchimento.
3. Casos extremos: nome enorme, campo vazio, 0 itens, 500 itens. `break-ui`
4. Crítica: hierarquia, clareza e consistência com o `DESIGN.md`. `impeccable` (critique) ou `design:design-critique`
5. Toque e transições dos componentes mudados. `emil-design-eng`
6. Diretrizes nos arquivos mudados, com achados em arquivo:linha. `web-design-guidelines`; `check` do 21st
7. Uma lista por gravidade (quebra > confunde > feio > detalhe). Corrija os três primeiros e refaça os prints das telas tocadas.
8. Diga o que só um aparelho de verdade confirma: zoom, notch, gestos.

## Navegar e testar

- **Testes:** `npm test` (lógica e dados) e `npm run test:fluxos` (Playwright, celular e computador).
- **Prints e testes de ação** usam um navegador próprio, com os dados de exemplo (`playwright-cli`, `webapp-testing` ou `agent-browser`).
- **O navegador onde a pessoa usa o app** é só para olhar junto. Ação que apaga nunca se testa nele.
