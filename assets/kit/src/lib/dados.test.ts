import { describe, expect, it } from 'vitest'
import { CHAVE, criarDados, FORMATO } from './dados'

// Um armazenamento em memória no lugar do localStorage.
function memoria() {
  const m = new Map<string, string>()
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), m }
}

describe('camada de dados', () => {
  it('traz os dados de exemplo só no primeiro uso e guarda o que muda', async () => {
    const arm = memoria()
    const a = criarDados(arm)
    const [primeiro] = await a.listar('itens')
    await a.salvar('itens', { ...primeiro, titulo: 'Título trocado' })
    const b = criarDados(arm) // como recarregar a página
    expect((await b.obter('itens', primeiro.id))?.titulo).toBe('Título trocado')
  })

  it('apagar manda para a lixeira, restaurar traz de volta, e o histórico guarda os dois', async () => {
    const d = criarDados(memoria())
    const [item] = await d.listar('itens')
    await d.apagar('itens', item.id)
    expect((await d.listar('itens')).some((x) => x.id === item.id)).toBe(false)
    expect((await d.listarLixeira('itens')).some((x) => x.id === item.id)).toBe(true)
    await d.restaurar('itens', item.id)
    expect((await d.listar('itens')).some((x) => x.id === item.id)).toBe(true)
    const acoes = (await d.historico({ itemId: item.id })).map((h) => h.acao)
    expect(acoes.slice(0, 2)).toEqual(['restaurou', 'apagou'])
  })

  it('o histórico diz o que mudou em palavras', async () => {
    const d = criarDados(memoria())
    const [item] = await d.listar('itens')
    await d.salvar('itens', { ...item, etapa: item.etapa === 'feito' ? 'a fazer' : 'feito' })
    const [ultima] = await d.historico({ itemId: item.id })
    expect(ultima.mudancas[0].campo).toBe('Etapa')
  })

  it('exportar e importar de volta não perde nem duplica nada', async () => {
    const d = criarDados(memoria())
    const antes = await d.listar('itens')
    const r = await d.importar(await d.exportar())
    expect(r.novos).toBe(0)
    expect(await d.listar('itens')).toHaveLength(antes.length)
  })

  it('importar junta: item novo entra, o mais recente vence e nada é apagado', async () => {
    const d = criarDados(memoria())
    const [a, b] = await d.listar('itens')
    const futuro = new Date(Date.now() + 60_000).toISOString()
    const backup = {
      formato: FORMATO,
      colecoes: { itens: [{ ...a, titulo: 'Versão mais nova', atualizadoEm: futuro }, { ...b, titulo: 'Versão velha', atualizadoEm: '2000-01-01T00:00:00Z' }, { ...a, id: 'novo1' }] },
    }
    const r = await d.importar('﻿' + JSON.stringify(backup)) // com BOM, como alguns arquivos do Windows
    expect(r).toMatchObject({ novos: 1, atualizados: 1, mantidos: 1 })
    expect((await d.obter('itens', a.id))?.titulo).toBe('Versão mais nova')
    expect((await d.obter('itens', b.id))?.titulo).not.toBe('Versão velha')
  })

  it('recusa arquivo de outro formato ou quebrado sem mexer em nada', async () => {
    const arm = memoria()
    const d = criarDados(arm)
    await d.listar('itens')
    const antes = arm.m.get(CHAVE)
    await expect(d.importar('{"formato":"outro"}')).rejects.toThrow('Nada foi alterado')
    await expect(d.importar('{quebrado')).rejects.toThrow('não é um backup válido')
    expect(arm.m.get(CHAVE)).toBe(antes)
  })

  it('texto corrompido no navegador vira uma cópia guardada, não uma perda', async () => {
    const arm = memoria()
    arm.setItem(CHAVE, '{corrompido')
    const d = criarDados(arm)
    expect((await d.listar('itens')).length).toBeGreaterThan(0)
    expect([...arm.m.keys()].some((k) => k.startsWith(`${CHAVE}:corrompido:`))).toBe(true)
  })
})
