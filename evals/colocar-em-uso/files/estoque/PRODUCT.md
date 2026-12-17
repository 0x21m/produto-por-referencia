# Arara: estoque da loja de roupas, no celular

## O que é e para quem
Um app para a dona de uma loja pequena de roupas controlar o estoque pelo celular: quanto tem de cada peça, em cada tamanho e cor, o que vendeu, o que chegou e o que precisa repor. Feito para usar no balcão, com uma mão, entre um atendimento e outro. Também funciona no computador, com lista e detalhe lado a lado.

- **Quem usa:** a dona da loja e, às vezes, quem trabalha no balcão. (suposição: loja de 1 a 3 pessoas, de 30 a 300 modelos)
- **Tarefa principal:** registrar uma venda ou uma entrada em poucos toques e saber na hora o que está acabando.
- **Aparelho:** celular primeiro (iPhone e Android), bom no computador.
- **Modo:** Operar (rapidez e consistência).

## Telas
| Tela | Endereço | Dados | Ações |
|---|---|---|---|
| Início | `#inicio` | vendas do período, peças vendidas, peças e valor em estoque, itens para repor, mais vendidos, últimas movimentações | trocar período; pedir reposição ao fornecedor pelo WhatsApp; abrir produto; registrar |
| Produtos | `#produtos` | lista de modelos com total em estoque, tamanhos e status | buscar; filtrar por status e categoria; ordenar; selecionar vários e mover para a lixeira ou mudar a categoria; novo produto |
| Produto | `#produto-<id>` | foto/arte, preço, custo, margem, grade tamanho × cor, fornecedor, canais, anotações, histórico do item | registrar venda, entrada, ajuste ou devolução; editar; duplicar; compartilhar pelo WhatsApp; mover para a lixeira |
| Movimentar (gaveta) | sobre qualquer tela | variantes do produto com quantidade | escolher o tipo, a quantidade por tamanho/cor, o canal da venda e a observação; confirmar; desfazer |
| Novo / editar produto (gaveta) | sobre Produtos e Produto | nome, categoria, modelo, cor, preço, custo, fornecedor, tamanhos, cores, estoque inicial, estoque mínimo, anotações | salvar; descartar com confirmação |
| Histórico | `#historico` | tudo o que mudou, por dia: vendas, entradas, ajustes, edições, apagados | filtrar por tipo; abrir o produto |
| Ajustes | `#ajustes` | perfil da loja, preferências, equipe, integrações, backup | editar loja; tema; estoque mínimo padrão; exportar/importar backup; exportar planilha; apagar dados de exemplo |
| Lixeira | `#lixeira` | produtos apagados com a data | restaurar; apagar de vez (com segunda confirmação); esvaziar |

## Dados
- **Produto:** nome, SKU, categoria, modelo (desenho), cor principal, preço, custo, fornecedor, tamanhos, cores, estoque por tamanho e cor, estoque mínimo, status (ativo/rascunho), canais, anotações.
- **Movimentação:** tipo (venda, entrada, ajuste, devolução), produto, itens (tamanho, cor, quantidade), canal (loja física, Instagram, WhatsApp, Shopee, Mercado Livre), valor, quem registrou, observação, data.
- **Fornecedor:** nome, cidade, WhatsApp.
- **Histórico:** o que mudou, quando, de qual valor para qual.

## Identidade (criada; nada veio da pessoa)
- **Nome do app:** Arara (a arara de roupas da loja; e a ave, que dá a cor). (suposição)
- **Loja de exemplo:** Ateliê Jabuticaba, moda feminina em Belo Horizonte, da Carla Menezes. (suposição; dados inventados)
- **Logo:** cabide branco sobre quadrado azul-arara, com o ponto amarelo do olho da arara-azul.
- **Cor de destaque:** azul-arara (#2747C9) com amarelo de apoio (#F6C343) só em detalhes.
- **Tom de voz:** direto, caloroso e de balcão: "Vendeu 2 peças", "Faltam 3 do M", "Repor agora".

## Suposições
- Uma loja só, sem login (login e nuvem ficam para a publicação). (suposição)
- Grade de roupa feminina: PP a GG, numeração 36 a 46 para calças, "Único" para acessórios. (suposição)
- O estoque mínimo padrão é 2 peças por tamanho; cada produto pode mudar. (suposição)
- Preços em reais, datas em português. (suposição)
- Fotos reais das peças ficam para depois: as miniaturas são desenhos da peça na cor dela. (suposição)
- O leitor de código de barras ficou de fora: a contagem rápida é feita pelo ajuste. (suposição)
