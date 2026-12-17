<!--
Modelo do README de todo produto feito com a skill produto-por-referencia, no formato do tutorial do Prospect
(github.com/0x21m/linkedin-prospect-mapper).

Escreva para quem nunca usou IA nem programou, como quem passa a ferramenta a um colega de trabalho:
- frases curtas, na segunda pessoa ("você");
- passos numerados, com o clique exato (Windows e Mac quando diferem);
- cada termo novo explicado numa linha, num bloco "> **O que é…?**";
- prints em docs/prints/: celular com largura 250, computador com 760;
- só dados inventados nos prints, com a nota que diz isso.

Troque os <...>. Tire as seções que não se aplicam (um site sem dados não tem a 6) e acrescente as do produto.
Cada fase da skill atualiza este arquivo: a 3 preenche a seção 4 com a forma escolhida, e a 4 acrescenta as integrações.
Apague este comentário.
-->
# <Nome>: <o que faz, em poucas palavras>

<Duas ou três frases: para quem é, o que a pessoa consegue fazer e por que é diferente.>

<Onde ficam os dados, numa frase. Por exemplo: "Os dados ficam com você: no seu navegador, na sua conta do Claude ou na sua conta do Cloudflare.">

<p>
  <img src="docs/prints/<tela-principal>-celular.png" width="250" alt="<o que a imagem mostra>">
  <img src="docs/prints/<outra-tela>-celular.png" width="250" alt="<o que a imagem mostra>">
</p>

> Os nomes, empresas e números das imagens são inventados.

## Sumário

