-- Camada de dados na nuvem, caminho Postgres (Supabase, Neon) e PGlite para testar no computador.
-- O formato é o do kit: uma linha por item, com o conteúdo em JSON, e o histórico ao lado.
-- Parte 1 roda em qualquer Postgres. A parte 2 é só do Supabase: login e regras por linha (RLS).

-- ===== Parte 1: tabelas =====
create table if not exists itens (
  dono uuid not null,                      -- quem é dono do item (no Supabase, o usuário logado)
  colecao text not null,                   -- 'clientes', 'pedidos'… (as coleções de src/conteudo.ts)
  id text not null,
  doc jsonb not null,                      -- o item inteiro, como o app guarda
  atualizado_em timestamptz not null default now(),
  apagado_em timestamptz,                  -- preenchido = está na lixeira
  primary key (dono, colecao, id)
);

create table if not exists historico (
  dono uuid not null,
  id text not null,
  quando timestamptz not null default now(),
  colecao text not null,
  item_id text not null,
  acao text not null,                      -- criou, alterou, apagou, restaurou, apagou de vez…
  titulo text not null,
  mudancas jsonb not null default '[]',    -- [{ "campo", "de", "para" }]
  primary key (dono, id)
);

create index if not exists itens_ativos on itens (dono, colecao) where apagado_em is null;
create index if not exists historico_recente on historico (dono, quando desc);

-- ===== Parte 2: só no Supabase =====
-- Sem isto, a chave pública do app lê e muda as tabelas inteiras.
alter table itens alter column dono set default auth.uid();
alter table historico alter column dono set default auth.uid();

alter table itens enable row level security;
alter table historico enable row level security;

drop policy if exists "cada pessoa só vê os próprios itens" on itens;
create policy "cada pessoa só vê os próprios itens" on itens
  for all to authenticated
  using (dono = (select auth.uid())) with check (dono = (select auth.uid()));

drop policy if exists "cada pessoa só vê o próprio histórico" on historico;
create policy "cada pessoa só vê o próprio histórico" on historico
  for all to authenticated
  using (dono = (select auth.uid())) with check (dono = (select auth.uid()));

revoke all on itens, historico from anon;
grant select, insert, update, delete on itens, historico to authenticated;
