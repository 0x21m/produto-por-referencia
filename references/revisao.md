# Ciclo de revisão

Rode antes de cada entrega que muda telas: a primeira entrega, cada atualização do artefato e cada rodada de ajustes. Siga esta ordem.

**Rodar uma skill é chamá-la de verdade:** pela ferramenta de skills ou pelo conector, sobre os prints e os arquivos desta entrega. Lembrar do que ela costuma dizer não conta. Os planos B estão em `mapa.md`.

Anote cada passo no relatório (`entrega.md`, seção 5): a skill que rodou, ou o plano B e o motivo, e o que ela achou.

1. **Contexto.** Leia o `PRODUCT.md`, o `DESIGN.md`, o inventário (`referencias/base.md`) e as fichas (`referencias/fichas.md`).
2. **Testes e QA automático.**
   - Rode `npm test`, os testes de fluxo e `npm run qa` com o app em `npm run preview`.
   - O QA procura rolagem para o lado, erros, texto de preenchimento ou do kit, imagens quebradas, botões sem nome e pedidos para fora, com dados e vazio.
   - Passo concluído quando ele diz "Nada encontrado.".
3. **Prints** com `npm run prints`, num navegador próprio e com os dados de exemplo:
   - todas as telas, no celular (375×812) e no computador (1280×800), em tema claro e escuro;
   - os momentos-chave: gaveta aberta, confirmação, aviso com Desfazer, menu e busca;
   - os momentos próprios do produto vão em `EXTRAS`, no script.
4. **QA de uso** com a skill `agent-browser`, como a pessoa usaria:
   - cada tela e cada ação;
   - voltar e recarregar;
   - criar, confirmar, Desfazer, lixeira e restaurar.
5. **Base e referências aproveitadas:** ponha os prints da base e das referências ao lado dos da entrega. Confira linha por linha o inventário e os itens de "vira na entrega". Todo item tem que estar lá, no mesmo nível de acabamento.
6. **Cara de real e acabamento:**
   - procure números que não batem entre si, logos ou fotos faltando e botão sem ação;
   - percorra `acabamento.md` item por item; o que falta, construa agora.
7. **Casos extremos** com a skill `break-ui`: nome enorme, campo vazio, 0 itens, 500 itens, texto em outra língua e emoji.
8. **Crítica de design** com a skill `impeccable` (`critique`), sobre os prints: hierarquia, clareza, estética e consistência com o `DESIGN.md`.
9. **Toque e movimento** com a skill `emil-design-eng`, nos componentes mudados: resposta ao toque, transições, origem dos menus e a gaveta.
10. **Diretrizes e código:**
    - a skill `web-design-guidelines` e o `check` do 21st nos arquivos mudados, com achados no formato arquivo:linha;
    - a skill `accessibility` para teclado e leitor de tela.
11. **Lista única por gravidade:**
    - **quebra:** não funciona ou some;
    - **confunde:** a pessoa não entende o que fazer;
    - **feio:** desalinhado, inconsistente, abaixo da base;
    - **detalhe.**

    Corrija você mesmo os itens "quebra", "confunde" e "feio". Os "detalhes" que dependem de gosto vão para a mensagem final.
12. **Depois de corrigir**, rode de novo o QA e os prints das telas tocadas e confira de novo os passos 5 e 6.

**No rascunho,** rode só os passos 3 e 8 sobre a tela principal.

Feche dizendo o que só um aparelho de verdade confirma: zoom em campos, notch e áreas seguras, gestos do sistema e velocidade num celular comum.

## Cuidados

- **Dados reais da pessoa** nunca aparecem em prints que saem da máquina nem em testes que ficam no projeto. Use os dados de exemplo.
- **Ação destrutiva**, como apagar ou esvaziar a lixeira, só se testa no navegador próprio, com a cópia de teste dos dados. Nunca no navegador onde a pessoa usa o app de verdade.
- **Painel do navegador do app oculto:** a página para de animar, e diálogos podem ficar presos na tela. Mostre o painel antes dos prints ou recarregue a página. Isso não é defeito do app.
