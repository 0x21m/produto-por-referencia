/**
 * Camada de dados do Arara. Toda leitura e escrita do app passa por aqui.
 * Hoje guarda no navegador (localStorage). Na publicação, outra versão deste arquivo
 * com as mesmas funções conversa com um Worker do Cloudflare + D1, e nenhuma tela muda.
 */
import type { Base, Colecoes, Mudanca, NomeColecao, RegistroHistorico, TipoHistorico } from './tipos'
import { dadosDeExemplo } from '@/conteudo'

export const CHAVE = 'arara:dados:v1'
export const FORMATO_BACKUP = 'arara-backup'
const VERSAO = 1

type Banco = {
  versao: number
  colecoes: { [K in NomeColecao]: Colecoes[K][] }
  historico: RegistroHistorico[]
}

export type EstadoSalvamento = { estado: 'salvo' | 'erro'; quando: number; erro?: string }

let banco: Banco | null = null
let salvamento: EstadoSalvamento = { estado: 'salvo', quando: Date.now() }
const ouvintes = new Set<() => void>()

const vazio = (): Banco => ({ versao: VERSAO, colecoes: { produtos: [], movimentacoes: [], fornecedores: [], loja: [] }, historico: [] })
export const novoId = (prefixo = '') => `${prefixo}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`

function armazenamento(): Storage | null {
  try { return globalThis.localStorage ?? null } catch { return null }
}

/** Lê o que está guardado; se não há nada, entra com os dados de exemplo (só no primeiro uso). */
function abrir(): Banco {
  if (banco) return banco
  const texto = armazenamento()?.getItem(CHAVE)
  if (texto) {
    try {
      banco = migrar(JSON.parse(texto))
      return banco
    } catch {
      // guardado corrompido: não apaga; guarda uma cópia e recomeça com o exemplo
      armazenamento()?.setItem(`${CHAVE}:corrompido:${Date.now()}`, texto)
    }
  }
  const ex = dadosDeExemplo(Date.now())
  banco = { ...vazio(), colecoes: { ...vazio().colecoes, ...ex.colecoes }, historico: ex.historico }
  persistir()
  return banco
}

/** Versões antigas do formato viram a atual sem perder nada. */
function migrar(b: Partial<Banco> & { versao?: number }): Banco {
  const base = vazio()
  return {
    versao: VERSAO,
    colecoes: { ...base.colecoes, ...(b.colecoes ?? {}) },
    historico: b.historico ?? [],
  }
}

function persistir() {
  try {
    armazenamento()?.setItem(CHAVE, JSON.stringify(banco))
    salvamento = { estado: 'salvo', quando: Date.now() }
  } catch (e) {
    salvamento = { estado: 'erro', quando: Date.now(), erro: e instanceof Error ? e.message : String(e) }
  }
  ouvintes.forEach((f) => f())
}

export const estadoSalvamento = () => salvamento
/** "Não salvou: tentar de novo" chama esta. */
export async function tentarSalvarDeNovo() { abrir(); persistir(); return salvamento }

function registrar(r: Omit<RegistroHistorico, 'id' | 'quando'> & { quando?: number }) {
  abrir().historico.unshift({ id: novoId('h'), quando: r.quando ?? Date.now(), ...r })
}

const nomeDe = (item: object) =>
  ('nome' in item && typeof item.nome === 'string' ? item.nome : 'produtoNome' in item ? String(item.produtoNome) : 'item')

function diferencas(antes: Record<string, unknown>, depois: Record<string, unknown>): Mudanca[] {
  const ignorar = new Set(['atualizadoEm', 'criadoEm', 'apagadoEm', 'id'])
  const out: Mudanca[] = []
  for (const campo of new Set([...Object.keys(antes), ...Object.keys(depois)])) {
    if (ignorar.has(campo)) continue
    const a = antes[campo], d = depois[campo]
    if (campo === 'estoque' && a && d && typeof a === 'object' && typeof d === 'object') {
      const ea = a as Record<string, number>, ed = d as Record<string, number>
      for (const k of new Set([...Object.keys(ea), ...Object.keys(ed)])) {
        if ((ea[k] ?? 0) !== (ed[k] ?? 0)) out.push({ campo: `estoque ${k.replace('|', ' · ')}`, de: ea[k] ?? 0, para: ed[k] ?? 0 })
      }
      continue
    }
    if (JSON.stringify(a) !== JSON.stringify(d)) {
      const txt = (v: unknown) => (typeof v === 'number' || typeof v === 'string' ? v : Array.isArray(v) ? v.map((x) => (typeof x === 'object' && x && 'nome' in x ? x.nome : x)).join(', ') : JSON.stringify(v ?? ''))
      out.push({ campo, de: txt(a), para: txt(d) })
    }
  }
  return out
}

