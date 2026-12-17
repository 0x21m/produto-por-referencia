# Bancos de dados: o que ensinar e como escolher

Use esta página para explicar à pessoa, com as palavras dela, onde os dados vão morar. Mostre a tabela do Cloudflare e do Supabase sempre que ela estiver escolhendo entre os dois.

**Os números mudam.** Os desta página foram conferidos na documentação oficial em dezembro de 2026. Antes de ensinar, confira de novo:
- Cloudflare: o conector do Cloudflare (`docs`) ou a página de preços dos Workers;
- Supabase: o conector do Supabase (`search_docs`) ou a página de cobrança.

## Primeiro, as palavras

- **Banco de dados:** onde o app guarda o que a pessoa cria (clientes, pedidos, anotações), para não sumir ao fechar.
- **No navegador:** os dados ficam só naquele aparelho e naquele navegador. Limpar o navegador apaga tudo, por isso o app tem backup.
- **Na nuvem:** os dados ficam num servidor. Qualquer aparelho com acesso vê os mesmos dados.
- **SQLite:** um banco que é um arquivo só. É simples, rápido e não precisa de servidor próprio. O D1 do Cloudflare é um SQLite.
- **Postgres:** um banco-servidor completo, com usuários e permissões próprios, regras por linha, mais tipos de dado e extensões. O Supabase é um Postgres.
- **PGlite:** um Postgres que roda dentro do navegador ou do computador, sem servidor. Serve para testar no computador exatamente o que vai rodar no Supabase.

## Cloudflare × Supabase

| | **Cloudflare** (Workers + D1) | **Supabase** |
|---|---|---|
| **O que é** | Uma plataforma que põe o app no ar: hospeda o site, roda o servidor (Worker) e guarda os dados (D1) | Um banco Postgres com tudo em volta: login de usuários, arquivos, funções e tempo real |
| **Banco** | D1, que é SQLite | Postgres |
| **Hospeda o site?** | Sim | Não. O site vai para o Cloudflare, a Hostinger ou o GitHub Pages |
| **Como o app chega aos dados** | Só pelo código do Worker. O banco não tem porta aberta para a internet | O navegador fala direto com o banco, com uma chave pública. Quem protege são as regras por linha (RLS) |
| **Login** | O Access, por código no e-mail, para você e um time de até 50 pessoas. Contas para o público, você monta no Worker | Pronto: e-mail, link mágico, Google e outros, até 50 mil usuários ativos por mês no grátis |
| **"Cada um só vê o que é seu"** | Você escreve no código do Worker ("só devolve os itens deste usuário") | Regras dentro do próprio banco: "cada pessoa só vê as próprias linhas" |
| **O erro mais comum** | Esquecer de conferir o usuário numa rota do Worker | Esquecer o RLS numa tabela: com a chave pública, qualquer pessoa lê e muda a tabela inteira. Uma tabela criada por SQL vem sem RLS até você ligar |
| **Tempo real** | Não vem pronto. O app confere de tempos em tempos, por exemplo a cada 15 s, um contador de versão | Vem pronto |
| **Plano grátis** | 100 mil acessos por dia, 5 GB de banco no total, 5 milhões de linhas lidas e 100 mil escritas por dia, 10 bancos. Não pausa | 2 projetos, 500 MB de banco por projeto, 1 GB de arquivos. **Pausa** o projeto depois de uma semana com pouco uso (volta pelo painel) |
| **Backup** | O D1 volta a um momento anterior (Time Travel); o app tem o seu próprio backup | No grátis, não há backup para baixar: use o backup do app |
| **Levar para outro lugar** | Exporta SQLite | É Postgres padrão: vai para qualquer Postgres (Neon, um servidor próprio) |
| **Combina com o PGlite** | Quase: o SQL tem pequenas diferenças | Sim, é o mesmo SQL |
| **Conector para a IA** | MCP do Cloudflare e skills do Wrangler e dos Workers | MCP do Supabase e as skills oficiais (`npx skills add supabase/agent-skills`) |
| **Melhor para** | Uma ferramenta sua ou de um time pequeno, tudo num lugar só, grátis e sem pausar | Um app com contas de clientes ou aberto ao público, e quem quer Postgres |

### "O Supabase é mais seguro?"

Nenhum dos dois é mais seguro por natureza: a segurança vem de **quem consegue chegar até o banco** e **do que cada um pode ver**.
- **O Supabase** tem mais ferramentas de segurança prontas (login, regras por linha, papéis, avisos de segurança no painel). Em troca, deixa a porta mais aberta, porque o navegador fala direto com o banco. Uma regra esquecida expõe a tabela.
- **O D1** já vem fechado: só o seu código chega nele. Em troca, a regra de quem vê o quê é você quem escreve e testa.

Para dado sensível (dinheiro, saúde, documentos), os dois servem, desde que haja login e um teste de verdade: entre com uma segunda conta e confira que ela não vê os dados da primeira.

## Outras opções

| Opção | O que é | Grátis? | Quando faz sentido |
|---|---|---|---|
| **No navegador** (localStorage ou PGlite) | Os dados ficam no aparelho | Sim | Um app só seu, num aparelho só; o protótipo |
| **Artefato do Claude** | O banco do próprio artefato, na conta do Claude | No plano do Claude | Mostrar e usar sem configurar nada |
| **Neon** | Postgres na nuvem, sem login nem API prontos | Tem plano grátis | Quem quer só o Postgres, com o servidor no Cloudflare |
| **Turso** | SQLite na nuvem | Tem plano grátis | Parecido com o D1, fora do Cloudflare |
| **Firebase** (Firestore) | Banco de documentos do Google, com login e regras de segurança | Tem plano grátis | Quem já usa Google. Não é SQL: sai do caminho Postgres e PGlite |
| **Hostinger** | Hospedagem com MySQL incluído | Plano pago | Quem já tem hospedagem e domínio lá |
| **GitHub Pages** | Hospeda só o site, sem banco | Sim | Landing page ou site sem dados |

## Como o método mantém a troca fácil

- **Uma camada só:** toda leitura e escrita passa pela camada de dados (`src/lib/dados.ts`). Trocar de banco é trocar essa camada; as telas não mudam.
- **O mesmo formato:** o formato dos dados é o mesmo do kit, uma linha por item, com o conteúdo em JSON, e uma tabela de histórico.
  - `assets/nuvem/postgres.sql`: Supabase, Neon e PGlite;
  - `assets/nuvem/d1.sql`: Cloudflare D1 e Turso.
- **Testar antes:** os testes da camada de dados rodam antes de qualquer conta, no PGlite para o caminho Postgres e no `wrangler dev` para o D1.
