# Produto por referência: crie produtos com IA, do jeito de um time de produto

Você conta a ideia ("um app para controlar o estoque da minha loja"). O Claude pesquisa como apps de verdade resolvem o mesmo problema e constrói um protótipo com cara de produto real. Depois ele revisa tudo e entrega pronto para usar, com um tutorial.

Quando você quiser, o Claude também ajuda nos passos seguintes, explicando cada um:
- colocar o app no ar;
- ligar um banco de dados;
- integrar WhatsApp ou pagamento;
- compartilhar com outras pessoas.

É um método de trabalho com IA, escrito como uma skill. Você age como **dona ou dono do produto**: decide o que vem depois. O Claude faz o trabalho e ensina o caminho.

<p>
  <img src="docs/prints/clinica-agenda-celular.png" width="250" alt="Agenda de uma clínica de estética no celular">
  <img src="docs/prints/estoque-gaveta-celular.png" width="250" alt="Registro de venda numa gaveta, num app de estoque de loja de roupas">
</p>
<p>
  <img src="docs/prints/landing-topo-computador.png" width="760" alt="Topo da página de vendas de um curso">
</p>

> Os nomes, empresas e números das imagens são inventados.

### Esses exemplos saíram de pedidos de uma ou duas frases

Nenhum deles teve print, imagem, arquivo ou briefing anexado. Foi só o texto abaixo, escrito como qualquer pessoa escreveria, e o Claude fez o resto sozinho:

| Exemplo | O pedido, exatamente como foi enviado | Tempo |
| --- | --- | --- |
| **App da clínica** | *"Quero montar a interface de um app para a minha clínica de estética: agenda das profissionais, cadastro de clientes e pacotes de sessões. Eu uso muito a Agenda do Google e queria algo nessa linha, só que bonito no celular. Por enquanto só a interface, com dados de exemplo. Pode adiantar o que der sem mim; eu escolho as opções depois."* | ~57 min |
| **App de estoque** | *"Quero criar um app simples para controlar o estoque da minha loja de roupas, para usar no celular. Não faço ideia de como ele deve parecer."* | ~43 min |
| **Página de vendas** | *"Preciso de uma landing page para vender meu curso "IA para recrutadores". Gosto muito do site da Linear (linear.app) e queria algo com essa cara, mas para o meu curso."* | ~34 min |

Os pedidos da clínica e da página de vendas só citam pelo nome um app ou um site conhecido. A partir disso, o Claude:
- buscou sozinho as referências;
- escolheu a base e montou as telas;
- inventou os dados, com cara de real;
- testou e revisou tudo.

Os exemplos foram feitos com o **Claude Opus 5.5**, com esforço de raciocínio extra alto. O modelo e o nível de raciocínio pesam no resultado: num modelo mais leve, o método funciona, mas a entrega tende a vir com menos detalhe (seção 2.1).

**Agora imagine com as suas referências.** Se um pedido de uma linha já chega aqui, um pedido que diga a finalidade exata, traga prints de apps de que você gosta, o seu logo, fotos e os seus textos chega muito mais longe: o produto sai com a sua cara. Não precisa exagerar nos detalhes. Diga o que importa e deixe a IA trabalhar (seção 9).

## Sumário

