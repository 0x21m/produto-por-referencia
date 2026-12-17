/**
 * Camada de dados única: toda leitura e escrita do app passa por aqui.
 * Hoje guarda no navegador (localStorage). Na publicação, outra versão deste arquivo
 * fala com um Worker do Cloudflare + D1, com as mesmas funções, e nenhuma tela muda.
 */
import { COLECOES, dadosDeExemplo, produto, rotulos, tituloDoItem, type Colecoes } from '@/conteudo'

export type Base = { id: string; criadoEm: string; atualizadoEm: string; apagadoEm?: string }
export type NomeColecao = keyof Colecoes & string
export type Mudanca = { campo: string; de: string; para: string }
export type EntradaHistorico = {
  id: string
  quando: string
  colecao: NomeColecao | 'sistema'
  itemId: string
  acao: 'criou' | 'alterou' | 'apagou' | 'restaurou' | 'apagou de vez' | 'importou' | 'limpou'
  titulo: string
  mudancas: Mudanca[]
}
export type Semente = { colecoes: { [K in NomeColecao]: Colecoes[K][] }; historico: EntradaHistorico[] }
export type StatusSalvamento = 'salvo' | 'salvando' | 'erro'
type Armazenamento = Pick<Storage, 'getItem' | 'setItem'>
type Banco = Semente & { versao: number }

export const CHAVE = `${produto.chave}:dados`
export const FORMATO = `${produto.chave}-backup`
export const VERSAO = 1

const novoId = (prefixo: string) => `${prefixo}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`
const IGNORAR = new Set(['id', 'criadoEm', 'atualizadoEm', 'apagadoEm'])

function legivel(v: unknown): string {
  if (v === undefined || v === null || v === '') return ''
  if (Array.isArray(v)) return v.join(', ')
  if (typeof v === 'boolean') return v ? 'Sim' : 'Não'
  return String(v)
}

/** O que mudou entre duas versões de um item, em palavras ("Etapa: A fazer → Feito"). */
export function diferencas(antes: object | undefined, depois: object): Mudanca[] {
  const a = (antes ?? {}) as Record<string, unknown>
  const d = depois as Record<string, unknown>
  return Object.keys({ ...a, ...d })
    .filter((k) => !IGNORAR.has(k) && JSON.stringify(a[k] ?? '') !== JSON.stringify(d[k] ?? ''))
    .map((k) => ({ campo: rotulos[k] ?? k, de: legivel(a[k]), para: legivel(d[k]) }))
}

