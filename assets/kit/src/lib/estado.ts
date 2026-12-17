/** Estado do app: a camada de dados, a rota no endereço, o que está aberto e a confirmação. */
import { useEffect, useState, useSyncExternalStore } from 'react'
import { COLECOES, destinos, produto, type Colecoes } from '@/conteudo'
import { criarDados, type NomeColecao } from './dados'

export const dados = criarDados(localStorage)

/** Pequena loja observável: o padrão de todo estado global do kit. */
function loja<T>(inicial: T) {
  let valor = inicial
  const ouvintes = new Set<() => void>()
  return {
    ler: () => valor,
    mudar(novo: T) {
      valor = novo
      ouvintes.forEach((f) => f())
    },
    useValor: () => useSyncExternalStore((f) => (ouvintes.add(f), () => void ouvintes.delete(f)), () => valor),
  }
}

/* ---------- Dados ativos para as telas (sem os da lixeira) ---------- */
type Banco = { carregando: boolean } & { [K in NomeColecao]: Colecoes[K][] }
const banco = loja<Banco>({ carregando: true, ...Object.fromEntries(COLECOES.map((c) => [c, []])) } as unknown as Banco)
async function recarregar() {
  const listas = await Promise.all(COLECOES.map(async (c) => [c, await dados.listar(c)] as const))
  banco.mudar({ carregando: false, ...Object.fromEntries(listas) } as unknown as Banco)
}
dados.assinar(() => void recarregar())
void recarregar()
export const useBanco = banco.useValor

export const useStatusSalvamento = () =>
  useSyncExternalStore(
    (f) => dados.assinar(f),
    () => dados.status,
  )

/** Recarrega uma consulta assíncrona sempre que os dados mudam (lixeira, histórico). */
export function useConsulta<T>(consulta: () => Promise<T>, inicial: T, deps: unknown[] = []) {
  const [valor, setValor] = useState<T>(inicial)
  useEffect(() => {
    let vivo = true
    const rodar = () => void consulta().then((v) => vivo && setValor(v))
    rodar()
    const sair = dados.assinar(rodar)
    return () => {
      vivo = false
      sair()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
  return valor
}

/* ---------- Rota no endereço (#inicio, #itens, #item-i1…) ---------- */
export const ROTA_INICIAL = destinos[0]?.rota ?? 'inicio'
const lerRota = () => decodeURIComponent(location.hash.slice(1)) || ROTA_INICIAL
const rota = loja(lerRota())
addEventListener('hashchange', () => rota.mudar(lerRota()))
export const useRota = rota.useValor
/**
 * Só escreve no endereço quando a pessoa navega; ao abrir, apenas lê.
 * (O artefato do Claude também mexe no endereço: escrever ao abrir quebra a navegação dele.)
 */
export function ir(destino: string) {
  if (lerRota() !== destino) location.hash = destino
  scrollTo({ top: 0 })
}

/* ---------- O que está aberto (busca, notificações, menu, gavetas das telas) ---------- */
export type Abertos = { busca?: boolean; notificacoes?: boolean; menu?: boolean; [gaveta: string]: unknown }
const abertos = loja<Abertos>({})
export const abrir = (p: Abertos) => abertos.mudar({ ...abertos.ler(), ...p })
export const useAbertos = abertos.useValor

/* ---------- Preferências que ficam no navegador ---------- */
export type Prefs = { boasVindasFechada: boolean; lidas: string[]; [outra: string]: unknown }
const CHAVE_PREFS = `${produto.chave}:prefs`
const prefs = loja<Prefs>(
  (() => {
    try {
      return { boasVindasFechada: false, lidas: [], ...JSON.parse(localStorage.getItem(CHAVE_PREFS) ?? '{}') }
    } catch {
      return { boasVindasFechada: false, lidas: [] }
    }
  })(),
)
export function mudarPrefs(p: Partial<Prefs>) {
  prefs.mudar({ ...prefs.ler(), ...p })
  localStorage.setItem(CHAVE_PREFS, JSON.stringify(prefs.ler()))
}
export const usePrefs = prefs.useValor

/* ---------- Confirmação: uma por vez, como promessa ---------- */
export type PedidoConfirmacao = { titulo: string; descricao?: string; acao: string; destrutiva?: boolean; resolver: (ok: boolean) => void }
const pedido = loja<PedidoConfirmacao | null>(null)
/** Pergunta antes de agir. O botão de confirmar repete o verbo ("Apagar item", não "OK"). */
export const confirmar = (p: Omit<PedidoConfirmacao, 'resolver'>) => new Promise<boolean>((resolver) => pedido.mudar({ ...p, resolver }))
export function responderConfirmacao(ok: boolean) {
  pedido.ler()?.resolver(ok)
  pedido.mudar(null)
}
export const usePedidoConfirmacao = pedido.useValor

/** A tela é larga como a de um computador? */
export function useLargura(min: number) {
  const consulta = `(min-width: ${min}px)`
  return useSyncExternalStore(
    (f) => {
      const m = matchMedia(consulta)
      m.addEventListener('change', f)
      return () => m.removeEventListener('change', f)
    },
    () => matchMedia(consulta).matches,
  )
}
