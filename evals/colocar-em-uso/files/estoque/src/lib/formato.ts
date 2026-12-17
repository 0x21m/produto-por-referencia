const reais = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
const reaisCurto = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', notation: 'compact', maximumFractionDigits: 1 })
const numero = new Intl.NumberFormat('pt-BR')
const hora = new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit' })
const diaSemana = new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })
const diaCurto = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short' })

export const brl = (v: number) => reais.format(v)
export const brlCurto = (v: number) => (Math.abs(v) >= 10000 ? reaisCurto.format(v) : reais.format(v))
export const num = (v: number) => numero.format(v)
export const pct = (v: number) => `${Math.round(v * 100)}%`
export const plural = (n: number, um: string, varios: string) => `${num(n)} ${n === 1 ? um : varios}`

const DIA = 86_400_000
const inicioDoDia = (t: number) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime() }

/** "agora", "há 5 min", "há 2 h", "ontem às 14:32", "12 de dez." */
export function relativo(t: number, agora = Date.now()) {
  const s = Math.round((agora - t) / 1000)
  if (s < 45) return 'agora'
  const min = Math.round(s / 60)
  if (min < 60) return `há ${min} min`
  const hoje = inicioDoDia(agora)
  if (t >= hoje) return `há ${Math.round(min / 60)} h`
  if (t >= hoje - DIA) return `ontem às ${hora.format(t)}`
  if (t >= hoje - 6 * DIA) return `${diaSemana.format(t).split(',')[0]} às ${hora.format(t)}`
  return diaCurto.format(t)
}

/** Cabeçalho de grupo: "Hoje", "Ontem", "terça-feira, 15 de dezembro". */
export function tituloDia(t: number, agora = Date.now()) {
  const hoje = inicioDoDia(agora)
  if (t >= hoje) return 'Hoje'
  if (t >= hoje - DIA) return 'Ontem'
  return diaSemana.format(t)
}

export const horaDe = (t: number) => hora.format(t)
export { inicioDoDia, DIA }

/** Busca sem acento e sem diferença de maiúscula. */
export const normalizar = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()

export const iniciais = (nome: string) =>
  nome.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]?.toUpperCase()).join('')
