/**
 * Moldura de cada tela, igual em todas: faixa escura em cima (loja, salvamento, sino, perfil,
 * título e barra de ferramentas da tela) e a folha clara com cantos arredondados por cima,
 * como na Shopify (referencias/base.md).
 */
import type React from 'react'
import { Bell, Check, ChevronDown, CloudOff, Moon, Settings, Sun, Trash2, Download, Store } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useAgora, useArara, useProdutosPorId } from '@/lib/app'
import { ir } from '@/lib/rota'
import { paraRepor, rotuloChave } from '@/lib/estoque'
import { iniciais, relativo } from '@/lib/formato'
import { tentarSalvarDeNovo } from '@/lib/dados'
import { equipe, pessoaAtual } from '@/conteudo'
import { Avatar, Miniatura } from './pecinhas'
import { cn } from '@/lib/utils'

export function Tela({ titulo, seletor, acoes, ferramentas, voltar, children, larguraFolha }: {
  titulo: React.ReactNode
  /** menu que abre ao tocar no título (ex.: escolher categoria) */
  seletor?: React.ReactNode
  acoes?: React.ReactNode
  ferramentas?: React.ReactNode
  voltar?: React.ReactNode
  children: React.ReactNode
  larguraFolha?: string
}) {
  return (
    <div className="flex min-h-dvh flex-col lg:min-h-0">
      <header className="textura-pontos bg-tinta pt-seguro text-white">
        <div className="mx-auto flex h-14 max-w-5xl items-center gap-2 px-4 lg:hidden">
          <SeletorLoja />
          <div className="ml-auto flex items-center gap-1">
            <Notificacoes />
            <Perfil />
          </div>
        </div>
        <div className="mx-auto hidden h-16 max-w-5xl items-center gap-3 px-6 lg:flex">
          <Salvamento />
          <div className="ml-auto flex items-center gap-1.5">
            <Notificacoes />
            <Perfil />
          </div>
        </div>
        <div className={cn('mx-auto max-w-5xl px-4 pb-4 lg:px-6', larguraFolha)}>
          {voltar}
          <div className="flex min-h-11 items-center gap-2">
            {seletor ?? <h1 className="truncate text-[28px] leading-tight font-semibold tracking-[-0.03em]">{titulo}</h1>}
            <div className="ml-auto flex shrink-0 items-center gap-2">{acoes}</div>
          </div>
          {ferramentas ? <div className="mt-3">{ferramentas}</div> : null}
        </div>
      </header>
      <main className="relative -mt-0 flex-1 rounded-t-[24px] bg-pagina pb-32 lg:pb-12" id="conteudo">
        <div className={cn('mx-auto max-w-5xl px-4 pt-5 lg:px-6 lg:pt-6', larguraFolha)}>{children}</div>
      </main>
    </div>
  )
}

/** Botão claro sobre a faixa escura. */
export function BotaoFaixa({ className, ...props }: React.ComponentProps<typeof Button>) {
  return <Button variant="ghost" className={cn('text-white hover:bg-white/10 hover:text-white aria-expanded:bg-white/10 aria-expanded:text-white', className)} {...props} />
}

function SeletorLoja() {
  const { loja } = useArara()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="-ml-1 flex min-h-11 items-center gap-2 rounded-xl px-1.5 text-left hover:bg-white/10" aria-label={`Loja: ${loja.nome}. Abrir opções da loja`}>
          <span className="flex size-8 items-center justify-center rounded-lg bg-marca text-[12px] font-bold text-white">{iniciais(loja.nome)}</span>
          <span className="min-w-0">
            <span className="block max-w-[46vw] truncate text-[15px] leading-tight font-semibold">{loja.nome}</span>
            <Salvamento compacto />
          </span>
          <ChevronDown className="size-4 opacity-70" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-64">
        <DropdownMenuLabel className="flex items-center gap-2.5 py-2">
          <span className="flex size-9 items-center justify-center rounded-lg bg-marca text-xs font-bold text-white">{iniciais(loja.nome)}</span>
          <span><span className="block font-semibold text-foreground">{loja.nome}</span><span className="text-xs font-normal text-muted-foreground">{loja.cidade}</span></span>
          <Check className="ml-auto size-4 text-marca" />
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => ir({ tela: 'ajustes' })}><Store /> Editar dados da loja</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function Salvamento({ compacto = false }: { compacto?: boolean }) {
  const { salvamento } = useArara()
  const agora = useAgora(30_000)
  if (salvamento.estado === 'erro') {
    return (
      <button onClick={() => void tentarSalvarDeNovo()} className="flex items-center gap-1 text-xs font-medium text-[oklch(0.82_0.12_60)] underline-offset-2 hover:underline">
        <CloudOff className="size-3.5" /> Não salvou: tentar de novo
      </button>
    )
  }
  return (
    <span className={cn('flex items-center gap-1 text-white/60', compacto ? 'text-[11px]' : 'text-xs')} aria-live="polite">
      <span className="size-1.5 rounded-full bg-[oklch(0.78_0.15_155)]" aria-hidden="true" />
      Salvo {relativo(salvamento.quando, agora) === 'agora' ? 'agora' : relativo(salvamento.quando, agora)}
    </span>
  )
}

