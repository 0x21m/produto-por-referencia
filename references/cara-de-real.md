# Cara de real

A entrega tem que parecer um produto que já existe e está em uso: conteúdo completo, logos, imagens, artes e dados. A pessoa troca depois o que quiser; ela não precisa imaginar como ficaria nem pedir os assets um por um. Um conteúdo pela metade faz o produto parecer um rascunho, por melhor que esteja o resto. O que é obrigatório ter na tela está em `acabamento.md`; aqui está como fazer o conteúdo e de onde tirar os assets.

## Conteúdo

- **Tudo preenchido:** cada tela e cada seção têm conteúdo final, escrito no tom do produto.
- **Nada de preenchimento:** na tela não aparecem colchetes, "exemplo", "provisório", "seu texto aqui", "XX" nem lorem ipsum.
- **Verossímil:**
  - nomes de pessoas variados;
  - números coerentes entre si (se são 1.240 alunos, a nota tem quantas avaliações);
  - datas próximas de hoje;
  - preços na moeda e no formato do país.
- **Empresas e ferramentas reais do nicho** entram com as logos de verdade:
  - clientes típicos daquele mercado;
  - integrações e ferramentas suportadas (WhatsApp, Google Agenda, Stripe, Slack…);
  - a stack;
  - as lojas de aplicativo.
- **Pessoas dos depoimentos** são inventadas, com cargo e empresa.

## De onde vêm os assets

Suba esta escada para cada logo, arte ou imagem, como na escada de componentes:

1. **Os assets da base e das referências.** Cada seção de site do 21st (`find` com o `id` da seção, como `laravel.com/03-section`) traz um ZIP com o código e os assets: arquivos de logos em SVG, artes, ilustrações e o CSS de movimento delas. Baixe a fonte das seções escolhidas no quadro e use:
   - **logos de terceiros:** use direto;
   - **artes e ilustrações:** sirvam de molde. Crie as do produto no mesmo estilo (ângulo isométrico, traço, volume, movimento), com as cores e o conteúdo do projeto.
2. **Logos reais do 21st:** `find` com o tipo `logo` devolve o SVG da marca.
3. **Componentes com arte pronta** do 21st e do shadcn: fundos em grade ou pontos, brilhos, cartões com ilustração, faixas de logos com rolagem.
4. **Gerar ou fazer:**
   - imagens geradas por uma ferramenta de imagem, se houver uma na sessão;
   - fotos de bancos livres salvas no projeto;
   - SVG e CSS feitos à mão.

Tudo fica salvo dentro do projeto, em `src/marca/` ou `public/`. O artefato bloqueia imagens de outros sites, e um link de imagem quebra quando o site de origem muda.

## Fotos

Um produto real tem fotos onde o assunto pede: o produto à venda, o lugar, a comida, o imóvel, o time, a capa de um artigo, as pessoas atendidas. Ícones e iniciais não substituem uma foto onde a referência mostra foto.

- **De onde:**
  1. uma ferramenta de geração de imagem, se houver na sessão; descreva a foto como um fotógrafo (luz, enquadramento, lente, lugar) e no estilo da base;
  2. bancos livres com licença de uso comercial, como Unsplash e Pexels: baixe o arquivo para o projeto.
- **Rostos:**
  - em depoimentos e perfis de pessoas inventadas, use rostos gerados ou avatares ilustrados;
  - foto de banco de uma pessoa real com nome e frase inventados atribui a ela algo que ela não disse.
- **Onde fica:** em `public/fotos/`, otimizada:
  - formato WebP;
  - uns 1600 px de largura numa capa e 400 px num avatar;
  - `loading="lazy"` abaixo da primeira dobra.
- **No `CONTEUDO.md`:** a origem de cada uma (link da foto e licença, ou "gerada"), para a pessoa trocar pelas próprias fotos.

## Os recursos visuais

| Recurso | Como fazer |
|---|---|
| **Mockup do produto** (a tela do app no topo de uma landing, por exemplo) | Monte com os componentes reais do projeto e dados inventados, no idioma da entrega. Se a base usa perspectiva, sombra ou janela sobreposta, faça igual com CSS. |
| **Artes grandes** (isométricas, 3D, composições com logos) | Uma por seção ou cartão importante, no estilo da base, em SVG com movimento sutil. |
| **Faixa de logos** | De 5 a 8 logos reais do nicho, numa cor só ou nas cores originais, como na base, com um rótulo curto. |
| **Depoimentos** | Rosto gerado ou avatar ilustrado, nome, cargo, logo da empresa e uma frase específica sobre um resultado. |
| **Fotos do assunto** | Onde a referência mostra foto (produto, lugar, comida, capa), uma foto de verdade, como na seção Fotos. |
| **Números e provas** | Poucos e específicos ("4,8 de 5 em 312 avaliações"), coerentes com o resto. |
| **Logo e nome do produto** | Um nome curto e um símbolo em SVG, em `src/marca/`, com a versão para ícone de app e favicon. |

## Dados de exemplo num app (modo Operar)

- De 20 a 60 itens, com todos os estados representados: cada etapa, itens na lixeira e histórico já preenchido.
- Textos de tamanhos variados: nome curto e nome longo, campo vazio onde ele pode ficar vazio.
- Um projeto ou filtro vazio, para mostrar o estado vazio.
- Tudo em `src/conteudo.ts`, carregado só no primeiro uso (veja `dados.md`).

## `CONTEUDO.md`: o mapa para personalizar

Uma lista de tudo o que foi inventado ou trazido de fora, para a pessoa trocar quando quiser:
- **o item:** o texto, a logo, a arte ou a imagem;
- **onde aparece;**
- **o arquivo onde se troca.**

Agrupe em textos, números, depoimentos, logos de terceiros e imagens. A página continua com cara de real; a pessoa decide na hora de publicar o que fica.
