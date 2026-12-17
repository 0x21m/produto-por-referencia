/** Marca do produto. Troque o símbolo (e o public/favicon.svg) pelo do produto. */
import { produto } from '@/conteudo'
import { cn } from '@/lib/utils'

export function Simbolo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={cn('size-8', className)}>
      <rect width="32" height="32" rx="9" className="fill-primary" />
      <circle cx="12" cy="16" r="6" className="fill-primary-foreground" opacity=".95" />
      <circle cx="20" cy="16" r="6" className="fill-primary-foreground" opacity=".55" />
    </svg>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      <Simbolo />
      <span className="text-[17px] font-semibold tracking-tight">{produto.nome}</span>
    </span>
  )
}
