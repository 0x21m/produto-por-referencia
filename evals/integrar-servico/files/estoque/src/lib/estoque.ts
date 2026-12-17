import type { ItemMov, Movimentacao, Produto, TipoMov } from './tipos'
import { DIA, inicioDoDia, normalizar } from './formato'

export const chave = (tamanho: string, cor: string) => `${tamanho}|${cor}`
export const partesChave = (k: string) => { const [tamanho, cor] = k.split('|'); return { tamanho, cor } }
/** "M · Terracota" (ou só "M" quando a peça tem uma cor). */
export function rotuloChave(p: Pick<Produto, 'cores'>, k: string) {
  const { tamanho, cor } = partesChave(k)
  return p.cores.length > 1 ? `${tamanho} · ${cor}` : tamanho
}

/** Todas as variantes da peça, na ordem da grade (cor, depois tamanho). */
export const variantes = (p: Pick<Produto, 'tamanhos' | 'cores'>) =>
  p.cores.flatMap((c) => p.tamanhos.map((t) => chave(t, c.nome)))

export const qtd = (p: Produto, k: string) => p.estoque[k] ?? 0
export const total = (p: Produto) => variantes(p).reduce((s, k) => s + qtd(p, k), 0)

export type EstadoVariante = 'esgotado' | 'baixo' | 'ok'
export const estadoVariante = (p: Produto, k: string): EstadoVariante => {
  const n = qtd(p, k)
  return n === 0 ? 'esgotado' : n <= p.minimo ? 'baixo' : 'ok'
}

export type EstadoProduto = 'esgotado' | 'baixo' | 'ok'
export function estadoProduto(p: Produto): EstadoProduto {
  if (total(p) === 0) return 'esgotado'
  return variantes(p).some((k) => estadoVariante(p, k) !== 'ok') ? 'baixo' : 'ok'
}

/** Variantes que pedem reposição (zeradas ou no mínimo), só de peças ativas. */
export const paraRepor = (produtos: Produto[]) =>
  produtos
    .filter((p) => p.status === 'ativo')
    .map((p) => ({ produto: p, chaves: variantes(p).filter((k) => estadoVariante(p, k) !== 'ok') }))
    .filter((r) => r.chaves.length > 0)
    .sort((a, b) => total(a.produto) - total(b.produto))

/** Sinal de cada tipo: venda tira, entrada e devolução põem, ajuste já vem com sinal. */
export const sinal = (tipo: TipoMov) => (tipo === 'venda' ? -1 : 1)

/**
 * Aplica uma movimentação e devolve a peça nova. Recusa (lança erro) se faltar estoque
 * ou se a variante não existir. Nunca muda a peça original.
 */
export function aplicar(p: Produto, tipo: TipoMov, itens: ItemMov[]): Produto {
  const validas = new Set(variantes(p))
  const estoque = { ...p.estoque }
  for (const { chave: k, qtd: q } of itens) {
    if (!validas.has(k)) throw new Error(`A variante ${k} não existe nesta peça.`)
    if (!Number.isInteger(q)) throw new Error('A quantidade precisa ser um número inteiro.')
    if (tipo !== 'ajuste' && q < 0) throw new Error('A quantidade não pode ser negativa.')
    const novo = (estoque[k] ?? 0) + sinal(tipo) * q
    if (novo < 0) throw new Error(`Só há ${estoque[k] ?? 0} em ${rotuloChave(p, k)}.`)
    estoque[k] = novo
  }
  return { ...p, estoque }
}

export const pecasMovidas = (itens: ItemMov[]) => itens.reduce((s, i) => s + Math.abs(i.qtd), 0)
export const valorDe = (p: Produto, tipo: TipoMov, itens: ItemMov[]) =>
  tipo === 'venda' || tipo === 'devolucao' ? pecasMovidas(itens) * p.preco : tipo === 'entrada' ? pecasMovidas(itens) * p.custo : 0

export const margem = (p: Pick<Produto, 'preco' | 'custo'>) => (p.preco > 0 ? (p.preco - p.custo) / p.preco : 0)

export function noEstoque(produtos: Produto[]) {
  let pecas = 0, custo = 0, venda = 0
  for (const p of produtos) { const t = total(p); pecas += t; custo += t * p.custo; venda += t * p.preco }
  return { pecas, custo, venda }
}

export type Periodo = 'hoje' | '7d' | '30d'
export const diasDo = (periodo: Periodo) => (periodo === 'hoje' ? 1 : periodo === '7d' ? 7 : 30)

