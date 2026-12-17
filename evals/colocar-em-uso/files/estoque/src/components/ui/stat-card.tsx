/**
 * StatCard + Sparkline — do 21st (chatcn, https://21st.dev/@aadixc0de/components/stat-card).
 * Mantidos a estrutura, o tom bom/ruim da variação e o minigráfico. Trocados: as cores, que
 * agora vêm dos tokens do projeto (--chatcn-* apontam para eles em index.css), o idioma
 * (pt-BR, reais) e os ícones (lucide, já usado no projeto).
 */
import type React from 'react'
import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'

export type StatValueFormat = 'number' | 'compact' | 'percent' | 'currency'
export interface StatDelta { value: number; format?: StatValueFormat; label?: string }

export interface StatCardProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  label: React.ReactNode
  value?: number | string | null
  format?: StatValueFormat
  unit?: string
  delta?: StatDelta
  goodDirection?: 'up' | 'down' | 'neutral'
  trend?: number[]
  hint?: React.ReactNode
  loading?: boolean
  icon?: React.ReactNode
}

function formatValue(value: number, format: StatValueFormat = 'number', signed = false) {
  const options: Intl.NumberFormatOptions =
    format === 'currency' ? { style: 'currency', currency: 'BRL', minimumFractionDigits: 0, maximumFractionDigits: value >= 1000 ? 0 : 2 }
      : format === 'percent' ? { style: 'percent', maximumFractionDigits: 0 }
        : format === 'compact' ? { notation: 'compact', maximumFractionDigits: 1 }
          : { maximumFractionDigits: 0 }
  return new Intl.NumberFormat('pt-BR', { ...options, ...(signed ? { signDisplay: 'exceptZero' } : {}) }).format(value)
}

export function Sparkline({ values, area = true, className, ...props }: Omit<React.ComponentProps<'svg'>, 'values'> & { values: number[]; area?: boolean }) {
  const points = values.filter((v) => Number.isFinite(v))
  if (points.length < 2) return <svg aria-hidden="true" className={cn('h-8 w-24', className)} {...props} />
  const min = Math.min(...points)
  const max = Math.max(...points)
  const span = max - min || 1
  const xy = points.map((v, i) => [(i / (points.length - 1)) * 94 + 3, 29 - ((v - min) / span) * 26])
  const d = xy.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x},${y}`).join('')
  const [lx, ly] = xy[xy.length - 1] as [number, number]
  const [fx] = xy[0] as [number, number]
  return (
    <svg aria-hidden="true" viewBox="0 0 100 32" preserveAspectRatio="none" data-slot="sparkline" className={cn('h-8 w-24 overflow-visible', className)} {...props}>
      {area ? <path d={`${d}L${lx},32L${fx},32Z`} fill="var(--chatcn-chart-1)" opacity="0.12" /> : null}
      <path d={d} fill="none" stroke="var(--chatcn-chart-1)" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      <path d={`M${lx},${ly}h0`} stroke="var(--chatcn-card)" strokeWidth="9" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      <path d={`M${lx},${ly}h0`} stroke="var(--chatcn-chart-1)" strokeWidth="6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

export function StatCard({
  label, value, format = 'number', unit, delta, goodDirection = 'up', trend, hint, loading = false, icon, className, ...props
}: StatCardProps) {
  const hasValue = value !== undefined && value !== null && value !== ''
  const shown = typeof value === 'number' ? formatValue(value, format) : String(value ?? '')

  let tone = 'text-(color:--chatcn-fg-muted)'
  let DeltaIcon = Minus
  let deltaWord = 'Sem mudança'
  if (delta && delta.value !== 0) {
    const up = delta.value > 0
    DeltaIcon = up ? ArrowUpRight : ArrowDownRight
    deltaWord = up ? 'Subiu' : 'Caiu'
    if (goodDirection !== 'neutral') {
      const good = (goodDirection === 'up') === up
      tone = good ? 'text-(color:--chatcn-green) font-medium' : 'text-(color:--chatcn-red)'
    }
  }
  const deltaText = delta ? formatValue(delta.value, delta.format ?? 'percent', true) : ''

  return (
    <div
      data-slot="stat-card"
      aria-busy={loading || undefined}
      className={cn('flex min-w-0 flex-col gap-1 rounded-(--chatcn-radius-lg) bg-(color:--chatcn-card) p-4 text-[0.875rem]/[1.25rem] text-(color:--chatcn-fg) shadow-(--chatcn-shadow-sm)', className)}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-1.5 text-[0.8125rem]/[1.25rem] text-(color:--chatcn-fg-subtle)">
        {icon}
        <span className="truncate">{label}</span>
      </div>
      <div className="flex min-w-0 items-end justify-between gap-3">
        {loading ? (
          <span aria-hidden="true" className="my-1 block h-6 w-20 animate-pulse rounded-(--chatcn-radius-xs) bg-(color:--chatcn-fill)" />
        ) : (
          <span data-slot="stat-card-value" className="shrink-0 whitespace-nowrap text-[1.5rem]/[2rem] font-semibold tracking-[-0.022em] text-(color:--chatcn-fg) tabular-nums">
            {hasValue ? shown : '–'}
            {unit && hasValue ? <span className="ms-1 text-[0.8125rem] font-normal tracking-normal text-(color:--chatcn-fg-subtle)">{unit}</span> : null}
          </span>
        )}
        {trend && trend.length > 1 && !loading ? <Sparkline values={trend} className="mb-1 h-7 min-w-6 max-w-20 flex-1" /> : null}
      </div>
      {delta && !loading ? (
        <span className={cn('flex min-w-0 items-center gap-1 text-[0.8125rem]/[1.25rem] tabular-nums', tone)}>
          <DeltaIcon aria-hidden="true" className="size-3.5 shrink-0" />
          <span className="sr-only">{deltaWord}</span>
          <span className="shrink-0 font-medium">{deltaText}</span>
          {delta.label ? <span className="truncate text-(color:--chatcn-fg-subtle)">{delta.label}</span> : null}
        </span>
      ) : loading ? <span aria-hidden="true" className="my-1 block h-3 w-24 animate-pulse rounded-(--chatcn-radius-xs) bg-(color:--chatcn-fill)" /> : null}
      {hint && !loading ? <p className="text-pretty text-[0.75rem]/[1rem] text-(color:--chatcn-fg-subtle)">{hint}</p> : null}
    </div>
  )
}

export default StatCard
