# Acabamento de produto real

O que separa um app ou site real de um genérico, cru, com cara de modelo. Entra em **toda** entrega, mesmo quando a pessoa não pede: ela espera que o produto já venha assim. A base pode trazer mais itens (veja o inventário dela); esta lista é o piso.

Tire os assets da escada de `cara-de-real.md`. Para cada item, procure primeiro como as referências do quadro fazem e faça no mesmo nível.

## Em toda entrega

- **Identidade completa:**
  - logo e nome no cabeçalho;
  - ícone da aba (favicon);
  - ícone para a tela de início do celular (`manifest` e `apple-touch-icon`);
  - título e descrição para compartilhar, com imagem (Open Graph).
- **Textura e profundidade:** pelo menos um destes, coerente com a base: fundo em grade, pontos ou ruído; brilho ou gradiente suave; bordas finas; sombras em camadas; marcas de canto.
- **Artes grandes:** as seções e cartões principais têm arte própria (isométrica, mockup, composição com logos), não só um ícone de linha.
- **Logos reais** onde o assunto pede: integrações, ferramentas suportadas, clientes, lojas de aplicativo, redes sociais.
- **Rótulos pequenos:** um rótulo curto acima dos títulos de seção (em caixa alta ou fonte mono, se a base usa); selos como "Novo" e "Beta"; contadores.
- **Movimento sutil:** entrada das seções, hover nos cartões, arte com animação leve. Tudo respeita `prefers-reduced-motion`.
- **Tipografia trabalhada:** títulos grandes com espaçamento entre letras ajustado, título em dois tons quando a base usa, e números com algarismos de mesma largura em tabelas.

## Modo Convencer (landing, site)

- **Barra de anúncio** ou selo no topo do hero ("Novo: … →"), levando a uma seção.
- **Navegação completa:** logo, menus (com submenu quando houver muitos destinos), "Entrar" e o botão principal. No celular, menu em gaveta.
- **Hero com arte grande:** mockup do produto em código ou composição ilustrada, com duas chamadas (a principal em cor, a secundária em contorno).
- **Faixa de logos** com um rótulo curto ("Usado por equipes de…").
- **Recursos em cartões**, cada um com a sua arte; em carrossel com setas quando forem mais de 4.
- **Integrações:** uma grade de logos reais das ferramentas que o produto conecta, quando fizer sentido.
- **Provas:** números, depoimentos com avatar e logo da empresa, nota e avaliações.
- **Preços** com o plano recomendado destacado e o que cada plano inclui.
- **Perguntas frequentes** em acordeão.
- **Chamada final** com arte.
- **Rodapé completo:**
  - colunas de links;
  - ícones das redes sociais;
  - seletor de idioma ou país, se houver;
  - selo de status ("Todos os sistemas funcionando"), se for software;
  - links legais e copyright com o ano.

## Modo Operar (app, painel, ferramenta)

- **Cabeçalho vivo:**
  - seletor de conta ou projeto, com avatar;
  - busca com a dica do atalho (`⌘K` / `Ctrl K`);
  - sino de notificações com contador;
  - menu do perfil com configurações e tema claro e escuro.
- **Resumo no topo** da tela principal: 3 ou 4 números com a variação e um minigráfico.
- **Pessoas e coisas com rosto:**
  - avatares (foto ou iniciais coloridas) e pilhas de avatares;
  - ícones por categoria;
  - cor por etiqueta;
  - selos de status com ponto colorido.
- **Tempo vivo:** datas relativas ("há 5 min") e itens recentes no topo.
- **Contadores** nas abas e nos filtros.
- **Integrações reais com logo** onde o assunto pede, com o botão funcionando por link (por exemplo "Enviar pelo WhatsApp" abrindo `wa.me` com a mensagem pronta, ou "Adicionar ao Google Agenda").
- **Estados vazios com ilustração** e uma ação.
- **Esqueletos** ao carregar, no formato do conteúdo.
- **Boas-vindas:** na primeira abertura, uma mensagem curta dizendo o que dá para fazer, que se fecha e não volta.
- **Configurações:** uma tela com perfil, preferências, backup e "Apagar dados de exemplo".

## Pronto quando

Todo item desta lista e do inventário da base está na entrega, ou está anotado no quadro com o motivo de não caber naquele produto.