type Opcoes = {
  /** texto da linha do histórico; sem ele, a camada escreve um */
  resumo?: string
  tipo?: TipoHistorico
  /** não registra no histórico (usado quando outra escrita da mesma ação já registra) */
  silencioso?: boolean
  pessoa?: string
  canal?: RegistroHistorico['canal']
  valor?: number
  qtd?: number
}

const atraso = (ms: number) => new Promise((r) => setTimeout(r, ms))
let primeiraLeitura = true

// ---------- interface pública ----------

/** Itens ativos (os da lixeira ficam fora). */
export async function listar<K extends NomeColecao>(colecao: K): Promise<Colecoes[K][]> {
  // shortcut: atraso só na primeira leitura, para os esqueletos aparecerem como aparecerão com o banco na nuvem
  if (primeiraLeitura) { primeiraLeitura = false; await atraso(250) }
  return (abrir().colecoes[colecao] as Colecoes[K][]).filter((i) => !i.apagadoEm)
}

export async function listarLixeira<K extends NomeColecao>(colecao: K): Promise<Colecoes[K][]> {
  return (abrir().colecoes[colecao] as Colecoes[K][])
    .filter((i) => i.apagadoEm)
    .sort((a, b) => (b.apagadoEm ?? 0) - (a.apagadoEm ?? 0))
}

export async function obter<K extends NomeColecao>(colecao: K, id: string): Promise<Colecoes[K] | undefined> {
  return (abrir().colecoes[colecao] as Colecoes[K][]).find((i) => i.id === id)
}

/** Cria ou atualiza; registra no histórico o que mudou, de qual valor para qual. */
export async function salvar<K extends NomeColecao>(colecao: K, item: Colecoes[K], op: Opcoes = {}): Promise<Colecoes[K]> {
  const lista = abrir().colecoes[colecao] as Colecoes[K][]
  const agora = Date.now()
  const i = lista.findIndex((x) => x.id === item.id)
  const anterior = i >= 0 ? lista[i] : undefined
  const novo = { ...item, criadoEm: anterior?.criadoEm ?? item.criadoEm ?? agora, atualizadoEm: agora } as Colecoes[K]
  if (i >= 0) lista[i] = novo
  else lista.unshift(novo)
  if (!op.silencioso) {
    const mudancas = anterior ? diferencas(anterior as unknown as Record<string, unknown>, novo as unknown as Record<string, unknown>) : []
    registrar({
      colecao, itemId: novo.id,
      tipo: op.tipo ?? (anterior ? 'editou' : 'criou'),
      resumo: op.resumo ?? `${anterior ? 'Editou' : 'Criou'} ${nomeDe(novo)}`,
      mudancas, pessoa: op.pessoa, canal: op.canal, valor: op.valor, qtd: op.qtd,
    })
  }
  persistir()
  return novo
}

/** Manda para a lixeira (marca apagadoEm). */
export async function apagar(colecao: NomeColecao, id: string, op: Opcoes = {}) {
  const item = abrir().colecoes[colecao].find((x) => x.id === id) as Base | undefined
  if (!item || item.apagadoEm) return
  item.apagadoEm = Date.now()
  if (!op.silencioso) registrar({ colecao, itemId: id, tipo: 'lixeira', resumo: op.resumo ?? `Mandou ${nomeDe(item)} para a lixeira`, mudancas: [], pessoa: op.pessoa })
  persistir()
}

export async function restaurar(colecao: NomeColecao, id: string, op: Opcoes = {}) {
  const item = abrir().colecoes[colecao].find((x) => x.id === id) as Base | undefined
  if (!item || !item.apagadoEm) return
  delete item.apagadoEm
  item.atualizadoEm = Date.now()
  if (!op.silencioso) registrar({ colecao, itemId: id, tipo: 'restaurou', resumo: op.resumo ?? `Restaurou ${nomeDe(item)} da lixeira`, mudancas: [], pessoa: op.pessoa })
  persistir()
}

