import { describe, expect, it } from 'vitest'
import { aplicar, contagens, estadoProduto, filtrar, paraRepor, resumoVendas, textoReposicao, total } from './estoque'
import type { Movimentacao, Produto } from './tipos'
import { dadosDeExemplo } from '@/conteudo'

const peca = (extra: Partial<Produto> = {}): Produto => ({
  id: 'p', criadoEm: 1, atualizadoEm: 1, nome: 'Vestido Midi', sku: 'VES-001', categoria: 'Vestidos', modelo: 'vestido',
  preco: 200, custo: 80, fornecedorId: 'f', tamanhos: ['P', 'M'], cores: [{ nome: 'Terracota', hex: '#c06' }],
  estoque: { 'P|Terracota': 3, 'M|Terracota': 1 }, minimo: 1, status: 'ativo', canais: ['loja'], anotacoes: '', ...extra,
})

describe('aplicar movimentação', () => {
  it('venda tira, entrada e devolução põem, ajuste usa a diferença', () => {
    const p = peca()
    expect(aplicar(p, 'venda', [{ chave: 'P|Terracota', qtd: 2 }]).estoque['P|Terracota']).toBe(1)
    expect(aplicar(p, 'entrada', [{ chave: 'M|Terracota', qtd: 5 }]).estoque['M|Terracota']).toBe(6)
    expect(aplicar(p, 'devolucao', [{ chave: 'M|Terracota', qtd: 1 }]).estoque['M|Terracota']).toBe(2)
    expect(aplicar(p, 'ajuste', [{ chave: 'P|Terracota', qtd: -3 }]).estoque['P|Terracota']).toBe(0)
  })

  it('não deixa vender mais do que tem e não muda a peça original', () => {
    const p = peca()
    expect(() => aplicar(p, 'venda', [{ chave: 'M|Terracota', qtd: 2 }])).toThrow(/Só há 1/)
    expect(() => aplicar(p, 'venda', [{ chave: 'G|Terracota', qtd: 1 }])).toThrow(/não existe/)
    expect(() => aplicar(p, 'entrada', [{ chave: 'P|Terracota', qtd: 1.5 }])).toThrow(/inteiro/)
    expect(p.estoque['P|Terracota']).toBe(3)
  })
})

describe('estado do estoque', () => {
  it('esgotado, baixo e ok', () => {
    expect(estadoProduto(peca({ estoque: { 'P|Terracota': 0, 'M|Terracota': 0 } }))).toBe('esgotado')
    expect(estadoProduto(peca())).toBe('baixo')
    expect(estadoProduto(peca({ estoque: { 'P|Terracota': 4, 'M|Terracota': 2 } }))).toBe('ok')
  })

  it('a lista de repor ignora rascunhos e traz só as variantes no mínimo', () => {
    const r = paraRepor([peca(), peca({ id: 'r', status: 'rascunho' })])
    expect(r).toHaveLength(1)
    expect(r[0].chaves).toEqual(['M|Terracota'])
    expect(textoReposicao('Ateliê', r)).toContain('Vestido Midi (VES-001): M')
  })
})

describe('filtros', () => {
  const lista = [peca({ id: 'a', nome: 'Calça Pantalona' }), peca({ id: 'b', nome: 'Saia Plissada', estoque: { 'P|Terracota': 0, 'M|Terracota': 0 } }), peca({ id: 'c', nome: 'Blusa Lese', status: 'rascunho' })]
  it('busca ignora acento e maiúscula', () => {
    expect(filtrar(lista, { busca: 'calca' }).map((p) => p.id)).toEqual(['a'])
    expect(filtrar(lista, { busca: 'TERRACOTA' })).toHaveLength(3)
  })
  it('contadores batem com os filtros', () => {
    expect(contagens(lista)).toEqual({ todos: 3, baixo: 1, esgotado: 1, rascunho: 1 })
  })
})

describe('resumo de vendas', () => {
  it('soma o período e compara com o anterior', () => {
    const agora = new Date(2026, 11, 17, 15).getTime()
    const venda = (diasAtras: number, valor: number): Movimentacao => ({ id: String(Math.random()), criadoEm: agora - diasAtras * 86_400_000, atualizadoEm: 0, tipo: 'venda', produtoId: 'p', produtoNome: 'x', itens: [{ chave: 'P|Terracota', qtd: 1 }], valor, pessoa: '', obs: '' })
    const r = resumoVendas([venda(0, 100), venda(1, 50), venda(8, 75)], '7d', agora)
    expect(r.valor).toBe(150)
    expect(r.pecas).toBe(2)
    expect(r.variacaoValor).toBeCloseTo(1)
    expect(r.serieValor).toHaveLength(7)
  })
})

describe('dados de exemplo', () => {
  it('são coerentes: nenhum estoque negativo, há peças para repor e esgotadas, e vendas hoje', () => {
    const agora = Date.now()
    const { colecoes, historico } = dadosDeExemplo(agora)
    const ativos = colecoes.produtos.filter((p) => !p.apagadoEm)
    for (const p of ativos) for (const n of Object.values(p.estoque)) expect(n).toBeGreaterThanOrEqual(0)
    expect(ativos.filter((p) => total(p) === 0).length).toBeGreaterThanOrEqual(2)
    expect(paraRepor(ativos).length).toBeGreaterThanOrEqual(4)
    expect(resumoVendas(colecoes.movimentacoes, 'hoje', agora).vendas).toBeGreaterThan(0)
    for (const h of historico) for (const m of h.mudancas) if (typeof m.de === 'number') expect(m.de).toBeGreaterThanOrEqual(0)
    expect(colecoes.produtos.filter((p) => p.apagadoEm)).toHaveLength(2)
  })
})
