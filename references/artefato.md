# Mostrar a versão como artefato do Claude

O artefato é a forma mais rápida de a pessoa navegar no app, inclusive pelo celular, sem instalar nada. Ele roda num ambiente mais fechado que um site comum. Cada armadilha abaixo deixa a tela em branco no artefato, e todas já aconteceram na prática.

## Antes de criar

- **Leia o guia de páginas.** Chame a ferramenta `guide` do conector de artefatos com o tópico `pages` antes da primeira criação da sessão. Ele traz as regras atuais.
- **Use só caminhos relativos.** No Vite, ponha `base: "./"` no `vite.config.ts`. Com `/assets/...`, o artefato não carrega o CSS nem o JS.
- **Tire o `crossorigin`** das tags do `index.html` gerado, com um plugin de `transformIndexHtml` no Vite. Ele também impediu o carregamento.
- **Mostre o erro de carregamento na tela.** Ponha um script simples no `index.html` que, se o app não desenhar em alguns segundos ou der erro, escreva na página o que falhou ("O app não abriu: … Mande um print desta tela"). Num artefato, a pessoa não tem console: o print dessa tela é o diagnóstico.
- **Nunca escreva no endereço (hash) ao abrir a página.** O Claude também mexe no hash do artefato. Escreva no endereço só quando a pessoa navegar; ao abrir e ao receber `hashchange`, apenas leia. Use nomes simples (`#lista`, `#perfil`), sem barras.
- **Deixe de fora arquivos grandes que não serão usados**, como bancos em WebAssembly, que pesam megabytes.

## O que funciona e o que não funciona dentro do artefato

| Recurso | Comportamento no artefato |
|---|---|
| Abrir arquivo (`<input type="file">`) | Funciona. |
| Copiar para a área de transferência | Funciona, mas só dentro de um clique. |
| Baixar arquivo | Bloqueado. Ofereça "Copiar" em vez de "Baixar". |
| Compartilhar (Web Share) | Bloqueado. |
| Imagens remotas de outros sites (fotos de perfil, por exemplo) | Costumam não carregar. Use iniciais ou ícones. |
| Guardar dados entre visitas | Confira se o `localStorage` sobrevive ao recarregar. Para guardar de verdade, use o banco do artefato (veja `dados.md`) e deixe as regras dele só para a dona. |

Como criar, conferir e falar do artefato com a pessoa: `entrega.md`, seção 2.