/** Vendas do período, comparadas com o período anterior, e a série para o minigráfico. */
export function resumoVendas(movs: Movimentacao[], periodo: Periodo, agora = Date.now()) {
  const dias = diasDo(periodo)
  const fim = agora
  const inicio = inicioDoDia(agora) - (dias - 1) * DIA
  const inicioAnterior = inicio - dias * DIA
  const vendas = movs.filter((m) => m.tipo === 'venda' && !m.apagadoEm)
  const doPeriodo = vendas.filter((m) => m.criadoEm >= inicio && m.criadoEm <= fim)
  // período anterior até o mesmo ponto do dia, para "hoje" não comparar meio dia com um dia inteiro
  const anterior = vendas.filter((m) => m.criadoEm >= inicioAnterior && m.criadoEm <= fim - dias * DIA)
  const soma = (l: Movimentacao[]) => l.reduce((s, m) => s + m.valor, 0)
  const pecas = (l: Movimentacao[]) => l.reduce((s, m) => s + pecasMovidas(m.itens), 0)
  const variacao = (a: number, b: number) => (b === 0 ? (a === 0 ? 0 : 1) : (a - b) / b)

  // série: por hora (9h–20h) no dia, por dia no resto
  const baldes = periodo === 'hoje' ? 12 : dias
  const serieValor = Array<number>(baldes).fill(0)
  const seriePecas = Array<number>(baldes).fill(0)
  for (const m of doPeriodo) {
    const i = periodo === 'hoje'
      ? Math.min(11, Math.max(0, new Date(m.criadoEm).getHours() - 9))
      : Math.min(dias - 1, Math.floor((m.criadoEm - inicio) / DIA))
    serieValor[i] += m.valor
    seriePecas[i] += pecasMovidas(m.itens)
  }
  const acumulada = (s: number[]) => s.map((_, i) => s.slice(0, i + 1).reduce((a, b) => a + b, 0))

  return {
    valor: soma(doPeriodo),
    pecas: pecas(doPeriodo),
    vendas: doPeriodo.length,
    variacaoValor: variacao(soma(doPeriodo), soma(anterior)),
    variacaoPecas: variacao(pecas(doPeriodo), pecas(anterior)),
    serieValor: periodo === 'hoje' ? acumulada(serieValor) : serieValor,
    seriePecas: periodo === 'hoje' ? acumulada(seriePecas) : seriePecas,
  }
}

export function maisVendidos(movs: Movimentacao[], produtos: Produto[], periodo: Periodo, agora = Date.now(), limite = 5) {
  const inicio = inicioDoDia(agora) - (diasDo(periodo) - 1) * DIA
  const conta = new Map<string, number>()
  for (const m of movs) {
    if (m.tipo !== 'venda' || m.apagadoEm || m.criadoEm < inicio) continue
    conta.set(m.produtoId, (conta.get(m.produtoId) ?? 0) + pecasMovidas(m.itens))
  }
  const porId = new Map(produtos.map((p) => [p.id, p]))
  return [...conta.entries()]
    .filter(([id]) => porId.has(id))
    .sort((a, b) => b[1] - a[1])
    .slice(0, limite)
    .map(([id, pecas]) => ({ produto: porId.get(id)!, pecas }))
}

export type FiltroStatus = 'todos' | 'baixo' | 'esgotado' | 'rascunho'
export type Ordem = 'recentes' | 'nome' | 'menor-estoque' | 'maior-estoque'

export function filtrar(
  produtos: Produto[],
  { busca = '', status = 'todos', categoria = '', ordem = 'recentes' }:
    { busca?: string; status?: FiltroStatus; categoria?: string; ordem?: Ordem },
) {
  const b = normalizar(busca)
  const lista = produtos.filter((p) => {
    if (categoria && p.categoria !== categoria) return false
    if (status === 'rascunho' && p.status !== 'rascunho') return false
    if (status === 'baixo' && (p.status !== 'ativo' || estadoProduto(p) !== 'baixo')) return false
    if (status === 'esgotado' && (p.status !== 'ativo' || estadoProduto(p) !== 'esgotado')) return false
    if (!b) return true
    return normalizar(`${p.nome} ${p.sku} ${p.categoria} ${p.cores.map((c) => c.nome).join(' ')}`).includes(b)
  })
  const cmp: Record<Ordem, (a: Produto, b: Produto) => number> = {
    recentes: (a, b) => b.atualizadoEm - a.atualizadoEm,
    nome: (a, b) => a.nome.localeCompare(b.nome, 'pt-BR'),
    'menor-estoque': (a, b) => total(a) - total(b),
    'maior-estoque': (a, b) => total(b) - total(a),
  }
  return lista.sort(cmp[ordem])
}

/** Quantos produtos em cada filtro, para os contadores dos chips. */
export function contagens(produtos: Produto[], categoria = '') {
  const doFiltro = (status: FiltroStatus) => filtrar(produtos, { status, categoria }).length
  return { todos: doFiltro('todos'), baixo: doFiltro('baixo'), esgotado: doFiltro('esgotado'), rascunho: doFiltro('rascunho') }
}

/** Texto do pedido de reposição para mandar ao fornecedor. */
export function textoReposicao(loja: string, itens: { produto: Produto; chaves: string[] }[]) {
  const linhas = itens.map(({ produto: p, chaves }) =>
    `• ${p.nome} (${p.sku}): ${chaves.map((k) => rotuloChave(p, k)).join(', ')}`)
  return `Olá! Aqui é da ${loja}. Quero repor estas peças:\n${linhas.join('\n')}\nConsegue me passar prazo e valor? Obrigada!`
}

export const linkWhatsApp = (texto: string, numero = '') =>
  `https://wa.me/${numero.replace(/\D/g, '')}?text=${encodeURIComponent(texto)}`
