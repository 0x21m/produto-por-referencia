# Fase 3: colocar em uso

O produto sai do protótipo e passa a ser usado de verdade. A pessoa escolhe o caminho; você explica, prepara, faz e confere. O que só ela pode fazer (entrar nas contas, aceitar termos, liberar e-mails) vira um passo a passo numerado, com onde clicar. Use `bancos.md` para ensinar as diferenças.

## 1. Escolha guiada

Faça de uma vez estas perguntas, em palavras simples:
1. **Quem vai usar?** Só você, você e um time pequeno, ou clientes e o público?
2. **Onde?** Só neste computador, ou no celular e no computador?
3. **Cada pessoa precisa de conta própria, com dados só dela?**
4. **Há dado sensível?** Dinheiro, saúde, documentos ou dados de outras pessoas.

| Se a resposta é… | Caminho | Banco | Entrada |
|---|---|---|---|
| Só mostrar ou testar | Artefato do Claude (já existe desde a fase 1) | O do artefato | A conta do Claude |
| Só você, neste computador | Computador (localhost) | No navegador | Nenhuma |
| Você ou um time pequeno, em vários aparelhos | Cloudflare | D1 | Access: código no e-mail, sem senha |
| Clientes ou público, cada um com os seus dados | Supabase, com o site no Cloudflare | Postgres do Supabase | Supabase Auth: link mágico no e-mail |

Recomende um caminho e mostre a tabela do Cloudflare e do Supabase de `bancos.md` quando a escolha for entre os dois. A pessoa decide.

## 2. As três formas, sempre

Todo produto fica documentado para rodar em três formas: artefato, computador e nuvem. Isso vale mesmo quando a pessoa escolhe só uma. Assim, quem recebe a ferramenta escolhe a sua.

## 3. Preparar o ambiente

Confira você o que der e peça à pessoa só o resto:
- [ ] **Node.js LTS** e **Git** instalados (`node -v`, `git --version`). Se faltar, dê o link de nodejs.org e o passo a passo do instalador.
- [ ] **Conta no serviço:** quem cria é a pessoa (Cloudflare ou Supabase). Explique em uma linha o que é e que o plano grátis basta.
- [ ] **Conector (MCP) do serviço ligado no Claude.** Com ele, você cria o banco, roda o SQL e publica sem a pessoa digitar comandos. Ela adiciona o conector nas configurações do Claude e autoriza com a conta que criou.
  - Confira a conta com o próprio conector (por exemplo, `whoami` no Cloudflare). Se o computador estiver logado em outra conta, como a do trabalho, não troque: use o conector da conta da pessoa.
  - **Sem conector:** use a linha de comando (`npx wrangler login`, `npx supabase login`). O login abre no navegador, e quem entra é a pessoa.
- [ ] **Skills oficiais do serviço,** quando existirem: ofereça-as. Exemplos: as do Wrangler e dos Workers; `npx skills add supabase/agent-skills`. A `find-skills` acha outras.

## 4. Trocar a camada de dados

- Escreva a versão na nuvem de `src/lib/dados.ts`, com as mesmas funções: `listar`, `salvar`, `apagar`, `restaurar`, `apagarDeVez`, `historico`, `exportar`, `importar` e `assinar`. As telas não mudam.
- **Formato:** uma linha por item, com o conteúdo em JSON, e uma tabela de histórico:
  - `assets/nuvem/postgres.sql` para o Supabase;
  - `assets/nuvem/d1.sql` para o Cloudflare.
- **Teste antes de qualquer conta:** os mesmos testes da camada de dados, no PGlite (caminho Postgres) ou no `wrangler dev` com o D1 local.
- **Escolha de build:** o build da nuvem usa a camada da nuvem; o desenvolvimento e o artefato continuam como estão. Uma variável de build decide, por exemplo `VITE_BACKEND=cloud` num `.env.cloud`, lida em `import.meta.env` e usada por `vite build --mode cloud`.
- **As peças do caminho Cloudflare:**
  - **`worker/index.ts`:** um Worker só entrega os arquivos de `dist/` e responde em `/api/*`. As rotas são listar, gravar, alterar e apagar itens por coleção, mais `GET /api/rev`. Ele aceita só as coleções conhecidas.
  - **Conferência do login, no próprio Worker:** valide o token do Access (`Cf-Access-Jwt-Assertion`) com o `jose`. Use as chaves de `https://<time>.cloudflareaccess.com/cdn-cgi/access/certs` e confira o emissor e o `aud` da aplicação. Sem token válido, responda 403.
  - **Contador de versão:** toda escrita soma 1 em `meta.rev`, na mesma `batch` da escrita.
  - **No app:** releia quando o `rev` mudar. Consulte a cada 15 s com a aba visível, e também ao voltar para a aba (`visibilitychange` e `focus`). O que a própria pessoa faz aparece na hora.
  - **Alterar um item:** junte os campos no código. O `json_patch` do SQLite apaga campos `null`, como o `apagado_em` ao restaurar.
  - **`migrations/`:** o esquema de `assets/nuvem/d1.sql`, aplicado com `wrangler d1 migrations apply`.

