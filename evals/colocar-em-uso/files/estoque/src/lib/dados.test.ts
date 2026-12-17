// @vitest-environment happy-dom
import { beforeEach, describe, expect, it } from 'vitest'
import * as dados from './dados'
import type { Produto } from './tipos'

const peca = (id: string, extra: Partial<Produto> = {}): Produto => ({
  id, criadoEm: 1, atualizadoEm: 1, nome: `Peça ${id}`, sku: id, categoria: 'Blusas', modelo: 'blusa',
  preco: 100, custo: 40, fornecedorId: 'f', tamanhos: ['P', 'M'], cores: [{ nome: 'Preto', hex: '#000' }],
  estoque: { 'P|Preto': 2, 'M|Preto': 3 }, minimo: 1, status: 'ativo', canais: ['loja'], anotacoes: '', ...extra,
})

beforeEach(() => {
  localStorage.clear()
  dados._reiniciarMemoria()
})

describe('primeiro uso', () => {
  it('traz os dados de exemplo uma vez só e recarregar não duplica', async () => {
    const a = await dados.listar('produtos')
    expect(a.length).toBeGreaterThan(20)
    dados._reiniciarMemoria()
    const b = await dados.listar('produtos')
    expect(b.length).toBe(a.length)
  })
})

describe('backup', () => {
  it('exportar e importar de volta sai igual', async () => {
    const texto = await dados.exportar()
    const antes = await dados.listar('produtos')
    const r = await dados.importar(texto)
    expect(r.novos).toBe(0)
    expect(r.atualizados).toBe(0)
    expect(await dados.listar('produtos')).toEqual(antes)
  })

  it('importar não apaga o que só existe aqui', async () => {
    const backup = await dados.exportar()
    await dados.salvar('produtos', peca('so-aqui'))
    await dados.importar(backup)
    expect((await dados.obter('produtos', 'so-aqui'))?.nome).toBe('Peça so-aqui')
  })

  it('no mesmo id vence o atualizado por último', async () => {
    const salvo = await dados.salvar('produtos', peca('x1', { nome: 'Antigo' }))
    const backup = JSON.parse(await dados.exportar())
    const i = backup.colecoes.produtos.findIndex((p: Produto) => p.id === 'x1')
    backup.colecoes.produtos[i] = { ...salvo, nome: 'Mais novo', atualizadoEm: salvo.atualizadoEm + 1000 }
    backup.colecoes.produtos.push(peca('x2', { nome: 'Velho demais' }))
    await dados.importar(JSON.stringify(backup))
    expect((await dados.obter('produtos', 'x1'))?.nome).toBe('Mais novo')

    // o contrário: o backup é mais antigo, então o daqui fica
    const atual = await dados.salvar('produtos', peca('x3', { nome: 'Daqui' }))
    const velho = JSON.parse(await dados.exportar())
    const j = velho.colecoes.produtos.findIndex((p: Produto) => p.id === 'x3')
    velho.colecoes.produtos[j] = { ...atual, nome: 'Do backup', atualizadoEm: atual.atualizadoEm - 1000 }
    await dados.importar(JSON.stringify(velho))
    expect((await dados.obter('produtos', 'x3'))?.nome).toBe('Daqui')
  })

  it('recusa outro formato e JSON inválido sem mexer em nada', async () => {
    const antes = await dados.exportar()
    await expect(dados.importar('{"formato":"outro-app","colecoes":{}}')).rejects.toThrow(/não é um backup do Arara/)
    await expect(dados.importar('isto não é json')).rejects.toThrow(/não é um backup válido/)
    expect(JSON.parse(await dados.exportar()).colecoes).toEqual(JSON.parse(antes).colecoes)
  })

  it('aceita arquivo salvo no Windows com BOM no começo', async () => {
    const texto = '﻿' + (await dados.exportar())
    await expect(dados.importar(texto)).resolves.toBeTruthy()
  })
})

describe('lixeira e histórico', () => {
  it('apagar manda para a lixeira, restaurar traz de volta e o histórico registra os dois', async () => {
    await dados.salvar('produtos', peca('y1'))
    await dados.apagar('produtos', 'y1')
    expect((await dados.listar('produtos')).some((p) => p.id === 'y1')).toBe(false)
    expect((await dados.listarLixeira('produtos')).some((p) => p.id === 'y1')).toBe(true)
    await dados.restaurar('produtos', 'y1')
    expect((await dados.listar('produtos')).some((p) => p.id === 'y1')).toBe(true)
    const h = await dados.historico({ itemId: 'y1' })
    expect(h.map((x) => x.tipo)).toEqual(['restaurou', 'lixeira', 'criou'])
  })

  it('o histórico guarda de qual valor para qual', async () => {
    await dados.salvar('produtos', peca('z1'))
    const p = (await dados.obter('produtos', 'z1'))!
    await dados.salvar('produtos', { ...p, preco: 120, estoque: { ...p.estoque, 'M|Preto': 1 } })
    const [ultimo] = await dados.historico({ itemId: 'z1' })
    expect(ultimo.mudancas).toContainEqual({ campo: 'preco', de: 100, para: 120 })
    expect(ultimo.mudancas).toContainEqual({ campo: 'estoque M · Preto', de: 3, para: 1 })
  })

  it('apagar de vez tira de tudo', async () => {
    await dados.salvar('produtos', peca('w1'))
    await dados.apagar('produtos', 'w1')
    await dados.apagarDeVez('produtos', 'w1')
    expect(await dados.obter('produtos', 'w1')).toBeUndefined()
  })
})

describe('recomeçar', () => {
  it('apaga os dados de exemplo e eles não voltam ao recarregar', async () => {
    await dados.listar('produtos')
    await dados.recomecar()
    expect(await dados.listar('produtos')).toHaveLength(0)
    dados._reiniciarMemoria()
    expect(await dados.listar('produtos')).toHaveLength(0)
    expect(await dados.listar('loja')).toHaveLength(1)
  })
})
