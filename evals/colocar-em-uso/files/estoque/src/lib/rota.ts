import { useEffect, useState, useSyncExternalStore } from 'react'

export type Rota =
  | { tela: 'inicio' } | { tela: 'produtos' } | { tela: 'produto'; id: string }
  | { tela: 'historico' } | { tela: 'ajustes' } | { tela: 'lixeira' }

/** Lê o endereço (#produtos, #produto-p01…). Nunca escreve ao abrir: só quando a pessoa navega. */
export function lerRota(hash = globalThis.location?.hash ?? ''): Rota {
  const h = decodeURIComponent(hash.replace(/^#/, ''))
  if (h.startsWith('produto-')) return { tela: 'produto', id: h.slice('produto-'.length) }
  if (h === 'produtos' || h === 'historico' || h === 'ajustes' || h === 'lixeira') return { tela: h }
  return { tela: 'inicio' }
}

export const hashDe = (r: Rota) => (r.tela === 'produto' ? `#produto-${r.id}` : `#${r.tela}`)

export function ir(r: Rota) {
  if (location.hash !== hashDe(r)) location.hash = hashDe(r)
  window.scrollTo({ top: 0 })
}

export function voltarOu(r: Rota) {
  // se a pessoa chegou por dentro do app, o voltar do sistema faz o mesmo; senão, vai para r
  if (history.length > 1 && sessionStorage.getItem('arara:navegou')) history.back()
  else ir(r)
}

export function useRota() {
  const [rota, setRota] = useState<Rota>(() => lerRota())
  useEffect(() => {
    const aoMudar = () => { sessionStorage.setItem('arara:navegou', '1'); setRota(lerRota()) }
    addEventListener('hashchange', aoMudar)
    return () => removeEventListener('hashchange', aoMudar)
  }, [])
  return rota
}

const consulta = '(min-width: 1024px)'
export function useComputador() {
  return useSyncExternalStore(
    (f) => { const m = matchMedia(consulta); m.addEventListener('change', f); return () => m.removeEventListener('change', f) },
    () => matchMedia(consulta).matches,
    () => false,
  )
}
