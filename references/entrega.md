# Entrega

O produto sai pronto para três usos: abrir agora (artefato), rodar no computador (localhost) e publicar no Cloudflare. A pessoa recebe tudo de uma vez, sem precisar perguntar onde está.

## 1. Arquivos do projeto

- **`README.md` em formato de tutorial,** escrito a partir de `assets/readme-modelo.md` para quem nunca usou IA, como quem passa a ferramenta a um colega:
  - o que é, com os prints de `docs/prints/`;
  - os primeiros passos;
  - as três formas de rodar (artefato, computador e nuvem; a nuvem fica como "fase 3" até a pessoa escolher);
  - o tutorial da tarefa principal;
  - o backup e a tabela "quero trocar… → arquivo";
  - os problemas comuns e a parte do código.

  Teste os passos de "No seu computador" numa pasta nova antes de entregar.
- **`LICENSE`** (MIT, como padrão) e **`.gitignore`** (`node_modules`, `dist`, `.env`, `.wrangler`), para o projeto já nascer pronto para o GitHub (`compartilhar.md`).
- **`CONTEUDO.md`:** tudo o que foi inventado ou trazido de fora (textos, números, depoimentos, logos de terceiros, imagens), onde aparece e o arquivo onde se troca (veja `cara-de-real.md`).
- **`docs/RELATORIO.md`**, o relatório com evidências (seção 5).
- **`PRODUCT.md`**, **`DESIGN.md`**, **`CLAUDE.md`** e **`referencias/`** (base, inventário, galeria, fichas, quadro, fontes), para a próxima iteração começar do mesmo ponto.

## 2. Artefato

Siga `artefato.md`: caminhos relativos, sem `crossorigin`, erro de carregamento na tela. Depois:

1. Rode `npm run build`.
2. Crie ou atualize o artefato com os arquivos do `dist/`, com título e ícone.
3. Abra o link no navegador do app e navegue por todas as telas antes de entregar.
4. Diga que o artefato foi **criado** ou **atualizado**, nunca "publicado": ele começa privado, só da pessoa.

## 3. Pronto para o Cloudflare (sem publicar)

O app vira um site estático. Deixe no projeto:

```jsonc
// wrangler.jsonc
{
  "name": "<nome-do-app>",
  "compatibility_date": "<data de hoje, AAAA-MM-DD>",
  "assets": { "directory": "./dist", "not_found_handling": "single-page-application" }
}
```

E no `package.json`: `"deploy": "npm run build && npx wrangler deploy"`.

- **Confira** com `npx wrangler deploy --dry-run`: ele monta o pacote sem publicar e sem precisar de login.
- **Publicar** é a próxima etapa, com a conta da pessoa. Ela faz o login; nunca digite credenciais por ela.
- **Banco na nuvem e login** também ficam para a etapa de publicação (veja `dados.md`).

## 4. Prints

- Tire com `npm run prints` (script do kit), num navegador próprio e com os dados de exemplo:
  - todas as telas, em 375×812 (celular) e 1280×800 (computador), claro e escuro;
  - os momentos-chave do fluxo: criar, confirmar, Desfazer, lixeira, menu e busca.
- Ficam em `docs/prints/`.
- Mande os principais para a pessoa, pelo envio de arquivos quando existir. Assim ela vê mesmo pelo celular.

## 5. Relatório de entrega (`docs/RELATORIO.md`)

É a prestação de contas do método. Cada linha traz a evidência: um número tirado de um comando, um arquivo ou um link. Se não há evidência, escreva "não feito" e o motivo. Um relatório honesto com lacunas vale mais que um completo de memória.

| Parte | O que escrever | Evidência |
|---|---|---|
| **Referências da pessoa** | Cada uma e o que virou na entrega | O arquivo ou link e a tela onde aparece |
| **Buscas** | Quantas por catálogo (Mobbin telas, Mobbin fluxos, 21st sites, 21st componentes, shadcn) e as escolhidas | `referencias/quadro.md` e `referencias/fichas.md` |
| **Componentes** | Quantos do shadcn e quais do 21st; o que foi feito à mão, e por quê | `ls src/components/ui`, o quadro |
| **Logos, artes e fotos** | Cada um, com a origem (21st, simple-icons, ZIP da seção, banco de fotos, gerada, feita à mão) | `CONTEUDO.md` |
| **Itens conferidos** | Inventário x de y, fichas x de y, acabamento x de y, e o que faltou | Os arquivos de `referencias/` e os prints |
| **Testes** | Unitários e de fluxo: quantos passaram | A saída de `npm test` e dos testes de fluxo |
| **QA** | O resultado de `npm run qa`, com dados e vazio | A saída do script |
| **Revisão** | Cada skill do ciclo (`revisao.md`): rodou ou plano B, o que achou e o que foi corrigido | Os achados e os arquivos mudados |
| **Publicação** | Build e `npx wrangler deploy --dry-run` | A saída dos dois |

**No rascunho,** o relatório tem só as referências, as buscas, os prints e a lista do que falta para virar completo.

## 6. Mensagem final

Curta e nesta ordem:
1. O link do artefato e uma frase do que o produto faz.
2. A base e as referências usadas, cada uma com o que se aproveitou dela, e o resumo do relatório em três números (por exemplo, "fichas 34 de 34, 12 testes passando, 6 skills de revisão").
3. As decisões tomadas sem a pessoa, cada uma com a alternativa ("escolhi a agenda em colunas; a lista por dia está pronta para trocar").
4. Onde personalizar, apontando o `CONTEUDO.md` e a tabela do README.
5. O que só um aparelho de verdade confirma: zoom, notch, gestos e velocidade.
6. O menu do dono do produto (`SKILL.md`, "O ciclo do produto"): de 2 a 4 próximos passos, cada um com o que ganha e o que custa, e a sua recomendação. Normalmente: refinar algo, colocar em uso (com o caminho provável), integrar o serviço que o produto pede ou compartilhar.
