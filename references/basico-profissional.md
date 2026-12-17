# Básico profissional

O que separa uma ferramenta de uso diário de um protótipo bonito. Saiu de erros reais, achados usando apps de verdade no celular. Por exemplo:
- um campo dava zoom no iPhone;
- apagar uma pessoa não pedia confirmação, não tinha Desfazer e não mostrava o que aconteceu.

As ferramentas de cada item e os planos B estão em `mapa.md`.

## Em toda entrega

- **Celular primeiro, bom no computador:**
  - campos com fonte de 16 px ou mais, para o iPhone não dar zoom;
  - alvos de toque de 44 px;
  - altura com `100dvh` e respeito às áreas seguras;
  - hover só onde existe mouse.
- **Estados de tela:** carregando, vazio (dizendo o próximo passo), erro (dizendo o que fazer) e cheio.
- **Estados de botão:** normal, hover, pressionado, desabilitado e carregando. Todo botão de ícone tem nome para leitor de tela.
- **Acessibilidade:** foco visível, rótulo em todo campo e contraste de 4,5:1 no texto.
- **Links e botões funcionam:** nenhum botão sem ação e nenhum link quebrado. Âncoras de landing levam à seção certa.
- **Gavetas, sempre no mesmo estilo:** formulários, detalhes e escolhas abrem numa gaveta, e não numa janela no meio da tela do celular. É o padrão que ficou mais suave e profissional nos testes (o app de estoque), e vale para todo produto, qualquer que seja o resto do visual.
  - **Celular:** folha colada na borda de baixo, cantos de cima arredondados (uns 24 px), alça no topo, arrastar para baixo fecha, fundo só levemente escurecido e o movimento de mola da vaul (a biblioteca do Drawer do shadcn).
  - **Computador:** a mesma gaveta abre pela lateral direita com o mesmo movimento (vaul com `direction="right"`), em vez de um Sheet ou Dialog com outra animação.
  - **Dentro:** título visível, botão Fechar, conteúdo que rola sozinho e a ação principal fixa embaixo.
  - **Proteções:** com algo preenchido e não salvo, arrastar não fecha e fechar pergunta antes; tocar no aviso com Desfazer não fecha a gaveta.
  - **Pronto no kit:** `assets/kit/src/moldura/Gaveta.tsx`. Ele monta a folha direto na vaul porque cada tema do shadcn desenha o Drawer de um jeito, e alguns fazem um cartão flutuante com fundo preto forte. Cores e fontes seguem o produto; a forma e o movimento ficam.

## Modo Operar (app, painel, ferramenta)

**Moldura (shell)**, igual em todas as telas. Siga a organização da base; quando ela não define a navegação, use a moldura do kit (`assets/kit/src/moldura/Moldura.tsx`), restilizada com os tokens do produto. Ela tem:
- **Cabeçalho:** o contexto atual (projeto, conta, filtro) e a busca.
- **Barra de ferramentas** logo abaixo do cabeçalho, com as ações da tela atual.
- **Celular:** barra de navegação embaixo (dock), só com os destinos principais, de 3 a 5.
- **Computador:** menu lateral e, onde couber, lista e detalhe lado a lado.
- **Endereço:** a tela atual fica no endereço (`#nome`). Assim o voltar do sistema, o recarregar e um link direto funcionam.

**Ações sobre os dados:**
- **Confirmação:** toda ação que muda ou apaga dados pergunta antes, dizendo o que vai acontecer ("Mover Ana Souza para Entrevista?"). O botão de confirmar repete o verbo.
- **Desfazer:** depois de cada ação, um aviso curto (toast) diz o que aconteceu e oferece **Desfazer**.
- **Lixeira:** apagar manda para a lixeira. De lá dá para restaurar ou apagar de vez, com uma segunda confirmação.
- **Histórico:** fica registrado o que mudou, quando e de qual valor para qual. Ele aparece no item e numa tela geral.
- **Status:**
  - cada item mostra a sua etapa ou estado;
  - o app mostra se salvou ("Salvo", "Salvando", "Não salvou: tentar de novo").
- **Em massa:** quando a lista é longa, permita seleção múltipla com as mesmas ações (e as mesmas confirmações).

**Encontrar e anotar:**
- **Busca e filtros** em toda lista com mais de 10 itens. O filtro ativo aparece e se desfaz num toque.
- **Anotações:** campo livre de observações em cada item, onde fizer sentido.

**Os dados são da pessoa:**
- **Backup:** exportar e importar; importar nunca apaga o que já existe (veja `dados.md`).
- **Recomeçar:** opção de apagar os dados de exemplo, com confirmação, para começar a usar de verdade.

**Atalhos no computador:** `/` abre a busca, `Esc` fecha gavetas e diálogos, e as setas andam na lista quando ela está em foco.

## Modo Convencer (landing, página de vendas)

- **Cabeçalho fixo** com a chamada principal sempre a um toque.
- **Uma ação principal** (comprar, inscrever, falar com vendas), repetida no topo, no meio e no fim. O botão leva a um link real configurável em `src/conteudo.ts`.
- **Conteúdo completo**, recursos visuais da base e o acabamento de site, como em `cara-de-real.md` e `acabamento.md`.
- **Leve:** as imagens são SVG ou arquivos otimizados do projeto, e nada pesado carrega antes do primeiro bloco.

## Modos Ler e Exibir

- **Ler:** índice, títulos com âncora, largura de linha confortável (até 75 caracteres) e busca, se houver mais de 10 páginas.
- **Exibir:** a obra aparece primeiro, em tamanho grande, e se abre em tela cheia com navegação por gesto e por teclado.
