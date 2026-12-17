# Fase 5: compartilhar

O produto vira um pacote que outra pessoa usa e repete sem precisar de quem o fez: um repositório no GitHub com o tutorial, a licença e, se for o caso, o pacote pronto. É o que torna o trabalho ensinável e replicável.

## As palavras

- **Git:** guarda o histórico de cada versão do projeto, como um "salvar como" com data e motivo.
- **Commit:** uma versão guardada, com uma frase do que mudou.
- **GitHub:** um site que guarda os projetos com Git. Pode ser **privado**, só para quem a pessoa convidar, ou **público**, para qualquer um.
- **README:** a primeira página do repositório. É o tutorial.
- **Licença:** diz o que os outros podem fazer com o projeto. A MIT permite usar, adaptar e compartilhar, mantendo o aviso.
- **Release:** uma versão pronta para baixar, com arquivos anexos (o app pronto, uma skill).

## O passo a passo

1. **Conferir a privacidade antes de qualquer envio:**
   - nenhum dado real de terceiros;
   - nenhuma chave: procure por `key`, `secret`, `token` e `.env`;
   - os prints só com dados inventados;
   - nenhum id de conta pessoal da pessoa.

   O que não deve ir vai para o `.gitignore` antes do primeiro commit.
2. **Arquivos do pacote:**
   - `README.md` em formato de tutorial (`assets/readme-modelo.md`), com os prints em `docs/prints/`;
   - `LICENSE`: pergunte se é aberto (MIT por padrão) ou fechado; num repositório privado, ela pode ficar de fora;
   - `.gitignore`, com `node_modules`, `dist`, `.env`, `.wrangler` e os dados reais;
   - `.env.exemplo`, se houver variáveis;
   - `CLAUDE.md`, para quem continuar com a IA de onde parou.
3. **Git:**
   - `git init`;
   - pergunte com qual conta do GitHub os commits saem;
   - configure o nome e o e-mail só neste repositório (`git config user.email`), sem mexer na configuração geral do computador.
4. **Criar o repositório** com `gh repo create --private`. Na primeira vez, a pessoa entra com `gh auth login`. **Privado por padrão.** Tornar público é uma trava: só quando a pessoa pedir, depois da conferência do passo 1.
5. **Conferir no GitHub:**
   - o README abre com as imagens;
   - os links internos funcionam;
   - os comandos do tutorial rodam numa pasta nova, baixada do GitHub.
6. **Release, quando há algo pronto para baixar:** o app compilado, ou o `.skill`, quando o produto também é uma skill, como o Prospect.

## Para quem recebe

O README diz como cada um começa:
- **Usar:** pelo artefato, pelo computador ou pela nuvem, como em "Como usar".
- **Fazer o seu:** pelo botão **Use this template** ou **Fork** do GitHub, ou por **Code › Download ZIP**. Em seguida, abra a pasta no Claude e peça "personaliza este app para mim": o `CLAUDE.md` e o `CONTEUDO.md` guiam a IA.

## Pronto quando

- o repositório existe, privado ou público por decisão da pessoa;
- a conferência de privacidade passou;
- o README funciona para alguém que nunca viu o projeto: o tutorial foi seguido do zero numa pasta nova;
- a fase fecha com o menu do dono do produto.
