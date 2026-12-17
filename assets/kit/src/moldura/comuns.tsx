/** Peças pequenas usadas em várias telas. Troque o visual pelo do produto; mantenha o papel de cada uma. */
import type { ReactNode } from 'react'
import { Inbox, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Skeleton } from '@/components/ui/skeleton'

/* ---------- Datas e números no jeito brasileiro ---------- */
const rtf = new Intl.RelativeTimeFormat('pt-BR', { numeric: 'auto' })
/** "agora", "há 5 minutos", "ontem", "há 3 dias". */
export function relativo(iso: string) {
  const s = (new Date(iso).getTime() - Date.now()) / 1000
  const passos: [Intl.RelativeTimeFormatUnit, number][] = [['second', 60], ['minute', 60], ['hour', 24], ['day', 30], ['month', 12], ['year', Infinity]]
  let v = s
  for (const [unidade, limite] of passos) {
    if (Math.abs(v) < limite) return unidade === 'second' ? 'agora' : rtf.format(Math.round(v), unidade)
    v /= limite
  }
  return ''
}
/** Quantos dias se passaram desde a data. */
export const diasDesde = (iso: string) => (Date.now() - new Date(iso).getTime()) / 86_400_000
export const dataCurta = (iso: string) => new Date(iso).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' })
export const diaPorExtenso = (iso: string) => new Date(iso).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })
export const dinheiro = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

/* ---------- Avatar com iniciais (troque por foto quando houver) ---------- */
const CORES = ['#e0e7ff', '#fce7f3', '#dcfce7', '#fef3c7', '#e0f2fe', '#ede9fe', '#ffedd5']
const TINTAS = ['#3730a3', '#9d174d', '#166534', '#92400e', '#075985', '#5b21b6', '#9a3412']
export function Avatar({ nome, foto, className }: { nome: string; foto?: string; className?: string }) {
  const iniciais = nome.split(/\s+/).filter(Boolean).map((p) => p[0]).slice(0, 2).join('').toUpperCase()
  const i = [...nome].reduce((a, c) => a + c.charCodeAt(0), 0) % CORES.length
  return foto ? (
    <img src={foto} alt="" className={cn('size-9 shrink-0 rounded-full object-cover', className)} />
  ) : (
    <span aria-hidden className={cn('flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold', className)} style={{ background: CORES[i], color: TINTAS[i] }}>
      {iniciais}
    </span>
  )
}

/** Rótulo pequeno acima de títulos e grupos. */
export function Rotulo({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('text-xs font-semibold tracking-wide text-muted-foreground uppercase', className)}>{children}</p>
}

/** Estado vazio: diz o que é e o próximo passo. Troque o ícone por uma arte do produto. */
export function Vazio({ icone: Icone = Inbox, titulo, texto, acao, className }: { icone?: LucideIcon; titulo: string; texto: string; acao?: ReactNode; className?: string }) {
  return (
    <div className={cn('flex flex-col items-center gap-3 px-6 py-14 text-center', className)}>
      <span className="flex size-16 items-center justify-center rounded-3xl bg-muted text-muted-foreground">
        <Icone className="size-7" />
      </span>
      <div className="max-w-xs space-y-1">
        <p className="font-semibold">{titulo}</p>
        <p className="text-sm text-muted-foreground">{texto}</p>
      </div>
      {acao}
    </div>
  )
}

/** Esqueleto no formato de uma lista, enquanto carrega. */
export function EsqueletoLista({ linhas = 5 }: { linhas?: number }) {
  return (
    <div className="space-y-3 p-4" aria-label="Carregando">
      {Array.from({ length: linhas }, (_, i) => (
        <div key={i} className="flex items-center gap-3">
          <Skeleton className="size-9 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-3.5 w-2/3" />
            <Skeleton className="h-3 w-1/3" />
          </div>
        </div>
      ))}
    </div>
  )
}
