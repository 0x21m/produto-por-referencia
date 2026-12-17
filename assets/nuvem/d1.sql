-- Camada de dados na nuvem, caminho Cloudflare D1 (SQLite) e Turso.
-- O formato é o do kit: uma linha por item, com o conteúdo em JSON, e o histórico ao lado.
-- Aplicar: npx wrangler d1 execute <banco> --remote --file assets/nuvem/d1.sql
-- No D1 o banco só é alcançado pelo Worker: quem vê o quê é conferido no código do Worker,
-- com o e-mail que o Cloudflare Access entrega (dono). Para um app de uma pessoa ou de um time, dono fica ''.

CREATE TABLE IF NOT EXISTS itens (
  dono TEXT NOT NULL DEFAULT '',
  colecao TEXT NOT NULL,
  id TEXT NOT NULL,
  doc TEXT NOT NULL CHECK (json_valid(doc)),
  atualizado_em TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  apagado_em TEXT,
  PRIMARY KEY (dono, colecao, id)
);

CREATE TABLE IF NOT EXISTS historico (
  dono TEXT NOT NULL DEFAULT '',
  id TEXT NOT NULL,
  quando TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  colecao TEXT NOT NULL,
  item_id TEXT NOT NULL,
  acao TEXT NOT NULL,
  titulo TEXT NOT NULL,
  mudancas TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(mudancas)),
  PRIMARY KEY (dono, id)
);

CREATE INDEX IF NOT EXISTS itens_ativos ON itens (dono, colecao) WHERE apagado_em IS NULL;
CREATE INDEX IF NOT EXISTS historico_recente ON historico (dono, quando DESC);

-- Contador de versão: toda escrita soma 1; o app confere só este número para saber se precisa reler.
CREATE TABLE IF NOT EXISTS meta (chave TEXT PRIMARY KEY, valor INTEGER NOT NULL);
INSERT OR IGNORE INTO meta (chave, valor) VALUES ('rev', 0);
