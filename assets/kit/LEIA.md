# Kit inicial de app (modo Operar)

O kit é o **encanamento** de um app de uso diário, já testado. Com ele, o tempo da construção vai para as telas, o conteúdo e o acabamento. O visual não vem do kit.

## O que vem pronto

- **Dados** (`src/lib/dados.ts`): uma camada única com lixeira, histórico em palavras ("Etapa: a fazer → feito"), backup (exportar e importar juntando) e proteção contra texto corrompido. Tem 7 testes (`dados.test.ts`).
- **Ações** (`src/lib/acoes.ts`): o molde confirmar → fazer → aviso com Desfazer, para salvar, mudar, apagar (um ou vários), restaurar e apagar de vez.
- **Estado** (`src/lib/estado.ts`):
  - a rota no endereço (`#tela`), que só é escrita quando a pessoa navega;
  - a confirmação como promessa (`await confirmar({...})`);
  - o que está aberto, as preferências e a largura da tela.
- **Moldura padrão** (`src/moldura/Moldura.tsx`):
  - no computador, menu lateral com o botão Criar;
  - no celular, menu na gaveta lateral, barra de ferramentas, dock e botão +;
  - em todo tamanho, busca (Ctrl K ou /), notificações, perfil com tema, confirmação global e o status de salvamento.
- **Gaveta padrão** (`src/moldura/Gaveta.tsx`): a forma e o movimento da gaveta são fixos em todo produto (veja "Gavetas" em `references/basico-profissional.md`).
- **Telas de sistema** (`src/telas/Sistema.tsx`): Lixeira, Histórico e Ajustes (tema, backup e apagar os dados de exemplo).
- **Telas de exemplo** (`src/telas/Exemplo.tsx`): mostram o uso de tudo acima. Elas saem quando as telas do produto entram.
- **Celular** (`src/kit.css`): campos de 16 px, toque sem atraso, áreas seguras, números alinhados, toque que afunda e rolagem contida.
- **Arquivos de projeto:**
  - `index.html`, com aviso no lugar de tela branca;
  - `vite.config.ts`, que funciona no artefato do Claude e no Cloudflare;
  - `wrangler.jsonc`;
  - `public/` (ícone e manifest).
- **Scripts:**
  - `scripts/qa.mjs`: rolagem para o lado, erros, texto de preenchimento ou do kit, imagens quebradas, botões sem nome e pedidos para fora, com dados e vazio;
  - `scripts/prints.mjs`: todas as telas, no celular e no computador, claro e escuro, e os momentos-chave;
  - `scripts/icones.mjs`: ícones PNG e og.png.

## O que o kit não decide

O visual vem da base e das referências da pessoa, como no método da skill:
- cor, fonte, raio, densidade, sombras e ícones;
- ilustrações, fotos e logos;
- o jeito de cada tela.

**A moldura é o padrão só quando a base não define a navegação.** Se a base usa outra organização, siga a base e adapte `Moldura.tsx`, mantendo a busca, a confirmação, o status de salvamento e o acesso à lixeira e ao histórico. Exemplos de outra organização:
- abas no topo;
- editor de tela cheia;
- menu superior de painel;
- conversa;
- mapa.

A pessoa também pode pedir outra direção, e aí a moldura muda junto.

## Montar um projeto com o kit

```bash
# 1. Projeto Vite + shadcn. Escolha o estilo pelo visual da base (nova, maia, vega, lyra, mira, luma) ou use um código de preset.
npx shadcn@latest init --template vite --name <app> --base radix --preset <estilo> --no-monorepo -y
cd <app>

# 2. O kit usa ícones lucide. Se o preset escolheu outra biblioteca, troque antes de adicionar componentes:
#    em components.json, "iconLibrary": "lucide"   (e depois: npm uninstall da biblioteca anterior)

# 3. Componentes que o kit usa (mais os que as telas pedirem)
npx shadcn@latest add sheet drawer dropdown-menu command alert-dialog popover sonner avatar badge tooltip input textarea separator skeleton --overwrite -y
npm i lucide-react
npm i -D vitest @playwright/test @types/node wrangler

# 4. Copiar o kit por cima (substitui src/App.tsx e src/main.tsx)
cp -r <skill>/assets/kit/src/. src/
cp -r <skill>/assets/kit/public/. public/
cp -r <skill>/assets/kit/scripts .
cp <skill>/assets/kit/{vite.config.ts,index.html,wrangler.jsonc} .
rm -f src/components/theme-provider.tsx
npm pkg set scripts.test="vitest run" scripts.qa="node scripts/qa.mjs" scripts.prints="node scripts/prints.mjs" scripts.deploy="npm run build && npx wrangler deploy"

# 5. Conferir antes de mexer
npx tsc -b && npm test && npm run build
```

## Personalizar (nesta ordem)

1. **`src/conteudo.ts`:**
   - o produto (nome, chave, frase, dona);
   - os destinos (de 3 a 5) e as opções de Criar;
   - os tipos e as coleções, os rótulos dos campos, o `tituloDoItem` e os dados de exemplo com cara de real.
2. **`src/index.css`:** os tokens da base (cores em `:root` e `.dark`, raio e fonte).
3. **A marca:**
   - `src/marca/Logo.tsx` e `public/favicon.svg`;
   - depois `node scripts/icones.mjs "#cor" "Nome" "Frase"`.
4. **`index.html`:** o título, a descrição e as cores de `theme-color`.
5. **`wrangler.jsonc`:** o `name`.
6. **Telas:**
   - troque `src/telas/Exemplo.tsx` pelas telas do produto;
   - registre-as em `TELAS` no `src/App.tsx` e em `scripts/telas.mjs`;
   - acrescente nos prints os momentos próprios (gavetas, confirmações).
7. **`src/App.tsx`:** os avisos (notificações) e os itens da busca, tirados dos dados do produto.

O QA acusa os textos do kit que sobrarem ("Produto", "Uma frase que diz…").

## Verificar

```bash
npx tsc -b && npm test && npm run build
npm run preview          # noutro terminal, porta 5311
npm run qa               # tem que dizer "Nada encontrado."
npm run prints           # prints em docs/prints
```

## Armadilhas que o kit já evita (mantenha)

- **`base: './'` e sem `crossorigin`:** sem isso, o app abre em branco no artefato do Claude.
- **A rota só é escrita no endereço quando a pessoa navega.** Escrever ao abrir quebra a navegação do artefato.
- **`useEffect(() => { ... })` sempre com chaves.** Um efeito que devolve o resultado de `scrollTo` (uma promessa, em navegadores novos) derruba o React.
- **Toda escrita passa por `dados`.** É o que garante o histórico, a lixeira, o Desfazer e, mais tarde, a troca para o Cloudflare D1 sem mexer nas telas.
