# Preparar o ambiente

O que precisa estar instalado e conectado para o método render tudo. Use esta página de dois jeitos:
- **Para você,** antes de começar uma fase: confira o que existe. O que faltar segue pelo plano B de `mapa.md`, e você diz à pessoa, uma vez, o que ajudaria instalar.
- **Para ensinar:** muitas pessoas nunca usaram IA. Explique cada item numa frase e, quando ela precisar agir, dê o passo a passo numerado.

Peça só o que a fase atual pede: a conta do Cloudflare só na fase 3, a do GitHub só na 5.

## 1. O Claude, o modelo e o raciocínio

- **Onde:** o app Claude para computador, na aba **Code**, ou o Claude Code. É ali que o Claude cria a pasta, instala e roda o app.
- **O modelo e o nível de raciocínio pesam no resultado.** Os exemplos da skill foram feitos com o Claude Opus 5.5, com esforço de raciocínio extra alto.
  - Com um modelo mais leve ou menos raciocínio, o método continua valendo, mas a entrega costuma vir com menos detalhe e acabamento.
  - Para compensar, peça um rascunho primeiro e refine em mais rodadas.
  - Vale escolher o modelo mais forte para construir e revisar. Ajustes pequenos andam bem com um modelo mais leve.
- **Diga isso à pessoa quando importar:** a primeira vez que ela usar a skill, quando ela comparar resultados ou quando pedir algo grande num modelo leve.

## 2. Programas no computador

| Programa | Para quê | Conferir | Instalar |
|---|---|---|---|
| **Node.js** (LTS) | Rodar o app no computador e as ferramentas de construção | `node -v` | [nodejs.org](https://nodejs.org), avançar até terminar |
| **Git** | Guardar as versões do projeto | `git --version` | [git-scm.com](https://git-scm.com); no Mac, aceitar as ferramentas de linha de comando quando o sistema oferecer |
| **GitHub CLI** (`gh`) | Criar o repositório e entrar no GitHub pelo terminal, só na fase 5 | `gh --version` | [cli.github.com](https://cli.github.com) |

Se a pessoa instalou algo com o terminal aberto, ela precisa fechá-lo e abrir de novo.

## 3. Contas e logins

Quem cria as contas e entra nelas é sempre a pessoa: você nunca digita e-mail, senha ou código. O login pelo terminal abre o navegador, a pessoa autoriza, e o terminal fica conectado.

| Serviço | Quando | Entrar pelo terminal | Ou pelo conector |
|---|---|---|---|
| **GitHub** | Fase 5 (versionar e compartilhar) | `gh auth login`: escolher GitHub.com, HTTPS, "Yes" para usar no Git e "Login with a web browser"; copiar o código de 8 letras que aparece e colá-lo na página que abrir no navegador | — |
| **Cloudflare** | Fase 3, caminho Cloudflare | `npx wrangler login` | Conector do Cloudflare |
| **Supabase** | Fase 3, caminho Supabase | `npx supabase login` | Conector do Supabase |

Confira a conta antes de agir: `gh auth status`, `npx wrangler whoami` ou o `whoami` do conector. Se o computador estiver logado na conta de outra pessoa ou do trabalho, não troque a conta: pergunte qual usar.

**Git e GitHub, para explicar:**
- o **Git** guarda cada versão do projeto (um **commit**), com data e motivo;
- o **GitHub** guarda o projeto na internet. Ele pode ser **privado**, só para quem a pessoa convidar, ou **público**, para qualquer um;
- o nome e o e-mail que assinam os commits se configuram só no repositório (`git config user.name` e `git config user.email`, sem `--global`), para não misturar contas.

## 4. Conectores (MCP)

Um conector é uma ponte entre o Claude e um serviço: com ele, o Claude busca e age no serviço direto. A pessoa os adiciona nas configurações do Claude, em Conectores, e autoriza com a conta dela.

| Conector | Para quê | Recomendação | Sem o conector |
|---|---|---|---|
| **Mobbin** | Telas e fluxos de apps reais, para as referências | Recomendado | O site mobbin.com tem plano grátis com acesso limitado: a pessoa abre, tira prints e manda |
| **21st** | Seções de sites reais (com código e assets), componentes, temas e logos | Recomendado | O site 21st.dev é grátis para navegar. Os componentes se instalam pelo `npx shadcn@latest add` com o link do componente; existe também a CLI `@21st-dev/cli` |
| **Cloudflare** | Criar o banco, publicar e configurar o acesso | Na fase 3 | `npx wrangler`, com o login da pessoa |
| **Supabase** | Criar as tabelas, rodar o SQL e conferir a segurança | Na fase 3 | `npx supabase`, com o login da pessoa |

Os conectores são opcionais: a skill funciona sem nenhum, pelos planos B. Com eles, as referências ficam melhores e a fase 3 sai sem a pessoa digitar comandos.

## 5. Skills

Skills são manuais que o Claude segue. Estas foram usadas na construção e na revisão dos exemplos.
- **Instalar uma coleção:** `npx skills add <dono>/<repositório>`. O instalador pergunta quais skills levar.
- **Pedir ao Claude:** "acha e instala a skill X". A `find-skills` procura no catálogo de skills.

| Skill | Para quê | Fase | Fonte |
|---|---|---|---|
| `find-skills` | Achar e instalar outras skills | Todas | `vercel-labs/skills` |
| `shadcn` | Compor com os componentes do shadcn/ui | 1 | `shadcn-ui/ui` |
| `impeccable` | Brief (`init`), `DESIGN.md` (`document`) e crítica de design (`critique`) | 1 e 2 | `pbakaus/impeccable` |
| `frontend-design` | Direção visual e identidade | 1 | `anthropics/skills` |
| `emil-design-eng` | Toque, transições e polimento | 1 e 2 | `emilkowalski/skills` |
| `animate`, `choreograph`, `gestures`, `apple-design` | Movimento, vários elementos juntos, gestos e gavetas | 1 e 2 | `emilkowalski/skills` |
| `mobile-native` | Celular de verdade: zoom, áreas seguras, toque | 1 e 2 | `emilkowalski/skills` |
| `ask-sonner` | Avisos com Desfazer | 1 | `emilkowalski/skills` |
| `break-ui` | Casos extremos: nome enorme, lista vazia, 500 itens | Revisão | `emilkowalski/skills` |
| `web-design-guidelines` | Diretrizes de interface no código | Revisão | `vercel-labs/agent-skills` |
| `accessibility` | Teclado, leitor de tela, contraste | Revisão | `addyosmani/web-quality-skills` |
| `agent-browser` | Navegador próprio para QA e prints | Revisão | `vercel-labs/agent-browser` |
| `webapp-testing`, `playwright-cli`, `playwright-best-practices` | Testes de fluxo no navegador | Revisão | Pela `find-skills` |
| Skills do 21st, do Cloudflare e do Supabase | Usar cada serviço do jeito certo | 1 e 3 | Os plugins do Claude de cada serviço; no Supabase, `npx skills add supabase/agent-skills` |
| `design:ux-copy` | Textos da interface | 1 e 2 | O plugin Design do Claude |

Sem uma skill, o método segue pelo plano B de `mapa.md`. Com ela, o resultado sai mais refinado e mais rápido.

## 6. Conferência rápida

Rode e leia o resultado antes de começar a fase:
- **Fase 1:** `node -v`; a lista de skills e de conectores disponíveis nesta sessão.
- **Fase 3:** o login do serviço escolhido.
- **Fase 5:** `git --version`, `gh auth status`.

Diga à pessoa, em uma linha, o que está pronto, o que falta e o que você vai fazer sem o que falta.
