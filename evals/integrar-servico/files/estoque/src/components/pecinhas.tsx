/* eslint-disable react-refresh/only-export-components */
/** Peças pequenas usadas em várias telas: miniatura, selos, estado vazio, logos de canal, avatares. */
import type React from 'react'
import { Store } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Peca, fundoDaPeca } from '@/marca/pecas'
import { logos } from '@/marca/logos'
import { canais as nomesCanais, equipe } from '@/conteudo'
import { iniciais } from '@/lib/formato'
import type { Canal, Produto } from '@/lib/tipos'
import { estadoProduto, total } from '@/lib/estoque'

export function Miniatura({ produto, tamanho = 'md', corIndice = 0, className }: {
  produto: Pick<Produto, 'modelo' | 'cores' | 'nome'> & Partial<Produto>; tamanho?: 'sm' | 'md' | 'lg' | 'xl'; corIndice?: number; className?: string
}) {
  const cor = produto.cores[corIndice]?.hex ?? '#ccc'
  const esgotado = produto.estoque && produto.tamanhos ? total(produto as Produto) === 0 : false
  const tam = { sm: 'size-9 rounded-lg', md: 'size-12 rounded-xl', lg: 'size-16 rounded-2xl', xl: 'aspect-square w-full rounded-3xl' }[tamanho]
  return (
    <div className={cn('relative shrink-0 overflow-hidden', tam, className)} style={{ background: fundoDaPeca(cor) }}>
      {tamanho === 'xl' ? <div className="absolute inset-0 [background-image:radial-gradient(rgba(0,0,0,.06)_1px,transparent_1px)] [background-size:12px_12px]" /> : null}
      <Peca modelo={produto.modelo} cor={cor} className={cn('relative size-full', tamanho === 'xl' ? 'p-[12%]' : 'p-[8%]', esgotado && 'opacity-45 grayscale-[.4]')} />
      {produto.cores.length > 1 && tamanho !== 'sm' ? (
        <span className={cn('absolute flex gap-0.5', tamanho === 'xl' ? 'right-4 bottom-4 gap-1.5' : 'right-1 bottom-1')}>
          {produto.cores.slice(0, 3).map((c) => (
            <span key={c.nome} className={cn('rounded-full ring-1 ring-black/15', tamanho === 'xl' ? 'size-4' : 'size-2')} style={{ background: c.hex }} />
          ))}
        </span>
      ) : null}
      {esgotado ? (
        // miniatura pequena: só a faixa vermelha (a linha já diz "Esgotado" por extenso)
        tamanho === 'xl' || tamanho === 'lg'
          ? <span className={cn('absolute inset-x-0 bottom-0 bg-esgotado/90 text-center font-semibold text-white', tamanho === 'xl' ? 'py-1.5 text-sm' : 'py-0.5 text-[10px]')}>Esgotado</span>
          : <span className="absolute inset-x-0 bottom-0 h-1.5 bg-esgotado" aria-hidden="true" />
      ) : null}
    </div>
  )
}

type Tom = 'ok' | 'baixo' | 'esgotado' | 'neutro' | 'marca'
const tons: Record<Tom, string> = {
  ok: 'bg-ok-suave text-[color-mix(in_oklch,var(--ok)_80%,black)] dark:text-ok',
  baixo: 'bg-baixo-suave text-[color-mix(in_oklch,var(--baixo)_75%,black)] dark:text-baixo',
  esgotado: 'bg-esgotado-suave text-esgotado',
  neutro: 'bg-muted text-muted-foreground',
  marca: 'bg-marca-suave text-marca',
}
const pontos: Record<Tom, string> = { ok: 'bg-ok', baixo: 'bg-baixo', esgotado: 'bg-esgotado', neutro: 'bg-muted-foreground/60', marca: 'bg-marca' }

export function Selo({ tom = 'neutro', children, ponto = true, className }: { tom?: Tom; children: React.ReactNode; ponto?: boolean; className?: string }) {
  return (
    <span className={cn('inline-flex h-6 shrink-0 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium whitespace-nowrap', tons[tom], className)}>
      {ponto ? <span className={cn('size-1.5 rounded-full', pontos[tom])} aria-hidden="true" /> : null}
      {children}
    </span>
  )
}