export function criarDados(armazenamento: Armazenamento, opcoes: { semente?: () => Semente } = {}) {
  const semente = opcoes.semente ?? dadosDeExemplo
  const ouvintes = new Set<() => void>()
  let status: StatusSalvamento = 'salvo'
  let banco: Banco | null = null

  function carregar(): Banco {
    if (banco) return banco
    const bruto = armazenamento.getItem(CHAVE)
    if (bruto) {
      try {
        banco = migrar(JSON.parse(bruto) as Banco)
        return banco
      } catch {
        // Texto corrompido: guarda uma cópia antes de recomeçar, para não perder nada.
        armazenamento.setItem(`${CHAVE}:corrompido:${Date.now()}`, bruto)
      }
    }
    banco = { versao: VERSAO, ...structuredClone(semente()) }
    gravar()
    return banco
  }

  // Versões futuras migram aqui, campo a campo, em vez de apagar o que existe.
  function migrar(b: Banco): Banco {
    b.colecoes ??= {} as Banco['colecoes']
    for (const c of COLECOES) (b.colecoes as Record<string, unknown[]>)[c] ??= []
    b.historico ??= []
    b.versao = VERSAO
    return b
  }

  function gravar() {
    status = 'salvando'
    avisar()
    try {
      armazenamento.setItem(CHAVE, JSON.stringify(banco))
      status = 'salvo'
    } catch {
      status = 'erro'
    }
    avisar()
  }

  const avisar = () => ouvintes.forEach((f) => f())
  const registrar = (e: Omit<EntradaHistorico, 'id' | 'quando'>) =>
    carregar().historico.unshift({ id: novoId('h'), quando: new Date().toISOString(), ...e })
  const lista = <C extends NomeColecao>(c: C) => carregar().colecoes[c] as Colecoes[C][]
  const achar = <C extends NomeColecao>(c: C, id: string) => lista(c).find((x) => x.id === id)

  return {
    get status() {
      return status
    },
    async listar<C extends NomeColecao>(c: C): Promise<Colecoes[C][]> {
      return lista(c).filter((x) => !x.apagadoEm)
    },
    async listarLixeira<C extends NomeColecao>(c: C): Promise<Colecoes[C][]> {
      return lista(c).filter((x) => x.apagadoEm)
    },
    async obter<C extends NomeColecao>(c: C, id: string): Promise<Colecoes[C] | undefined> {
      return achar(c, id)
    },
    /** Cria (sem id) ou atualiza (com id). Registra no histórico o que mudou. */
    async salvar<C extends NomeColecao>(c: C, item: Omit<Colecoes[C], keyof Base> & Partial<Base>): Promise<Colecoes[C]> {
      const agora = new Date().toISOString()
      const atual = item.id ? achar(c, item.id) : undefined
      const salvo = { ...atual, ...item, id: item.id ?? novoId(c[0]), criadoEm: atual?.criadoEm ?? item.criadoEm ?? agora, atualizadoEm: agora } as Colecoes[C]
      const itens = lista(c)
      if (atual) itens[itens.indexOf(atual)] = salvo
      else itens.push(salvo)
      const mudancas = diferencas(atual, salvo)
      if (!atual || mudancas.length) registrar({ colecao: c, itemId: salvo.id, acao: atual ? 'alterou' : 'criou', titulo: tituloDoItem(c, salvo), mudancas: atual ? mudancas : [] })
      gravar()
      return salvo
    },
    /** Manda para a lixeira (marca apagadoEm). */
    async apagar(c: NomeColecao, id: string) {
      const item = achar(c, id)
      if (!item || item.apagadoEm) return
      item.apagadoEm = new Date().toISOString()
      registrar({ colecao: c, itemId: id, acao: 'apagou', titulo: tituloDoItem(c, item), mudancas: [] })
      gravar()
    },
    async restaurar(c: NomeColecao, id: string) {
      const item = achar(c, id)
      if (!item?.apagadoEm) return
      delete item.apagadoEm
      registrar({ colecao: c, itemId: id, acao: 'restaurou', titulo: tituloDoItem(c, item), mudancas: [] })
      gravar()
    },
    async apagarDeVez(c: NomeColecao, id: string) {
      const itens = lista(c)
      const i = itens.findIndex((x) => x.id === id)
      if (i < 0) return
      const [item] = itens.splice(i, 1)
      registrar({ colecao: c, itemId: id, acao: 'apagou de vez', titulo: tituloDoItem(c, item), mudancas: [] })
      gravar()
    },
    async historico(filtro?: { colecao?: NomeColecao; itemId?: string }) {
      return carregar().historico.filter((h) => (!filtro?.colecao || h.colecao === filtro.colecao) && (!filtro?.itemId || h.itemId === filtro.itemId))
    },
    async exportar(): Promise<string> {
      const b = carregar()
      return JSON.stringify({ formato: FORMATO, versao: VERSAO, exportadoEm: new Date().toISOString(), colecoes: b.colecoes, historico: b.historico }, null, 2)
    },
    /** Junta o backup ao que existe. Nunca apaga; no mesmo id, vence o mais recente. */
    async importar(texto: string): Promise<{ novos: number; atualizados: number; mantidos: number }> {
      let lido: { formato?: string; colecoes?: Record<string, Base[]>; historico?: EntradaHistorico[] }
      try {
        lido = JSON.parse(texto.replace(/^\uFEFF/, '')) // arquivos salvos no Windows às vezes começam com BOM
      } catch {
        throw new Error('O arquivo não é um backup válido: o texto está incompleto ou não é JSON.')
      }
      if (lido?.formato !== FORMATO) throw new Error(`Este arquivo não é um backup do ${produto.nome}. Nada foi alterado.`)
      const b = carregar()
      let novos = 0, atualizados = 0, mantidos = 0
      for (const c of COLECOES) {
        const itens = lista(c) as Base[]
        for (const novo of lido.colecoes?.[c] ?? []) {
          const i = itens.findIndex((x) => x.id === novo.id)
          if (i < 0) {
            itens.push(novo)
            novos++
          } else if (new Date(novo.atualizadoEm) > new Date(itens[i].atualizadoEm)) {
            itens[i] = novo
            atualizados++
          } else mantidos++
        }
      }
      const ids = new Set(b.historico.map((h) => h.id))
      b.historico.push(...(lido.historico ?? []).filter((h) => !ids.has(h.id)))
      b.historico.sort((x, y) => y.quando.localeCompare(x.quando))
      registrar({ colecao: 'sistema', itemId: '', acao: 'importou', titulo: 'Backup importado', mudancas: [{ campo: 'Itens', de: '', para: `${novos} novos, ${atualizados} atualizados` }] })
      gravar()
      return { novos, atualizados, mantidos }
    },
    /** Apaga tudo, para começar a usar de verdade. */
    async limparTudo() {
      const b = carregar()
      for (const c of COLECOES) (b.colecoes[c] as unknown[]).length = 0
      b.historico.length = 0
      registrar({ colecao: 'sistema', itemId: '', acao: 'limpou', titulo: 'Dados de exemplo apagados', mudancas: [] })
      gravar()
    },
    /** Volta aos dados de exemplo. */
    async recomecarComExemplos() {
      banco = { versao: VERSAO, ...structuredClone(semente()) }
      gravar()
    },
    assinar(aoMudar: () => void) {
      ouvintes.add(aoMudar)
      return () => void ouvintes.delete(aoMudar)
    },
    tentarDeNovo: gravar,
  }
}

export type Dados = ReturnType<typeof criarDados>
