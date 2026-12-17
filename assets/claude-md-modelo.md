<!--
Modelo do CLAUDE.md de um projeto novo (fase 1, etapa 3, da skill produto-por-referencia).
- Troque os <...> pelo que vale neste projeto.
- Nas tabelas, deixe só as skills e os conectores que existem nesta máquina. O que faltar vira a linha de plano B do references/mapa.md da skill.
- Apague este comentário.
-->
# <Nome do produto>

<Uma frase: o que é, para quem e a tarefa principal.> Aparelho principal: <celular / computador / os dois>. Modo de design: **<Operar / Convencer / Ler / Exibir>**.

- **Pilha:** React, Vite, TypeScript, Tailwind e shadcn/ui (`src/components/ui`). Antes de escrever um componente à mão, suba a escada: o que o projeto já tem, depois o shadcn, depois o 21st. Feito à mão só quando nenhum degrau resolve.
- **Personalizar:**
  - textos e dados de exemplo em `src/conteudo.ts`;
  - cores, fontes e raios nos tokens de `<arquivo CSS>`;
  - logo e ilustrações em `src/marca/`.

  As telas leem desses lugares; não espalhe texto nem cor pelo código.
- **Cara de real e acabamento:** conteúdo completo e verossímil, logos reais, artes e os detalhes de produto real (cabeçalho vivo, textura, rodapé completo), sem texto de preenchimento na tela. Tudo o que foi inventado ou trazido de fora está no `CONTEUDO.md`; atualize-o quando acrescentar algo.
- **Referências:** `referencias/` guarda a base, o inventário (`base.md`), as fichas (`fichas.md`, com o que cada referência vira na tela) e o `quadro.md` (tela, referência, o que vira, componentes). Ao mudar uma tela, consulte a linha e a ficha dela; para buscar referência nova, siga o guia de pesquisa da skill produto-por-referencia.
- **Dados:** toda leitura e escrita passa por `src/lib/dados.ts` (veja o teste ao lado dele). Dados reais de terceiros nunca entram em código, testes, prints ou build.
- **Ações:** toda ação que muda ou apaga dados pergunta antes e oferece Desfazer (`src/lib/acoes.ts`); apagar vai para a lixeira; tudo fica no histórico.
- **Gavetas:** formulários e detalhes abrem na `Gaveta` (`src/moldura/Gaveta.tsx`), que sobe de baixo no celular e vem da lateral no computador. A forma e o movimento dela são fixos; o visual segue os tokens.
- **Visual:** o `DESIGN.md` guarda as cores, a tipografia, os espaçamentos e os componentes; o `PRODUCT.md` guarda o brief.
- **Onde roda:** <artefato / computador / Cloudflare / Supabase + site>. <Uma linha: onde ficam os dados e como se entra.> Publicar: `npm run deploy`. Quem faz o login nos serviços é a dona da conta; chaves secretas ficam só no servidor (nunca no código do navegador, no Git ou no chat).
- **Tutorial:** o `README.md` é o guia de quem usa, em linguagem simples. Toda mudança que a pessoa vê (tela, forma de rodar, integração) atualiza o README e os prints.
- **Próximos passos:** a seção "Próximos passos" do `PRODUCT.md` guarda o que a dona do produto escolheu fazer depois.

## Skills: quando usar cada uma

**Construir ou mudar uma tela**

| Passo | Ferramenta |
|---|---|
| 1. Referência antes de desenhar: telas de apps reais e componentes prontos. | <Mobbin `search_screens` e `search_flows`; 21st `find`> |
| 2. Compor com o que já está em `src/components/ui`. | <`shadcn`> |
| 3. Planejar uma tela nova antes do código; o resto do trabalho visual. | <`impeccable shape`; `impeccable`> |
| 4. Em toda tela: campos com 16 px, áreas seguras, `100dvh`, toque. | <`mobile-native`> |
| 5. Movimento: uma animação; vários elementos; gestos e gavetas; toque e polimento. | <`animate`; `choreograph`; `gestures` + `apple-design`; `emil-design-eng`> |
| 6. Avisos, confirmações e estados vazios, em <língua>. | <`design:ux-copy`> |

**Revisão visual**, antes de entregar qualquer mudança de tela. Rode cada skill de verdade e anote em `docs/RELATORIO.md` o que ela achou:
1. `npm run qa` (com `npm run preview` aberto) até dizer "Nada encontrado."; depois `npm run prints`. Momentos novos (gaveta, confirmação) entram em `EXTRAS` no `scripts/prints.mjs`; telas novas, em `scripts/telas.mjs`.
2. Base, cara de real e acabamento: o inventário de `referencias/base.md` e os detalhes de produto real continuam todos na tela, e não há texto de preenchimento.
3. Casos extremos: nome enorme, campo vazio, 0 itens, 500 itens. <`break-ui`>
4. Crítica: hierarquia, clareza e consistência com o `DESIGN.md`. <`impeccable critique`>
5. Toque e transições dos componentes mudados. <`emil-design-eng`>
6. Diretrizes nos arquivos mudados, com achados em arquivo:linha. <`web-design-guidelines`; `check` do 21st>
7. Uma lista por gravidade (quebra > confunde > feio > detalhe). Corrija os três primeiros e refaça os prints das telas tocadas.
8. Diga o que só um aparelho de verdade confirma: zoom, notch, gestos.

## Navegar e testar

- **Testes:** `npm test` (lógica e dados), <comando dos testes de fluxo> e `npm run qa`.
- **Prints e testes de ação** usam um navegador próprio, com os dados de exemplo. <ferramenta>
- **O navegador onde a pessoa usa o app** é só para olhar junto. Ação que apaga nunca se testa nele.