export async function apagarDeVez(colecao: NomeColecao, id: string, op: Opcoes = {}) {
  const b = abrir()
  const lista = b.colecoes[colecao] as Base[]
  const i = lista.findIndex((x) => x.id === id)
  if (i < 0) return
  const [item] = lista.splice(i, 1)
  if (!op.silencioso) registrar({ colecao, itemId: id, tipo: 'apagou-de-vez', resumo: op.resumo ?? `Apagou de vez ${nomeDe(item)}`, mudancas: [], pessoa: op.pessoa })
  persistir()
}

/** O que mudou, quando, de qual valor para qual. Mais recente primeiro. */
export async function historico(filtro?: { itemId?: string; colecao?: NomeColecao; limite?: number }) {
  let l = abrir().historico
  if (filtro?.itemId) l = l.filter((h) => h.itemId === filtro.itemId)
  if (filtro?.colecao) l = l.filter((h) => h.colecao === filtro.colecao)
  return l.slice(0, filtro?.limite ?? l.length)
}

/** Texto do backup: um JSON com cara própria, para o app reconhecer o que é dele. */
export async function exportar() {
  const b = abrir()
  return JSON.stringify({ formato: FORMATO_BACKUP, versao: VERSAO, exportadoEm: new Date().toISOString(), colecoes: b.colecoes, historico: b.historico }, null, 2)
}

export type ResultadoImportacao = { novos: number; atualizados: number; mantidos: number }

/** Junta o backup ao que existe. Nunca apaga. No mesmo id, vence o atualizado por último. */
export async function importar(texto: string): Promise<ResultadoImportacao> {
  let dados: unknown
  try {
    dados = JSON.parse(texto.replace(/^﻿/, '').trim())
  } catch {
    throw new Error('Este arquivo não é um backup válido: o texto não está no formato JSON.')
  }
  const d = dados as { formato?: string; colecoes?: Partial<Banco['colecoes']>; historico?: RegistroHistorico[] }
  if (!d || typeof d !== 'object' || d.formato !== FORMATO_BACKUP) {
    throw new Error('Este arquivo não é um backup do Arara. Exporte de novo pelo app e tente outra vez.')
  }
  const b = abrir()
  const r: ResultadoImportacao = { novos: 0, atualizados: 0, mantidos: 0 }
  for (const nome of Object.keys(b.colecoes) as NomeColecao[]) {
    const atuais = b.colecoes[nome] as Base[]
    for (const item of (d.colecoes?.[nome] ?? []) as Base[]) {
      if (!item || typeof item.id !== 'string') continue
      const i = atuais.findIndex((x) => x.id === item.id)
      if (i < 0) { atuais.push(item); r.novos++ }
      else if ((item.atualizadoEm ?? 0) > (atuais[i].atualizadoEm ?? 0)) { atuais[i] = item; r.atualizados++ }
      else r.mantidos++
    }
  }
  const ids = new Set(b.historico.map((h) => h.id))
  for (const h of d.historico ?? []) if (h && !ids.has(h.id)) b.historico.push(h)
  b.historico.sort((x, y) => y.quando - x.quando)
  registrar({ colecao: 'backup', itemId: 'backup', tipo: 'importou', resumo: `Importou um backup: ${r.novos} novos, ${r.atualizados} atualizados`, mudancas: [] })
  persistir()
  return r
}

/** Apaga tudo (dados de exemplo inclusive) para começar de verdade. Guarda a loja. */
export async function recomecar() {
  const b = abrir()
  const loja = b.colecoes.loja
  banco = vazio()
  banco.colecoes.loja = loja.map((l) => ({ ...l, boasVindasFechada: false, atualizadoEm: Date.now() }))
  registrar({ colecao: 'backup', itemId: 'tudo', tipo: 'apagou-de-vez', resumo: 'Apagou os dados de exemplo para começar do zero', mudancas: [] })
  persistir()
}

/** Avisa as telas quando algo muda (nesta aba ou em outra). */
export function assinar(aoMudar: () => void) {
  ouvintes.add(aoMudar)
  const deOutraAba = (e: StorageEvent) => { if (e.key === CHAVE) { banco = null; aoMudar() } }
  globalThis.addEventListener?.('storage', deOutraAba)
  return () => { ouvintes.delete(aoMudar); globalThis.removeEventListener?.('storage', deOutraAba) }
}

/** Só para os testes: esquece o que está em memória. */
export function _reiniciarMemoria() { banco = null; primeiraLeitura = false }
