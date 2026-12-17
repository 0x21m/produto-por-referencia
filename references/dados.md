# Camada de dados

Uma camada só, em `src/lib/dados.ts`, por onde passa toda leitura e escrita. Ela dá três coisas:
- as telas não sabem onde os dados moram;
- o banco da nuvem entra depois, na etapa de publicação, trocando só este arquivo;
- o mesmo backup serve no artefato, no computador da pessoa (localhost) e no Cloudflare.

## A interface

Todas as funções são assíncronas desde o primeiro dia, para que a troca pelo banco da nuvem (que responde pela rede) não mude nenhuma tela.

```ts
listar(colecao)                 // itens ativos; os da lixeira ficam fora
listarLixeira(colecao)
salvar(colecao, item)           // cria ou atualiza; registra no histórico
apagar(colecao, id)             // manda para a lixeira (marca apagadoEm)
restaurar(colecao, id)
apagarDeVez(colecao, id)
historico(filtro?)              // o que mudou, quando, de qual valor para qual
exportar()                      // texto do backup
importar(texto)                 // junta ao que existe; nunca apaga
assinar(aoMudar)                // avisa as telas quando algo muda
```

Cada item tem `id`, `criadoEm`, `atualizadoEm` e, na lixeira, `apagadoEm`. O Desfazer de cada ação é a ação inversa, também pela camada: assim ele fica no histórico.

## Onde guarda

- **Agora:** no `localStorage` do navegador, numa chave com o nome do app e um número de versão. Se a versão mudar, migre os dados antigos em vez de apagá-los.
- **No artefato:** confira se os dados sobrevivem ao recarregar. Se não sobreviverem, o app abre de novo com os dados de exemplo e o backup é o jeito de guardar. Diga isso na entrega. Para guardar entre visitas, existe o banco do artefato: chame `describe_capabilities` do conector de artefatos e escreva uma segunda versão da camada.
- **Depois (publicação):** um Worker do Cloudflare com banco D1 responde às mesmas funções pela rede. É outra versão deste arquivo, com as mesmas funções.

## Dados de exemplo

- Ficam em `src/conteudo.ts` e entram só no primeiro uso, quando ainda não há nada guardado. Recarregar nunca duplica.
- Seguem `cara-de-real.md`: verossímeis, com todos os estados, a lixeira e o histórico preenchidos.
- A opção "Apagar dados de exemplo" (com confirmação) limpa tudo para a pessoa começar de verdade.

## Backup

Um JSON só, com cara própria, para o app reconhecer o que é dele:

```json
{ "formato": "<nome-do-app>-backup", "versao": 1, "exportadoEm": "…", "colecoes": { "…": [] } }
```

- **Importar junta, nunca apaga:**
  - item novo entra;
  - para o mesmo `id`, vence o de `atualizadoEm` mais recente;
  - um item que só existe na base atual continua lá.
- **Importar recusa** arquivo com outro `formato` ou com JSON inválido, dizendo o motivo, sem mexer em nada. Tire o BOM do começo do texto antes de ler, porque arquivos salvos no Windows às vezes trazem esse caractere invisível.
- **No artefato, baixar arquivo é bloqueado:** exportar oferece "Copiar backup"; importar aceita arquivo ou texto colado.

## Teste

Um teste unitário cobre:
- exportar e importar de volta (sai igual);
- importar não apagar nada;
- vencer o item mais recente;
- recusar outro formato;
- apagar, restaurar e o histórico registrar os dois.