function Notificacoes() {
  const { produtos, historico, loja, salvarLoja } = useArara()
  const porId = useProdutosPorId()
  const agora = useAgora()
  const repor = paraRepor(produtos)
  const deOutros = historico.filter((h) => h.pessoa && h.pessoa !== pessoaAtual && h.quando > loja.lidasAte).slice(0, 4)
  const novas = deOutros.length + repor.filter((r) => r.chaves.some((k) => (r.produto.estoque[k] ?? 0) === 0)).length
  return (
    <DropdownMenu onOpenChange={(aberto) => { if (!aberto && deOutros.length) void salvarLoja({ lidasAte: Date.now() }, { silencioso: true }) }}>
      <DropdownMenuTrigger asChild>
        <BotaoFaixa size="icon" className="relative rounded-full" aria-label={novas ? `Notificações: ${novas} novas` : 'Notificações'}>
          <Bell className="size-5" />
          {novas ? <span className="numeros absolute top-1 right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-sol px-1 text-[10px] font-bold text-tinta">{novas > 9 ? '9+' : novas}</span> : null}
        </BotaoFaixa>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[min(92vw,360px)] p-0">
        <div className="flex items-center justify-between px-3 pt-3 pb-2">
          <p className="text-sm font-semibold text-foreground">Notificações</p>
          <span className="rotulo">{novas} novas</span>
        </div>
        {deOutros.length ? (
          <>
            <DropdownMenuLabel className="rotulo px-3 pt-1">Da equipe</DropdownMenuLabel>
            {deOutros.map((h) => (
              <DropdownMenuItem key={h.id} onSelect={() => porId.has(h.itemId) && ir({ tela: 'produto', id: h.itemId })} className="mx-1 items-start gap-2.5 py-2">
                <Avatar nome={h.pessoa!} className="size-7 text-[10px] ring-0" />
                <span className="min-w-0 text-[13px] leading-snug">
                  <span className="block font-medium text-foreground">{h.resumo}</span>
                  <span className="block text-xs text-muted-foreground">{h.pessoa!.split(' ')[0]} · {relativo(h.quando, agora)}</span>
                </span>
              </DropdownMenuItem>
            ))}
          </>
        ) : null}
        <DropdownMenuLabel className="rotulo px-3 pt-2">Para repor</DropdownMenuLabel>
        {repor.slice(0, 4).map(({ produto: p, chaves }) => (
          <DropdownMenuItem key={p.id} onSelect={() => ir({ tela: 'produto', id: p.id })} className="mx-1 gap-2.5 py-2">
            <Miniatura produto={p} tamanho="sm" />
            <span className="min-w-0 text-[13px] leading-snug">
              <span className="block truncate font-medium text-foreground">{p.nome}</span>
              <span className="block truncate text-xs text-muted-foreground">{chaves.slice(0, 3).map((k) => `${rotuloChave(p, k)}: ${p.estoque[k] ?? 0}`).join(' · ')}</span>
            </span>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator className="mb-0" />
        <DropdownMenuItem onSelect={() => ir({ tela: 'historico' })} className="m-1 justify-center font-medium text-marca">Ver tudo no histórico</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function Perfil() {
  const { loja, salvarLoja } = useArara()
  const eu = equipe.find((e) => e.nome === pessoaAtual)!
  const escuro = loja.tema === 'escuro'
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="flex size-11 items-center justify-center rounded-full hover:bg-white/10" aria-label={`Perfil de ${eu.nome}`}>
          <Avatar nome={eu.nome} className="ring-white/20" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuLabel className="py-2">
          <span className="block font-semibold text-foreground">{eu.nome}</span>
          <span className="text-xs font-normal text-muted-foreground">{eu.papel} · {loja.nome}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => ir({ tela: 'ajustes' })}><Settings /> Ajustes</DropdownMenuItem>
        <DropdownMenuItem onSelect={() => void salvarLoja({ tema: escuro ? 'claro' : 'escuro' }, { silencioso: true })}>
          {escuro ? <Sun /> : <Moon />} {escuro ? 'Tema claro' : 'Tema escuro'}
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => { ir({ tela: 'ajustes' }); setTimeout(() => document.getElementById('backup')?.scrollIntoView({ behavior: 'smooth' }), 80) }}><Download /> Fazer backup</DropdownMenuItem>
        <DropdownMenuItem onSelect={() => ir({ tela: 'lixeira' })}><Trash2 /> Lixeira</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
