# DESIGN.md: o visual do Arara

Base visual: o app de celular da **Shopify** (lista de produtos e de estoque), escolhida na galeria (`referencias/galeria.md`). Dela vieram a faixa escura com a folha clara por cima, a busca em pílula, os chips com contador, a linha com miniatura e selo, a pílula de quantidade, a gaveta com contador por variante e o dock flutuante. A identidade (nome, logo, cores, textos) é do Arara.

## Cores (tokens em `src/index.css`)

| Token | Claro | Para quê |
|---|---|---|
| `--marca` | azul-arara #2747C9 | Botão principal, item ativo, links, contador do minigráfico |
| `--sol` | amarelo #F6C343 | Só em detalhes: ponto do logo, contador do sino, ponto de filtro ativo, categoria escolhida |
| `--tinta` | #14161F | Faixa do topo (com textura de pontos), avisos (toasts), barra de seleção |
| `--pagina` | quase branco azulado | Fundo da folha; os cartões são brancos por cima |
| `--ok` / `--baixo` / `--esgotado` | verde / âmbar / vermelho, cada um com a versão `-suave` | Estados do estoque: em dia, no mínimo (repor), zerado |

Tema escuro: mesmos nomes, valores próprios no bloco `.dark`. A faixa e os avisos continuam escuros nos dois temas; o tema se troca no perfil ou em Ajustes.

**Por quê:** um app de balcão precisa de pouca cor. O azul marca o que se toca; verde, âmbar e vermelho só falam de estoque, nunca de enfeite. O amarelo é o "olho da arara": aparece pouco para chamar atenção quando aparece.

## Tipografia

- **Geist** (variável) em tudo; **Geist Mono** nos rótulos pequenos em caixa alta acima dos títulos (`.rotulo`), nos códigos (SKU) e nos atalhos de teclado.
- Títulos de tela: 28 px, peso 600, espaçamento −0,03em. Títulos de bloco: 17 px. Texto de lista: 15 px; apoio: 13 px; rótulos: 11 px mono.
- Números sempre com algarismos de mesma largura (`.numeros`) em quantidades, preços e contadores.
- Campos com 16 px no celular (o iPhone não dá zoom).

## Espaço, raio e profundidade

- Grade de 4 px; respiro de 16 px nas bordas no celular e 24 px no computador.
- Raios: cartões 16 px, folha 24 px no topo, pílulas e chips redondos, miniaturas 12 px.
- Profundidade: `.sombra-camadas` (borda de 1 px + sombra curta + sombra longa difusa); textura de pontos na faixa e na arte grande da peça.
- Alvos de toque de 44 px (botões, linhas, itens de menu); dock de 52–60 px.

## Componentes

| Componente | Origem | Onde |
|---|---|---|
| Button, Input, Select, Switch, Checkbox, Textarea, Dialog, AlertDialog, DropdownMenu, Drawer (vaul), Sonner, Skeleton | shadcn/ui (`src/components/ui`), com alvos maiores no celular | Todo o app |
| QuantityStepper (dígitos que rolam, segurar acelera, tremida no limite) | 21st, Spectrum UI | Gaveta Movimentar, Novo produto, mínimo |
| StatCard + Sparkline | 21st, chatcn | Resumo do Início |
| Dock flutuante | adaptado do Bottom Menu do 21st + dock da Shopify | Celular |
| Miniatura, Selo, Qtd, Vazio, LogoCanal, Avatar, Cartao, TituloBloco | do projeto (`src/components/pecinhas.tsx`) | Todo o app |
| Grade tamanho × cor | do projeto (nenhum pronto servia) | Página da peça |

## Movimento

- Entrada de blocos: 260 ms, saída suave (`.entrar`). Menus e diálogos: os do shadcn (100–200 ms).
- Botões encolhem levemente ao toque (`scale .97`); o contador rola os dígitos na direção da mudança.
- Tudo respeita `prefers-reduced-motion`.

## Telas

Moldura igual em todas (`src/components/Tela.tsx`): faixa escura com loja, "Salvo", sino e perfil; título; barra de ferramentas da tela; folha clara com o conteúdo. Celular: dock embaixo. Computador (≥ 1024 px): menu lateral; Produtos e Produto lado a lado.