1. [O que vem neste pacote](#1-o-que-vem-neste-pacote)
2. [Do que você precisa](#2-do-que-você-precisa)
3. [Primeiros passos](#3-primeiros-passos)
4. [Escolher onde o app vai morar](#4-escolher-onde-o-app-vai-morar)
5. [Tutorial: <a tarefa principal>](#5-tutorial-a-tarefa-principal)
6. [Seus dados: backup e levar para outro lugar](#6-seus-dados-backup-e-levar-para-outro-lugar)
7. [Personalizar](#7-personalizar)
8. [Uso responsável](#8-uso-responsável)
9. [Problemas comuns](#9-problemas-comuns)
10. [Para quem quer mexer no código](#10-para-quem-quer-mexer-no-código)

## 1. O que vem neste pacote

<As peças: o app, e a skill se houver. Uma linha cada.>

> **O que é um <termo>?** <Uma frase, sem jargão.>

## 2. Do que você precisa

<Só o necessário, e para qual forma de uso cada coisa é necessária.>

## 3. Primeiros passos

<O caminho mais curto até ver o app funcionando, normalmente o artefato do Claude, em 3 a 5 passos.>

## 4. Escolher onde o app vai morar

O mesmo app funciona em três lugares. Dá para mudar depois sem perder nada (seção 6).

| | **Artefato do Claude** | **Computador** | **Nuvem** (<Cloudflare ou Supabase>) |
| --- | --- | --- | --- |
| Para quem | Quem quer começar já | Quem não quer depender de conta online | Quem quer um link próprio, no celular e no computador |
| Configuração | Nenhuma | Instalar o Node.js | Conta grátis em <serviço> |
| Onde ficam os dados | Na sua conta do Claude | No navegador daquele computador | No seu banco em <serviço>, protegido por login |
| Abrir no celular | Pelo app do Claude | Não | Sim, pelo link |
| Custo | O do seu plano do Claude | Zero | Zero no plano grátis |

**Na dúvida, comece pelo artefato.**

### 4.1 Artefato do Claude

<Passos numerados: o que pedir ao Claude e o que aparece na tela.>

### 4.2 No seu computador

1. Instale o **Node.js**, versão LTS, em [nodejs.org](https://nodejs.org). É um programa gratuito que roda aplicativos web no computador. Clique em avançar até terminar.
2. Baixe este repositório: no topo da página do GitHub, clique no botão verde **Code** › **Download ZIP** e descompacte o arquivo.
3. Abra um terminal **dentro da pasta descompactada**:
   - **Windows:** abra a pasta, clique na barra de endereço, apague o que estiver escrito, digite `cmd` e aperte Enter.
   - **Mac:** abra o app Terminal, digite `cd ` (com espaço), arraste a pasta para a janela e aperte Enter.
4. Digite `npm install` e aperte Enter. Espere terminar. Isso acontece só na primeira vez.
5. Digite `npm run dev` e aperte Enter. Quando aparecer o endereço `http://localhost:<porta>`, abra-o no navegador.

Para fechar, feche o terminal. Para abrir de novo, repita os passos 3 e 5.

> **Cuidado:** limpar os dados do navegador apaga os dados do app. Faça backup de vez em quando (seção 6).

### 4.3 Na nuvem: <serviço>

<Preenchido na fase 3: o que é o serviço numa frase, os passos da pessoa (criar a conta, ligar o conector, o pedido ao Claude) e o que o Claude faz sozinho. Inclua o endereço que ela vai ganhar, como se entra (código no e-mail, link mágico), como liberar mais alguém e o que o plano grátis cobre.>

## 5. Tutorial: <a tarefa principal>

<O uso do dia a dia, passo a passo, com 1 ou 2 prints. Ponha em negrito os nomes de botões e telas exatamente como aparecem no app.>

<p>
  <img src="docs/prints/<tela>-computador.png" width="760" alt="<o que a imagem mostra>">
</p>

**Toda mudança pede confirmação e mostra Desfazer.** O que vai para a lixeira pode ser restaurado em **<onde>**.

## 6. Seus dados: backup e levar para outro lugar

<Como fazer o backup e como importar noutra forma de uso. Importar nunca apaga nada.>

## 7. Personalizar

| Quero trocar… | Onde |
| --- | --- |
| Textos e dados de exemplo | `src/conteudo.ts` |
| Cores, fontes e cantos | `src/index.css` |
| Logo, ilustrações e fotos | `src/marca/` e `public/` |

O `CONTEUDO.md` lista tudo o que foi inventado ou trazido de fora (textos, logos, fotos) e onde se troca.

O jeito mais fácil é pedir ao Claude, com a pasta do projeto aberta: *"Troca a cor principal para verde-escuro e o nome para <nome>."*

## 8. Uso responsável

<O que o produto guarda, de quem, por quanto tempo e como apagar (LGPD). As regras dos serviços integrados. Os limites do que a IA decide.>

## 9. Problemas comuns

- **<Sintoma, como a pessoa o descreveria>.** <Causa e solução em uma ou duas frases.>
- **O app não abre ou fica em branco.** Recarregue a página. Se aparecer *"O app não abriu"*, mande um print dessa tela ao Claude.

## 10. Para quem quer mexer no código

```
src/conteudo.ts   textos e dados de exemplo
src/lib/          dados (dados.ts), ações com Desfazer (acoes.ts), estado e rotas (estado.ts)
src/moldura/      menu, cabeçalho, gaveta e peças comuns
src/telas/        as telas
scripts/          QA, prints e ícones
docs/             prints deste guia e o relatório da entrega
```

| Comando | O que faz |
| --- | --- |
| `npm install` | instala as dependências |
| `npm run dev` | abre o app para desenvolver |
| `npm test` | testes de lógica |
| `npm run qa` | procura problemas em todas as telas (com `npm run preview` aberto) |
| `npm run prints` | tira os prints de todas as telas |
| `npm run deploy` | publica no Cloudflare |

As regras do projeto, para pessoas e para o Claude, estão em [`CLAUDE.md`](CLAUDE.md).

### Como este projeto foi feito

Este projeto foi feito conversando com o Claude, com a skill produto-por-referencia, no modelo <modelo e nível de raciocínio>.

O pedido que começou tudo, exatamente como foi enviado:

> *"<o pedido da pessoa, palavra por palavra>"*

<Diga se vieram referências (prints, marca, fotos) ou se foi só o texto.>

1. **Construir:** <a base e as referências usadas>.
2. **Refinar:** <o que mudou depois da primeira entrega>.
3. **Colocar em uso:** <onde roda>.

## Licença

[MIT](LICENSE): use, adapte e compartilhe à vontade, mantendo o aviso de licença.