## 5. Publicar e conferir

### Cloudflare (Worker + D1 + Access)

A ordem importa: o acesso fecha antes de os dados entrarem.
1. **Você:**
   - crie o banco D1 e aplique `d1.sql`;
   - publique com o banco vazio;
   - no `wrangler.jsonc`, ponha os arquivos de `dist/`, `run_worker_first: ["/api/*"]` e o banco com o nome `DB`.
2. **A pessoa,** no painel do Cloudflare: Worker › Settings › Domains & Routes › workers.dev › **Enable Cloudflare Access**.
   - Na primeira vez, ela escolhe o nome do time do Zero Trust, que é grátis.
   - Ela coloca na política os e-mails liberados.
3. **No Worker:** confira o token do Access (`Cf-Access-Jwt-Assertion`) com o `jose` e as chaves do time. Sem token válido, a resposta é 403, e os dados ficam fechados mesmo se alguém desligar o Access por engano.
4. **Confira:** o link aberto sem login cai na tela do Access, e a API sem token responde 403.
5. **Traga os dados,** se a pessoa quiser: o backup do artefato, pelo botão de importar.
6. **A pessoa entra** no celular e no computador, com o código do e-mail.

### Supabase (com o site no Cloudflare)

1. **A pessoa:**
   - cria o projeto, numa região próxima (São Paulo);
   - liga o conector do Supabase.
2. **Você:**
   - aplique `postgres.sql`, com o RLS ligado em toda tabela e a regra "cada pessoa só vê as próprias linhas";
   - rode os avisos de segurança (`get_advisors`) e resolva todos.
3. **O app** usa `@supabase/supabase-js` com a URL e a chave pública do projeto.
   - A chave pública pode ficar no navegador: o RLS existe para isso.
   - A chave secreta (`service_role`) nunca vai para o navegador nem para o repositório.
4. **Entrada por link mágico no e-mail,** sem senha. Ponha o endereço publicado nas URLs de redirecionamento.
5. **O site:**
   - publique o `dist/` no Cloudflare, ou na Hostinger, ou no GitHub Pages;
   - use as variáveis `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY`.
6. **Confira com duas contas de teste:** a segunda não vê nada da primeira, e sem login nada volta.
7. **Avise a pessoa:** no plano grátis, o projeto pausa depois de uma semana com pouco uso, e volta pelo painel.

### Computador

`npm run build`, depois `npx serve dist`. Os dados ficam naquele navegador; lembre a pessoa do backup.

## 6. Segredos e dados sensíveis

- **Chave secreta** (de pagamento, de banco, a `service_role`) mora só no servidor:
  - no Cloudflare, `npx wrangler secret put NOME`: a pessoa cola a chave no terminal;
  - no Supabase, nos segredos das Edge Functions.

  Ela nunca entra no código do navegador, num arquivo que vai para o Git, nem no chat.
- **`.env`** fica no `.gitignore`. Um `.env.exemplo` mostra os nomes das variáveis, sem os valores.
- **Dado sensível** só aparece atrás de login. Ele nunca entra em prints, testes ou no artefato.
- **LGPD:**
  - guarde só o necessário;
  - diga no app o que fica guardado;
  - permita apagar.
- **Backup:** o botão de backup do app continua valendo em todo caminho.

## 7. O tutorial que fica

Atualize o `README.md` (modelo em `assets/readme-modelo.md`):
- **"Como usar":** a forma escolhida, passo a passo, com prints das telas que a pessoa vai ver;
- **"Onde ficam os dados";**
- **"Problemas comuns":** a sessão venceu, o projeto pausou, os dados sumiram do navegador.

## Pronto quando

- o link abre no celular e no computador da pessoa, com os mesmos dados;
- sem login, nada aparece, nem na tela nem na API, e isso foi testado;
- no Supabase, a segunda conta de teste não vê os dados da primeira;
- os testes da camada de dados passam no banco escolhido;
- o `README.md` está atualizado e a fase fecha com o menu do dono do produto.