1. [O que vem neste pacote](#1-o-que-vem-neste-pacote)
2. [Preparar o ambiente](#2-preparar-o-ambiente)
3. [Instalar a skill no Claude](#3-instalar-a-skill-no-claude)
4. [Tutorial: seu primeiro produto](#4-tutorial-seu-primeiro-produto)
5. [O ciclo do produto: o que vem depois](#5-o-ciclo-do-produto-o-que-vem-depois)
6. [Colocar em uso: onde o app mora e onde ficam os dados](#6-colocar-em-uso-onde-o-app-mora-e-onde-ficam-os-dados)
7. [Integrar outras ferramentas](#7-integrar-outras-ferramentas)
8. [Compartilhar](#8-compartilhar)
9. [Como pedir bem](#9-como-pedir-bem)
10. [O que a IA faz sozinha e o que fica com você](#10-o-que-a-ia-faz-sozinha-e-o-que-fica-com-você)
11. [Problemas comuns](#11-problemas-comuns)
12. [Para quem quer mexer na skill](#12-para-quem-quer-mexer-na-skill)
13. [Palavras que você vai ouvir](#13-palavras-que-você-vai-ouvir)

## 1. O que vem neste pacote

- **A skill** (`produto-por-referencia`): as instruções que o Claude segue para construir, revisar, publicar, integrar e compartilhar um produto, sempre do mesmo jeito.
- **Um kit inicial** (`assets/kit/`): a parte de qualquer app que não muda de um produto para outro, já testada:
  - guardar os dados, com lixeira, histórico e backup;
  - pedir confirmação e mostrar Desfazer;
  - o menu e a gaveta do celular;
  - os scripts que conferem as telas e tiram os prints.
- **Os guias de cada fase** (`references/`), inclusive a comparação entre os bancos de dados.

> **O que é uma skill?** É como um manual de procedimentos que você entrega ao Claude. Quando você pede algo que o manual cobre, ele segue os passos de lá em vez de improvisar.

## 2. Preparar o ambiente

Você só precisa do item 2.1 e do Node.js para começar. O resto melhora o resultado ou só entra quando você for colocar o app no ar ou compartilhar. Se faltar algo, o Claude avisa e explica como instalar. O guia completo, com a fonte de cada ferramenta, está em [`references/ambiente.md`](references/ambiente.md).

### 2.1 O Claude e o modelo

- **O app Claude para computador** (Windows ou Mac), na aba **Code**, ou o **Claude Code**. É onde o Claude consegue criar a pasta do projeto, instalar e rodar o app.
- **O modelo faz diferença.** Para construir e revisar, escolha o modelo mais forte disponível, com o raciocínio mais alto (os exemplos usaram o Claude Opus 5.5 com esforço extra alto). Num modelo mais leve, peça um rascunho primeiro e refine em mais rodadas. Ajustes pequenos andam bem com qualquer modelo.

### 2.2 Programas no computador

| Programa | Para quê | Onde baixar |
| --- | --- | --- |
| **Node.js** (versão LTS) | Rodar o app no computador | [nodejs.org](https://nodejs.org) |
| **Git** | Guardar as versões do projeto | [git-scm.com](https://git-scm.com) |
| **GitHub CLI** | Criar o repositório no GitHub, só para compartilhar (seção 8) | [cli.github.com](https://cli.github.com) |

Nos três, é só clicar em avançar até terminar. Depois de instalar, feche e abra de novo o terminal ou o Claude.

### 2.3 Conectores (recomendados)

> **O que é um conector?** É uma ponte entre o Claude e outro serviço (também chamada de MCP). Com ela, o Claude busca e age no serviço sem você copiar e colar nada. Os conectores se adicionam nas **Configurações** do Claude, em **Conectores**, e você autoriza com a sua conta.

| Conector | Para quê | Sem o conector |
| --- | --- | --- |
| **Mobbin** | Telas de apps reais, para as referências | O site [mobbin.com](https://mobbin.com) tem plano grátis com acesso limitado: abra, tire prints e mande ao Claude |
| **21st** | Seções de sites reais, componentes prontos e logos de empresas | O site [21st.dev](https://21st.dev) é grátis para navegar; os componentes se instalam pelo comando que aparece na página |
| **Cloudflare** ou **Supabase** | Colocar o app no ar com banco de dados (seção 6) | O Claude usa o terminal, e você faz o login no navegador |

Os conectores são opcionais: a skill funciona sem nenhum. Com eles, as referências ficam melhores e a publicação sai sem você digitar comandos.

### 2.4 Skills recomendadas

A skill pede ajuda a outras skills em cada etapa: desenho, movimento, revisão e testes. Sem elas, o Claude segue por outro caminho, mais lento. Duas formas de instalar:
- **Pedindo ao Claude:** *"Acha e instala as skills recomendadas da produto-por-referencia."* Ele usa a skill `find-skills`.
- **Pelo terminal:** `npx skills add <fonte>`, para cada fonte da tabela. O instalador pergunta quais skills levar.

| Fonte | Skills | Para quê |
| --- | --- | --- |
| `vercel-labs/skills` | `find-skills` | Achar e instalar outras skills |
| `shadcn-ui/ui` | `shadcn` | Montar as telas com componentes prontos |
| `pbakaus/impeccable` | `impeccable` | Brief, sistema visual e crítica de design |
| `emilkowalski/skills` | `emil-design-eng`, `animate`, `choreograph`, `gestures`, `apple-design`, `mobile-native`, `ask-sonner`, `break-ui` | Acabamento, movimento, celular, avisos com Desfazer e casos extremos |
| `vercel-labs/agent-skills` | `web-design-guidelines` | Revisão do código da interface |
| `addyosmani/web-quality-skills` | `accessibility` | Acessibilidade |
| `vercel-labs/agent-browser` | `agent-browser` | Navegador próprio para testar e tirar prints |
| `anthropics/skills` | `frontend-design` | Direção visual |

### 2.5 Contas (só quando precisar)

- **GitHub:** para guardar e compartilhar o projeto (seção 8).
- **Cloudflare** ou **Supabase:** para colocar o app no ar (seção 6).

Quem cria as contas e entra nelas é sempre você. O Claude nunca digita e-mail, senha ou código.

## 3. Instalar a skill no Claude

1. Na página [**Releases**](../../releases) deste repositório, baixe o arquivo `produto-por-referencia.skill`.
2. No Claude, abra as **Configurações** e procure a área de **Skills**.
3. Envie o arquivo que você baixou.

Para conferir, pergunte ao Claude: *"Você tem a skill produto-por-referencia?"*

<details>
<summary>Usa o Claude Code? Instale direto do repositório.</summary>

A raiz deste repositório já é a pasta da skill:

```bash
git clone https://github.com/0x21m/produto-por-referencia ~/.claude/skills/produto-por-referencia
```
</details>

## 4. Tutorial: seu primeiro produto

1. **Crie uma pasta vazia** para o projeto, por exemplo `Documentos/meu-estoque`, e abra-a no Claude: na aba **Code**, escolha a pasta.
2. **Conte a ideia** numa frase ou duas. Por exemplo:
   - *"Quero um app simples para controlar o estoque da minha loja de roupas, para usar no celular."*
   - *"Quero a interface de um app para a minha clínica: agenda das profissionais, clientes e pacotes. Algo na linha da Agenda do Google."*

   Se tiver prints de apps de que gosta, fotos, um documento ou o seu logo, mande junto: é o que mais muda o resultado (seção 9).
3. **Espere a construção.** O Claude não para para perguntar: ele decide pelo melhor caminho e anota cada decisão, para você trocar depois. Leva de meia hora a uma hora. Ele:
   - escolhe uma **base**: um app ou site real parecido com o que você quer;
   - busca **referências** de apps de verdade para cada tela;
   - constrói com **componentes prontos**, com conteúdo que parece de verdade: nomes, números, logos e fotos;
   - **revisa:** testa, tira prints no celular e no computador, passa as skills de revisão e corrige o que aparecer.
4. **Receba a entrega:**
   - o **link do app**, um artefato do Claude, que só você vê, para abrir e usar na hora, inclusive pelo celular;
   - os **prints** das telas;
   - um **README em formato de tutorial**, como este, pronto para passar a outra pessoa;
   - o **relatório** do que foi feito, com números: buscas, componentes, testes, revisões;
   - o **`CONTEUDO.md`**, a lista do que foi inventado (textos, logos, fotos) e onde trocar cada coisa.
5. **Decida o próximo passo.** O Claude termina com um menu de 2 a 4 opções, cada uma com o que ganha e o que custa, e a recomendação dele. Você escolhe.

<p>
  <img src="docs/prints/clinica-hoje-computador.png" width="760" alt="Tela inicial do app da clínica no computador">
</p>

> **Quer só ver a cara antes?** Peça um **rascunho**: *"Faz um rascunho rápido."* Em uns 15 minutos sai a tela principal, com acabamento e prints. Peça **alternativas** para ver 2 ou 3 caras diferentes lado a lado.

## 5. O ciclo do produto: o que vem depois

A primeira entrega é sempre o **protótipo**: funciona de verdade, com dados de exemplo, no seu navegador. O resto vem quando você escolher.

| Fase | Quando | O Claude faz | Você faz |
| --- | --- | --- | --- |
| **1. Construir** | Você chegou com a ideia | Tudo, do pedido ao protótipo revisado | Nada até a entrega |
| **2. Refinar** | Quer mudar, acrescentar ou trocar a direção | Os ajustes, telas novas e a revisão de novo | Diz o que mudar. Um print marcado ajuda muito |
| **3. Colocar em uso** | Quer usar de verdade, no celular e no computador, ou com outras pessoas | Explica as opções, prepara, liga o banco, publica e confere | Escolhe o caminho e entra nas suas contas |
| **4. Integrar** | Quer ligar WhatsApp, pagamento, e-mail ou outra ferramenta | Pesquisa, planeja e constrói em modo de teste | Cria a conta e as chaves, e aprova a ida para produção |
| **5. Compartilhar** | Quer passar a ferramenta a alguém ou guardá-la no GitHub | Monta o repositório com o tutorial | Decide se é privado ou público |

Em toda fase, o Claude explica o que está fazendo e por quê, e o README do produto é atualizado.

## 6. Colocar em uso: onde o app mora e onde ficam os dados

Todo produto feito com a skill roda de três formas:

| | **Artefato do Claude** | **Computador** | **Nuvem** |
| --- | --- | --- | --- |
| Para quem | Quem quer começar já | Quem não quer depender de conta online | Quem quer um link próprio, no celular e no computador, ou com outras pessoas |
| Onde ficam os dados | Na sua conta do Claude | No navegador daquele computador | Num banco de dados na nuvem, protegido por login |
| Configuração | Nenhuma | Instalar o Node.js | Uma conta grátis no Cloudflare ou no Supabase |

Para a nuvem, o Claude faz quatro perguntas simples e recomenda um caminho:
- quem vai usar;
- onde;
- se cada pessoa precisa de conta própria;
- se há dado sensível.

Os dois caminhos mais comuns:
- **Cloudflare:** hospeda o app e guarda os dados num lugar só. Você e um time de até 50 pessoas entram com um código no e-mail, sem senha. É grátis e não pausa. É o caminho do [Prospect](https://github.com/0x21m/linkedin-prospect-mapper), um app feito com este método.
- **Supabase:** um banco Postgres com login de usuários pronto, para apps em que cada cliente tem a sua conta e os seus dados. O site fica no Cloudflare ou noutra hospedagem. É grátis, mas pausa se ficar uma semana sem uso.

> **"Qual é mais seguro?"** Nenhum por natureza:
> - **O Supabase** traz mais ferramentas de segurança prontas, mas o navegador fala direto com o banco. Uma regra esquecida expõe os dados.
> - **O Cloudflare** já vem fechado: só o código do app chega ao banco. Em troca, a regra de quem vê o quê é escrita no código.
>
> O Claude testa isso nos dois casos: entra com uma segunda conta e confere que ela não vê os dados da primeira.

A comparação completa, com os números do plano grátis e outras opções (Neon, Firebase, Turso, Hostinger), está em [`references/bancos.md`](references/bancos.md).

## 7. Integrar outras ferramentas

Peça do jeito que você falaria: *"Quero que o app mande um lembrete no WhatsApp da cliente na véspera."* O Claude segue sempre o mesmo caminho e explica cada passo:
1. **Procura como ganhar acesso ao serviço,** nesta ordem:
   - uma skill oficial;
   - um conector (MCP);
   - a documentação feita para IA (`llms.txt`);
   - a API.
2. **Lê a documentação de verdade:** como se entra, o modo de teste, os custos e as regras de uso.
3. **Escreve o plano** em `INTEGRACOES.md` e mostra a você em palavras simples.
4. **Você cria a conta e as chaves** com o passo a passo dele. As chaves vão direto para um lugar seguro, nunca para o chat.
5. **Constrói e testa no modo de teste.** Só vai para produção com o seu sim.

> **O que é uma API?** É a porta que um serviço abre para outros programas usarem. **O que é uma chave secreta?** É a senha do seu app nesse serviço: fica só no servidor, nunca no navegador.

## 8. Compartilhar

> **O que é o GitHub?** Um site que guarda projetos e o histórico de cada versão deles. O **Git** é o programa que registra essas versões no seu computador, cada uma com data e motivo (um **commit**). Um repositório pode ser **privado**, só para quem você convidar, ou **público**, para qualquer um.

Todo produto já nasce pronto para outra pessoa usar: README em formato de tutorial, licença e prints.

**Na primeira vez, conecte o GitHub ao terminal:**
1. Crie uma conta grátis em [github.com](https://github.com) e instale a GitHub CLI (seção 2.2).
2. Peça ao Claude *"conecta meu GitHub"*, ou digite `gh auth login` no terminal.
3. Responda: **GitHub.com**, **HTTPS**, **Yes** e **Login with a web browser**.
4. Copie o código de 8 letras que aparece, aperte Enter e cole o código na página que abrir no navegador. Autorize.

Depois disso, quando você pedir *"Coloca no meu GitHub"*, o Claude:
1. confere que não há dado real nem chave no projeto;
2. cria o repositório **privado**;
3. confere que o tutorial funciona numa pasta nova.

Deixar público é decisão sua, e ele só faz quando você pede.

Quem recebe escolhe entre usar o produto (pelas três formas) ou fazer o seu, a partir dele: com a pasta aberta no Claude, basta pedir *"personaliza este app para mim"*.

## 9. Como pedir bem

Um pedido de uma linha já funciona (veja os exemplos no topo). Cada degrau abaixo deixa o produto mais com a sua cara:

| Degrau | Exemplo |
| --- | --- |
| **1. A ideia** | *"Quero um app para controlar o estoque da minha loja de roupas."* |
| **2. Para quem e para quê** | *"…para eu e a minha sócia registrarmos vendas e entradas pelo celular, no balcão, e saber o que está acabando."* |
| **3. Referências** | Prints de apps de que você gosta, um site com a estética que você quer, um componente que você achou. *"Gosto da simplicidade do Nubank."* |
| **4. A sua identidade** | O seu logo, as suas cores, fotos dos seus produtos, os seus textos, os seus dados de verdade, como uma planilha de produtos. |

- **Referências valem mais que descrições.** Um print mostra em segundos o que levaria um parágrafo para explicar, e cada produto sai com uma cara própria.
- **Não precisa exagerar.** Diga o que importa e deixe a IA decidir o resto. Ela anota cada decisão, e você troca depois o que não gostar.
- **Rascunho e alternativas:** quando ainda não sabe o que quer, peça *"um rascunho rápido"* ou *"três caras diferentes"*.
- **Depois da entrega, marque no print** o que quer mudar: *"esta região vira uma barra de filtros"*.

## 10. O que a IA faz sozinha e o que fica com você

O Claude faz tudo o que pode sem pedir licença: cria arquivos, instala, testa, revisa, usa os conectores. Ele para e te explica o passo a passo só nas **travas**:
- entrar em contas e digitar senhas, códigos ou chaves: sempre você;
- aceitar termos ou planos pagos;
- deixar algo público;
- apagar dados;
- dar acesso a outras pessoas ou a dados sensíveis.

## 11. Problemas comuns

- **O Claude não seguiu o método.** Confira se a skill está instalada (seção 3) e peça de novo, mencionando: *"usa a skill produto-por-referencia"*.
- **O app abriu em branco.** Recarregue a página. Se aparecer *"O app não abriu"*, mande um print dessa tela ao Claude: ela diz o motivo.
- **`npm` ou `npx` não é reconhecido.** O Node.js não foi instalado, ou o terminal estava aberto antes da instalação. Feche o terminal e abra de novo.
- **Faltou um conector ou uma skill.** O Claude segue por outro caminho e avisa o que ajudaria instalar. O resultado continua completo, só leva mais tempo.
- **O projeto no Supabase parou de responder.** No plano grátis, ele pausa depois de uma semana sem uso. Abra o painel do Supabase e toque em **Resume project**.

## 12. Para quem quer mexer na skill

```
SKILL.md          o método: postura, ciclo do produto e a fase de construção (o que o Claude lê primeiro)
references/       um guia por assunto: pesquisa, cara de real, acabamento, básico profissional, dados,
                  revisão, entrega, artefato, colocar em uso, bancos, integrar, compartilhar, mapa de ferramentas
assets/kit/       o kit inicial de app (React, Vite, Tailwind, shadcn), com testes e scripts de QA e prints
assets/nuvem/     o formato do banco para Postgres (Supabase) e D1 (Cloudflare), com um teste que roda sem conta
assets/           os modelos de README e de CLAUDE.md dos projetos
evals/            os casos de teste da skill
docs/             as imagens deste guia (ficam fora do .skill)
```

| Comando | O que faz |
| --- | --- |
| `python empacotar.py` | gera o `produto-por-referencia.skill` (sem `docs/` e `evals/`) |
| `npx skills add <fonte>` | instala as skills recomendadas (seção 2.4) |
| `node assets/nuvem/testar.mjs` | confere os dois formatos de banco (precisa de `npm i -D @electric-sql/pglite`) |

O kit foi testado num projeto novo, com tipos, testes, build, lint, QA e prints. O jeito de montar um projeto com ele está em [`assets/kit/LEIA.md`](assets/kit/LEIA.md). As bibliotecas que combinam com a pilha estão em [`references/bibliotecas.md`](references/bibliotecas.md).

### Como esta skill foi feita

Ela nasceu do [Prospect](https://github.com/0x21m/linkedin-prospect-mapper), uma ferramenta de trabalho feita conversando com o Claude por quem não é programador. O caminho que funcionou ali virou método:
1. partir de uma referência;
2. construir com componentes prontos;
3. conferir tudo com prints;
4. deixar um tutorial para quem vem depois.

Cada versão da skill foi testada contra o Claude sem a skill, com o mesmo pedido, e ajustada a partir do que faltou.

## 13. Palavras que você vai ouvir

- **Artefato:** uma página que o Claude cria e guarda na sua conta. Só você vê, até decidir compartilhar.
- **Banco de dados:** onde o app guarda o que você cria, para não sumir ao fechar.
- **Commit:** uma versão do projeto guardada pelo Git, com uma frase do que mudou.
- **Componente:** uma peça pronta de tela, como um botão, uma lista ou um menu.
- **Conector (MCP):** uma ponte entre o Claude e outro serviço.
- **Deploy (publicar):** colocar o app num endereço da internet.
- **Front-end:** a parte do app que você vê e toca. O que roda por trás, no servidor, é o back-end.
- **Localhost:** o app rodando só no seu computador, com um endereço como `http://localhost:5173`.
- **Modelo:** a versão do Claude que está trabalhando. Modelos mais fortes fazem trabalhos mais completos.
- **Protótipo:** a primeira versão do app, funcionando com dados de exemplo.
- **Repositório:** a pasta de um projeto guardada no GitHub, com todo o histórico.
- **Skill:** um manual de procedimentos que o Claude segue.
- **Terminal:** a janela onde se digitam comandos. O Claude usa o dele; você só usa quando quiser.

## Licença

[MIT](LICENSE): use, adapte e compartilhe à vontade, mantendo o aviso de licença.