export function SeloProduto({ produto }: { produto: Produto }) {
  if (produto.status === 'rascunho') return <Selo tom="neutro">Rascunho</Selo>
  const e = estadoProduto(produto)
  if (e === 'esgotado') return <Selo tom="esgotado">Esgotado</Selo>
  if (e === 'baixo') return <Selo tom="baixo">Repor</Selo>
  return <Selo tom="ok">Ativo</Selo>
}

/** Pílula de quantidade com algarismos de mesma largura (vermelha em 0, âmbar no mínimo). */
export function Qtd({ n, minimo = 0, className }: { n: number; minimo?: number; className?: string }) {
  return (
    <span className={cn(
      'numeros inline-flex h-8 min-w-11 items-center justify-center rounded-full border px-2.5 text-sm font-semibold',
      n === 0 ? 'border-esgotado/30 bg-esgotado-suave text-esgotado' : n <= minimo ? 'border-baixo/40 bg-baixo-suave text-[color-mix(in_oklch,var(--baixo)_70%,black)] dark:text-baixo' : 'border-border bg-card text-foreground',
      className,
    )}>{n}</span>
  )
}

export function Vazio({ arte, titulo, texto, acao, className }: { arte: React.ReactNode; titulo: string; texto: string; acao?: React.ReactNode; className?: string }) {
  return (
    <div className={cn('entrar flex flex-col items-center px-6 py-10 text-center text-foreground', className)}>
      <div className="mb-4 text-foreground">{arte}</div>
      <h3 className="text-base font-semibold">{titulo}</h3>
      <p className="mt-1 max-w-xs text-sm text-pretty text-muted-foreground">{texto}</p>
      {acao ? <div className="mt-5">{acao}</div> : null}
    </div>
  )
}

const logoDoCanal: Record<Canal, string | null> = { loja: null, instagram: logos.instagram, whatsapp: logos.whatsapp, shopee: logos.shopee, tiktok: logos.tiktok }

export function LogoCanal({ canal, className }: { canal: Canal; className?: string }) {
  const src = logoDoCanal[canal]
  return (
    <span className={cn('inline-flex size-6 shrink-0 items-center justify-center rounded-md bg-white ring-1 ring-black/8', className)} title={nomesCanais[canal]}>
      {src ? <img src={src} alt={nomesCanais[canal]} className="size-[70%] object-contain" /> : <Store className="size-[70%] text-marca" aria-label={nomesCanais[canal]} />}
    </span>
  )
}

export function Avatar({ nome, className }: { nome: string; className?: string }) {
  const pessoa = equipe.find((e) => e.nome === nome)
  return (
    <span
      className={cn('inline-flex size-8 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold text-white ring-2 ring-background', className)}
      style={{ background: pessoa?.cor ?? '#64748b' }}
      aria-hidden="true"
    >{iniciais(nome)}</span>
  )
}

export function PilhaAvatares({ nomes, className }: { nomes: string[]; className?: string }) {
  return (
    <span className={cn('flex -space-x-2', className)}>
      {nomes.map((n) => <Avatar key={n} nome={n} className="size-7 text-[10px]" />)}
    </span>
  )
}

/** Título de bloco com rótulo pequeno em fonte mono acima (acabamento). */
export function TituloBloco({ rotulo, titulo, acao, id }: { rotulo?: string; titulo: string; acao?: React.ReactNode; id?: string }) {
  return (
    <div className="mb-3 flex items-end justify-between gap-3">
      <div>
        {rotulo ? <p className="rotulo mb-0.5">{rotulo}</p> : null}
        <h2 id={id} className="text-[17px] font-semibold">{titulo}</h2>
      </div>
      {acao}
    </div>
  )
}

export function Cartao({ className, ...props }: React.ComponentProps<'section'>) {
  return <section className={cn('rounded-2xl bg-card sombra-camadas', className)} {...props} />
}
