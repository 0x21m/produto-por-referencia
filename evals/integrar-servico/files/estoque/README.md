# Arara: o estoque da sua loja de roupas, no celular

O Arara controla as peças da loja por **tamanho e cor**: quanto tem de cada uma, o que vendeu, o que chegou e o que precisa repor. Registra uma venda em poucos toques, avisa o que está acabando e monta a mensagem de reposição para o fornecedor no WhatsApp.

Ele já abre com uma **loja de exemplo** (Ateliê Jabuticaba) para você ver tudo funcionando. Quando quiser começar de verdade: **Ajustes → Apagar dados de exemplo**.

## O que tem

- **Início:** vendido no período, peças vendidas, estoque, o que repor, mais vendidos, vendas por canal e as últimas movimentações.
- **Produtos:** busca, filtros (repor, esgotados, rascunhos), categorias, ordem, seleção de várias peças.
- **Peça:** grade tamanho × cor, preço, custo e margem, onde é vendida, fornecedor, anotações e histórico.
- **Registrar (+):** venda (com canal e forma de pagamento), entrada, devolução e contagem. Sempre confirma antes e oferece **Desfazer**.
- **Histórico:** tudo o que mudou, por dia, com quem fez e de quanto para quanto.
- **Ajustes:** dados da loja, tema escuro, mínimo padrão, equipe, fornecedores, planilha para Google Planilhas/Excel, backup e lixeira.

## Como abrir

- **No computador:** instale o [Node.js](https://nodejs.org) e, nesta pasta, rode:
  ```
  npm install
  npm run dev
  ```
  Abra o endereço que aparecer (http://localhost:5321).
- **Versão pronta:** a pasta `dist/` (gerada por `npm run build`) abre em qualquer servidor de site estático.

## Como personalizar

| Quero trocar… | Arquivo |
|---|---|
| Nome da loja, cidade, Instagram, responsável | No app: **Ajustes → Loja** (ou `src/conteudo.ts`, `lojaPadrao`) |
| Peças, fornecedores, equipe, categorias, cores, tamanhos de exemplo | `src/conteudo.ts` |
| Textos de boas-vindas, estados vazios e botões de registrar | `src/conteudo.ts` (`textos`, `tiposMov`) |
| Cores, fontes e cantos arredondados | `src/index.css` (bloco "TOKENS DO ARARA") |
| Logo do app | `src/marca/Logo.tsx` e `public/icones/` |
| Desenhos das peças e ilustrações | `src/marca/pecas.tsx` e `src/marca/ilustracoes.tsx` |
| Logos de canais e integrações | `src/marca/logos/` |
| Imagem de compartilhar | `public/og.png` |

A lista de tudo o que foi inventado está em **`CONTEUDO.md`**.

## Seus dados

- Ficam guardados **neste aparelho** (no navegador). Outro celular não vê os mesmos dados ainda.
- Faça backup em **Ajustes → Seus dados**: "Baixar arquivo" ou "Copiar backup". Para trazer de volta, "Importar arquivo" ou "Colar backup": importar **junta** com o que existe e nunca apaga.
- O banco na nuvem (todos os aparelhos vendo os mesmos dados) e o login de cada pessoa entram na publicação. Só o arquivo `src/lib/dados.ts` muda.

## Publicar no Cloudflare

O projeto já está pronto como site estático (`wrangler.jsonc`).

1. Quem é dona da conta faz o login uma vez: `npx wrangler login`.
2. Publique: `npm run deploy` (faz o build e manda para o Cloudflare).
3. Depois de publicar, troque `./og.png` em `index.html` pelo endereço completo do site, para a imagem de compartilhar aparecer no WhatsApp.

Para conferir sem publicar: `npx wrangler deploy --dry-run`.

## Testes

- `npm test`: regras do estoque, filtros, resumo de vendas, camada de dados e backup.
- `npm run test:fluxos`: fluxos principais no celular e no computador (vender e desfazer, não vender além do estoque, cadastrar peça, lixeira, backup, voltar e recarregar). Usa o Playwright; na primeira vez pode pedir `npx playwright install chromium`.

## Pastas

- `src/telas/`: cada tela. `src/components/`: moldura, dock e peças comuns. `src/components/ui/`: componentes prontos (shadcn e 21st).
- `src/lib/`: dados, regras do estoque, formatos (reais, datas), endereço das telas.
- `referencias/`: a galeria de onde o app partiu, a base (Shopify), as fichas de cada referência e o quadro tela por tela.
- `PRODUCT.md` (o que é e para quem), `DESIGN.md` (o visual), `CLAUDE.md` (como continuar com o Claude).
