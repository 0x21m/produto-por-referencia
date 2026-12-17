// Confere os dois esquemas sem conta nenhuma, no computador:
// - postgres.sql no PGlite, imitando o Supabase (usuário logado e regras por linha);
// - d1.sql no SQLite do próprio Node (o mesmo motor do D1).
// Uso: npm i -D @electric-sql/pglite  e depois  node testar.mjs  (Node 22.13 ou mais novo)
import { readFileSync } from 'node:fs'
import { DatabaseSync } from 'node:sqlite'
import assert from 'node:assert/strict'
import { PGlite } from '@electric-sql/pglite'

const aqui = (f) => new URL(f, import.meta.url)

/* ---------- Postgres com as regras do Supabase ---------- */
const pg = new PGlite()
// O que o Supabase já tem: os papéis e a função que diz quem está logado.
await pg.exec(`
  create role anon; create role authenticated;
  create schema auth; grant usage on schema auth to anon, authenticated;
  create function auth.uid() returns uuid language sql stable as
    $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
  grant usage on schema public to anon, authenticated;
`)
const sql = readFileSync(aqui('./postgres.sql'), 'utf8')
await pg.exec(sql)
await pg.exec(sql) // rodar de novo não pode quebrar

const ANA = '11111111-1111-1111-1111-111111111111'
const BIA = '22222222-2222-2222-2222-222222222222'
async function como(usuario, consulta, params) {
  await pg.exec(usuario ? `set role authenticated; select set_config('request.jwt.claim.sub', '${usuario}', false);` : `set role anon;`)
  try {
    return await pg.query(consulta, params)
  } finally {
    await pg.exec('reset role')
  }
}

await como(ANA, `insert into itens (colecao, id, doc) values ('clientes', 'c1', '{"nome":"Cliente da Ana"}')`)
assert.equal((await como(ANA, `select * from itens`)).rows.length, 1, 'a Ana vê o próprio item')
assert.equal((await como(ANA, `select dono from itens`)).rows[0].dono, ANA, 'o dono é preenchido sozinho')
assert.equal((await como(BIA, `select * from itens`)).rows.length, 0, 'a Bia não vê o item da Ana')
await assert.rejects(como(BIA, `insert into itens (dono, colecao, id, doc) values ($1, 'clientes', 'c2', '{}')`, [ANA]), 'a Bia não grava em nome da Ana')
assert.equal((await como(BIA, `update itens set doc = '{}' where id = 'c1'`)).affectedRows ?? 0, 0, 'a Bia não muda o item da Ana')
await assert.rejects(como(null, `select * from itens`), 'sem login, nada')
await como(ANA, `insert into historico (id, colecao, item_id, acao, titulo, mudancas) values ('h1', 'clientes', 'c1', 'alterou', 'Cliente', '[{"campo":"Nome","de":"A","para":"B"}]')`)
assert.equal((await como(BIA, `select * from historico`)).rows.length, 0, 'o histórico também é separado')
console.log('postgres.sql: ok (tabelas, dono automático, regras por linha, sem login nada)')

/* ---------- D1 (SQLite) ---------- */
const d1 = new DatabaseSync(':memory:')
const ddl = readFileSync(aqui('./d1.sql'), 'utf8')
d1.exec(ddl)
d1.exec(ddl) // rodar de novo não pode quebrar
d1.prepare(`insert into itens (colecao, id, doc) values ('clientes', 'c1', ?)`).run(JSON.stringify({ nome: 'Ana' }))
assert.throws(() => d1.prepare(`insert into itens (colecao, id, doc) values ('clientes', 'c2', 'não é json')`).run(), 'JSON quebrado é recusado')
assert.equal(d1.prepare(`select json_extract(doc, '$.nome') as nome from itens`).get().nome, 'Ana')
assert.equal(d1.prepare(`select valor from meta where chave = 'rev'`).get().valor, 0)
assert.match(d1.prepare(`select atualizado_em from itens`).get().atualizado_em, /^\d{4}-\d\d-\d\dT.*Z$/)
console.log('d1.sql: ok (tabelas, JSON validado, contador de versão)')
