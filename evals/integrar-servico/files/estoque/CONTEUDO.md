# CONTEUDO.md: o que foi inventado ou trazido de fora

O Arara já vem com cara de produto em uso: uma loja de exemplo, peças, vendas, equipe e logos. Nada disso é seu ainda. Esta lista diz **o que é**, **onde aparece** e **em qual arquivo trocar**. Na hora de publicar, você decide o que fica.

Atalho: em **Ajustes → Apagar dados de exemplo** o app apaga as peças, as vendas e o histórico de exemplo de uma vez (a loja fica).

## Marca do app

| Item | Onde aparece | Onde trocar |
|---|---|---|
| Nome "Arara" e frase "O estoque da sua loja de roupas, no bolso." | Menu lateral, abas do navegador, imagem de compartilhar, Ajustes | `src/conteudo.ts` (`app`), `index.html` (título e descrição), `public/manifest.webmanifest` |
| Logo (cabide branco no quadrado azul, ponto amarelo) | Menu lateral, tela de abertura, Ajustes | `src/marca/Logo.tsx` |
| Ícones do app (aba, tela de início do celular) | Navegador e atalho no celular | `public/icones/` (`favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`, `icone-192.png`, `icone-512.png`, `icone-512-maskable.png`) |
| Imagem de compartilhar (1200×630, com print do app) | Quando o link é mandado no WhatsApp ou em rede social | `public/og.png`; depois de publicar, troque `./og.png` em `index.html` pelo endereço completo |
| Cores (azul-arara #2747C9, amarelo #F6C343, faixa escura #14161F) | O app todo | `src/index.css` (bloco "TOKENS DO ARARA") |

## Loja e pessoas (inventadas)

| Item | Onde aparece | Onde trocar |
|---|---|---|
| Loja "Ateliê Jabuticaba", Belo Horizonte, MG, Instagram @ateliejabuticaba | Cabeçalho, saudação, mensagens de WhatsApp, Ajustes | No app: **Ajustes → Loja**. Padrão: `src/conteudo.ts` (`lojaPadrao`) |
| Equipe: Carla Menezes (dona), Bruno Lacerda e Lívia Prado (vendedores) | Perfil, histórico, notificações, Ajustes → Equipe | `src/conteudo.ts` (`equipe`) |
| 5 fornecedores: Malharia Serra Azul (Jacutinga), Confecções Rua Aimorés (São Paulo), Toritama Jeans (Toritama), Linho & Cia Ateliê (Divinópolis), Couros Franca (Franca) | Página da peça, "Pedir reposição", Ajustes → Fornecedores | `src/conteudo.ts` (`fornecedoresBase`) |
| Números de WhatsApp dos fornecedores (55 xx 90000-01xx) | Botões "Pedir reposição" e "Falar com o fornecedor" | `src/conteudo.ts` (`fornecedoresBase`). **São números de mentira: troque antes de usar.** |

## Peças, números e histórico (inventados)

| Item | Onde aparece | Onde trocar |
|---|---|---|
| 32 peças (vestidos, blusas, calças, saias, shorts, casacos, macacões e acessórios) com nome, código, preço, custo, cores, tamanhos, mínimo e anotações | Produtos, Início, busca | `src/conteudo.ts` (`specs`) ou no próprio app (Editar peça) |
| 2 peças na lixeira (Vestido Ciganinha Bordado, Saia Envelope Couro Eco) | Lixeira | `src/conteudo.ts` (`naLixeira`) |
| Quantidades por tamanho e cor (geradas sempre iguais) com 6 peças para repor e 2 esgotadas | Grade da peça, "Repor agora", filtros | `src/conteudo.ts` (`dadosDeExemplo`, campo `forcar` de cada peça) |
| 143 movimentações dos últimos 34 dias (126 vendas, 14 entradas, 2 ajustes de contagem e 1 devolução), com canal, forma de pagamento e quem registrou | Início (números, gráficos, mais vendidos, por canal), Histórico | `src/conteudo.ts` (`dadosDeExemplo`) |
| Edições de exemplo (preço do Vestido Midi de R$ 239,90 para R$ 249,90, mínimo da Regata de 1 para 2) | Histórico | `src/conteudo.ts` (fim de `dadosDeExemplo`) |
| Categorias, grades de tamanho (PP a GG, 36 a 46, Único) e paleta de 18 cores | Novo produto, filtros | `src/conteudo.ts` (`categorias`, `grades`, `paleta`) |

## Textos

| Item | Onde aparece | Onde trocar |
|---|---|---|
| Boas-vindas e 3 primeiros passos | Início, na primeira abertura | `src/conteudo.ts` (`textos.boasVindas`) |
| Estados vazios (nenhuma peça, nada encontrado, lixeira vazia, tudo abastecido…) | Cada tela, quando não há itens | `src/conteudo.ts` (`textos.vazio`) |
| Nomes e explicações dos tipos de movimentação (Venda, Entrada, Ajuste, Devolução) | Gaveta de registrar | `src/conteudo.ts` (`tiposMov`) |
| Mensagens prontas de WhatsApp (pedido de reposição, peça para cliente) | Botões de WhatsApp | `src/lib/estoque.ts` (`textoReposicao`) e `src/telas/Produto.tsx` (`textoCompartilhar`) |

## Logos de outras empresas (reais)

Usadas como canais de venda, forma de pagamento e integrações, como num app de verdade. Confira o uso de cada marca antes de publicar.

| Logo | Origem | Onde aparece | Arquivo |
|---|---|---|---|
| WhatsApp | 21st.dev, catálogo de logos (svgl) | Canais, reposição, fornecedores, integrações | `src/marca/logos/whatsapp.svg` |
| Instagram | 21st.dev, catálogo de logos (svgl) | Canais, integrações | `src/marca/logos/instagram.svg` |
| Shopee | pacote simple-icons | Canal de venda | `src/marca/logos/shopee.svg` |
| TikTok (TikTok Shop) | pacote simple-icons | Canal de venda | `src/marca/logos/tiktok.svg` |
| Pix | pacote simple-icons | Forma de pagamento, integrações | `src/marca/logos/pix.svg` |
| Google Planilhas | pacote simple-icons | Exportar planilha | `src/marca/logos/google-planilhas.svg` |

## Imagens e artes (feitas para o projeto)

| Item | Onde aparece | Onde trocar |
|---|---|---|
| Desenhos das peças (15 modelos, pintados na cor de cada peça, com cabide) no lugar das fotos | Miniaturas e arte grande da peça | `src/marca/pecas.tsx`. Para usar fotos de verdade, troque `<Peca>` por `<img>` em `Miniatura` (`src/components/pecinhas.tsx`) |
| Ilustrações dos estados vazios e das boas-vindas (arara de roupas, arara vazia, lupa, relógio) | Boas-vindas, Lixeira, busca vazia, Histórico vazio | `src/marca/ilustracoes.tsx` |
