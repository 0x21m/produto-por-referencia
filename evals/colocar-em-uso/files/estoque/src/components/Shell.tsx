/**
 * Moldura do app: menu lateral no computador, dock flutuante no celular (busca, 4 destinos e "+"),
 * busca com Ctrl K e "/", confirmações, gavetas e avisos com Desfazer.
 */
import { useEffect, useMemo, useRef, useState } from 'react'
import type React from 'react'
import { ArrowDownToLine, ClipboardCheck, History, House, Plus, RotateCcw, Search, Settings, Shirt, ShoppingBag, Trash2 } from 'lucide-react'
import { Toaster } from '@/components/ui/sonner'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { useArara } from '@/lib/app'
import { ir, type Rota } from '@/lib/rota'
import { contagens, filtrar, total } from '@/lib/estoque'
import { brl, iniciais, normalizar } from '@/lib/formato'
import { cn } from '@/lib/utils'
import { Logo } from '@/marca/Logo'
import { Miniatura, PilhaAvatares } from './pecinhas'
import { Movimentar } from '@/telas/Movimentar'
import { FormProduto } from '@/telas/FormProduto'
import { equipe, tiposMov } from '@/conteudo'
import type { TipoMov } from '@/lib/tipos'

const destinos = [
  { tela: 'inicio', nome: 'Início', icone: House },
  { tela: 'produtos', nome: 'Produtos', icone: Shirt },
  { tela: 'historico', nome: 'Histórico', icone: History },
  { tela: 'ajustes', nome: 'Ajustes', icone: Settings },
] as const

const ehAtivo = (rota: Rota, tela: string) => rota.tela === tela || (tela === 'produtos' && rota.tela === 'produto') || (tela === 'ajustes' && rota.tela === 'lixeira')

export function Shell({ rota, children }: { rota: Rota; children: React.ReactNode }) {
  const { setBuscaAberta, gaveta, setGaveta } = useArara()

  // atalhos no computador: "/" ou Ctrl K abrem a busca; Esc fecha (as gavetas e diálogos já tratam o Esc)
  useEffect(() => {
    const aoTeclar = (e: KeyboardEvent) => {
      const alvo = e.target as HTMLElement
      const digitando = alvo.closest('input, textarea, select, [contenteditable="true"]')
      if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !digitando)) {
        e.preventDefault()
        setBuscaAberta(true)
      }
    }
    addEventListener('keydown', aoTeclar)
    return () => removeEventListener('keydown', aoTeclar)
  }, [setBuscaAberta])

  return (
    <div className="min-h-dvh bg-tinta lg:grid lg:grid-cols-[248px_1fr] lg:bg-pagina">
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-lg focus:bg-card focus:px-3 focus:py-2">Pular para o conteúdo</a>
      <MenuLateral rota={rota} />
      <div className="min-w-0 lg:bg-tinta">{children}</div>
      <Dock rota={rota} />
      <Busca />
      <Confirmar />
      <Movimentar aberto={gaveta?.tipo === 'movimentar'} aoFechar={() => setGaveta(null)} inicial={gaveta?.tipo === 'movimentar' ? gaveta : undefined} />
      <FormProduto aberto={gaveta?.tipo === 'produto'} aoFechar={() => setGaveta(null)} produto={gaveta?.tipo === 'produto' ? gaveta.produto : undefined} />
      <Toaster position="bottom-center" offset={{ bottom: 104 }} mobileOffset={{ bottom: 'calc(96px + env(safe-area-inset-bottom))' }} />
    </div>
  )
}

function MenuAcoes({ children, align = 'end', side = 'top' }: { children: React.ReactNode; align?: 'start' | 'end' | 'center'; side?: 'top' | 'bottom' | 'right' }) {
  const { abrirMovimentar, abrirFormProduto } = useArara()
  const itens: { tipo: TipoMov; icone: typeof ShoppingBag; texto: string }[] = [
    { tipo: 'venda', icone: ShoppingBag, texto: 'Tira do estoque' },
    { tipo: 'entrada', icone: ArrowDownToLine, texto: 'Chegou mercadoria' },
    { tipo: 'devolucao', icone: RotateCcw, texto: 'Troca ou devolução' },
    { tipo: 'ajuste', icone: ClipboardCheck, texto: 'Corrigir pela contagem' },
  ]
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>{children}</DropdownMenuTrigger>
      <DropdownMenuContent align={align} side={side} sideOffset={10} className="w-64 p-1.5">
        <DropdownMenuLabel className="rotulo">Registrar</DropdownMenuLabel>
        {itens.map(({ tipo, icone: I, texto }) => (
          <DropdownMenuItem key={tipo} onSelect={() => abrirMovimentar(tipo)} className="min-h-12 gap-3">
            <span className={cn('flex size-8 items-center justify-center rounded-lg', tipo === 'venda' ? 'bg-marca text-white' : 'bg-muted text-foreground')}><I className="size-4" /></span>
            <span><span className="block font-medium text-foreground">{tiposMov[tipo].nome}</span><span className="text-xs text-muted-foreground">{texto}</span></span>
          </DropdownMenuItem>
        ))}
        <DropdownMenuItem onSelect={() => abrirFormProduto()} className="min-h-12 gap-3">
          <span className="flex size-8 items-center justify-center rounded-lg bg-muted"><Plus className="size-4" /></span>
          <span><span className="block font-medium text-foreground">Novo produto</span><span className="text-xs text-muted-foreground">Cadastrar uma peça</span></span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function Dock({ rota }: { rota: Rota }) {
  const { setBuscaAberta, produtos } = useArara()
  const repor = contagens(produtos).baixo + contagens(produtos).esgotado
  return (
    <nav aria-label="Navegação principal" className="pb-seguro pointer-events-none fixed inset-x-0 bottom-0 z-40 flex items-end justify-center gap-1.5 px-2 lg:hidden">
      <button onClick={() => setBuscaAberta(true)} aria-label="Buscar peça"
        className="pointer-events-auto flex size-[52px] shrink-0 items-center justify-center rounded-full bg-card/95 text-foreground shadow-lg ring-1 ring-black/8 backdrop-blur-xl transition-transform active:scale-95 dark:ring-white/10">
        <Search className="size-[22px]" />
      </button>
      <div className="pointer-events-auto flex h-[60px] items-center gap-0 rounded-full bg-card/95 p-1 shadow-lg ring-1 ring-black/8 backdrop-blur-xl dark:ring-white/10">
        {destinos.map(({ tela, nome, icone: I }) => {
          const ativo = ehAtivo(rota, tela)
          return (
            <button key={tela} onClick={() => ir({ tela } as Rota)} aria-current={ativo ? 'page' : undefined} aria-label={nome}
              className={cn('relative flex h-12 w-[56px] flex-col items-center justify-center gap-0.5 rounded-full transition-colors active:scale-95',
                ativo ? 'bg-accent text-foreground' : 'text-muted-foreground')}>
              <I className="size-[21px]" strokeWidth={ativo ? 2.2 : 1.8} />
              <span className="text-[10px] leading-none font-medium">{nome}</span>
              {tela === 'produtos' && repor > 0 ? <span className="absolute top-1.5 right-3 size-2 rounded-full bg-baixo ring-2 ring-card" aria-hidden="true" /> : null}
            </button>
          )
        })}
      </div>
      <MenuAcoes>
        <button aria-label="Registrar venda, entrada ou novo produto"
          className="pointer-events-auto flex size-[52px] shrink-0 items-center justify-center rounded-full bg-marca text-white shadow-lg shadow-marca/30 transition-transform active:scale-95">
          <Plus className="size-6" strokeWidth={2.4} />
        </button>
      </MenuAcoes>
    </nav>
  )
}

function MenuLateral({ rota }: { rota: Rota }) {
  const { loja, produtos, lixeira, setBuscaAberta } = useArara()
  const c = contagens(produtos)
  const contador: Record<string, number | undefined> = { produtos: produtos.length }
  return (
    <aside className="sticky top-0 hidden h-dvh flex-col border-r bg-sidebar px-3 py-4 lg:flex">
      <div className="px-2"><Logo /></div>
      <button className="mt-5 flex h-10 items-center gap-2 rounded-xl border bg-card px-3 text-left text-sm text-muted-foreground shadow-xs hover:bg-accent" onClick={() => setBuscaAberta(true)}>
        <Search className="size-4" /> Buscar peça
        <kbd className="ml-auto rounded-md border bg-muted px-1.5 font-mono text-[11px]">Ctrl K</kbd>
      </button>
      <MenuAcoes align="start" side="bottom">
        <button className="mt-2 flex h-10 items-center justify-center gap-2 rounded-xl bg-marca text-sm font-semibold text-white shadow-sm hover:bg-marca/90">
          <Plus className="size-4" /> Registrar
        </button>
      </MenuAcoes>
      <nav aria-label="Navegação principal" className="mt-5 flex flex-col gap-0.5">
        {destinos.map(({ tela, nome, icone: I }) => {
          const ativo = ehAtivo(rota, tela)
          return (
            <a key={tela} href={`#${tela}`} aria-current={ativo ? 'page' : undefined}
              className={cn('flex h-10 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors', ativo ? 'bg-sidebar-accent text-foreground' : 'text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground')}>
              <I className="size-[18px]" /> {nome}
              {contador[tela] ? <span className="numeros ml-auto text-xs text-muted-foreground">{contador[tela]}</span> : null}
            </a>
          )
        })}
      </nav>
      <div className="mt-6 px-3">
        <p className="rotulo mb-2">Atenção</p>
        <a href="#produtos" onClick={() => sessionStorage.setItem('arara:filtro', 'baixo')} className="flex h-9 items-center gap-2 rounded-lg text-sm text-muted-foreground hover:text-foreground">
          <span className="size-2 rounded-full bg-baixo" /> Para repor <span className="numeros ml-auto">{c.baixo}</span>
        </a>
        <a href="#produtos" onClick={() => sessionStorage.setItem('arara:filtro', 'esgotado')} className="flex h-9 items-center gap-2 rounded-lg text-sm text-muted-foreground hover:text-foreground">
          <span className="size-2 rounded-full bg-esgotado" /> Esgotados <span className="numeros ml-auto">{c.esgotado}</span>
        </a>
        <a href="#lixeira" className="flex h-9 items-center gap-2 rounded-lg text-sm text-muted-foreground hover:text-foreground">
          <Trash2 className="size-3.5" /> Lixeira <span className="numeros ml-auto">{lixeira.length}</span>
        </a>
      </div>
      <div className="mt-auto rounded-2xl border bg-card p-3">
        <div className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-lg bg-marca text-xs font-bold text-white">{iniciais(loja.nome)}</span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{loja.nome}</p>
            <p className="truncate text-xs text-muted-foreground">{loja.cidade}</p>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <PilhaAvatares nomes={equipe.map((e) => e.nome)} />
          <span className="text-xs text-muted-foreground">{equipe.length} na equipe</span>
        </div>
      </div>
    </aside>
  )
}

function Busca() {
  const { buscaAberta, setBuscaAberta, produtos } = useArara()
  const [texto, setTexto] = useState('')
  const [foco, setFoco] = useState(0)
  const lista = useRef<HTMLUListElement>(null)
  const resultados = useMemo(() => (texto ? filtrar(produtos, { busca: texto }) : filtrar(produtos, { ordem: 'recentes' })).slice(0, 8), [texto, produtos])
  const atalhos = [
    { nome: 'Início', rota: { tela: 'inicio' } as Rota }, { nome: 'Produtos', rota: { tela: 'produtos' } as Rota },
    { nome: 'Histórico', rota: { tela: 'historico' } as Rota }, { nome: 'Ajustes', rota: { tela: 'ajustes' } as Rota }, { nome: 'Lixeira', rota: { tela: 'lixeira' } as Rota },
  ].filter((a) => texto && normalizar(a.nome).includes(normalizar(texto)))
  const abrir = (r: Rota) => { setBuscaAberta(false); setTexto(''); ir(r) }
  const itens = [...resultados.map((p) => ({ id: p.id, rota: { tela: 'produto', id: p.id } as Rota })), ...atalhos.map((a) => ({ id: a.nome, rota: a.rota }))]

  return (
    <Dialog open={buscaAberta} onOpenChange={(a) => { setBuscaAberta(a); if (!a) setTexto('') }}>
      <DialogContent showCloseButton={false} className="top-3 max-w-[calc(100%-1.5rem)] translate-y-0 gap-0 overflow-hidden rounded-2xl p-0 sm:top-[12vh] sm:max-w-lg">
        <DialogTitle className="sr-only">Buscar peça</DialogTitle>
        <DialogDescription className="sr-only">Digite o nome, a cor ou o código da peça. Use as setas para escolher e Enter para abrir.</DialogDescription>
        <div className="flex items-center gap-2 border-b px-4">
          <Search className="size-5 text-muted-foreground" />
          <input
            autoFocus value={texto} onChange={(e) => { setTexto(e.target.value); setFoco(0) }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') { e.preventDefault(); setFoco((f) => Math.min(itens.length - 1, f + 1)) }
              if (e.key === 'ArrowUp') { e.preventDefault(); setFoco((f) => Math.max(0, f - 1)) }
              if (e.key === 'Enter' && itens[foco]) abrir(itens[foco].rota)
            }}
            placeholder="Buscar por nome, cor ou código" aria-label="Buscar peça"
            className="h-14 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
          />
          <button onClick={() => setBuscaAberta(false)} className="rounded-md px-2 py-1 text-sm font-medium text-muted-foreground hover:bg-accent">Fechar</button>
        </div>
        <ul ref={lista} className="max-h-[60vh] overflow-y-auto p-2" role="listbox" aria-label="Resultados">
          {!texto ? <li className="rotulo px-2 pt-1 pb-2">Mexidas por último</li> : null}
          {resultados.map((p, i) => (
            <li key={p.id} role="option" aria-selected={foco === i}>
              <button onClick={() => abrir({ tela: 'produto', id: p.id })} onMouseMove={() => setFoco(i)}
                className={cn('flex w-full items-center gap-3 rounded-xl p-2 text-left', foco === i && 'bg-accent')}>
                <Miniatura produto={p} tamanho="sm" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[15px] font-medium">{p.nome}</span>
                  <span className="block truncate text-xs text-muted-foreground">{p.sku} · {total(p)} em estoque · {brl(p.preco)}</span>
                </span>
              </button>
            </li>
          ))}
          {atalhos.map((a, j) => (
            <li key={a.nome} role="option" aria-selected={foco === resultados.length + j}>
              <button onClick={() => abrir(a.rota)} className={cn('flex w-full items-center gap-3 rounded-xl p-3 text-left text-sm', foco === resultados.length + j && 'bg-accent')}>
                Ir para <b>{a.nome}</b>
              </button>
            </li>
          ))}
          {texto && !itens.length ? (
            <li className="px-3 py-8 text-center text-sm text-muted-foreground">Nenhuma peça com “{texto}”. Tente a cor ou o código.</li>
          ) : null}
        </ul>
        <div className="hidden items-center gap-3 border-t px-4 py-2 text-xs text-muted-foreground sm:flex">
          <span><kbd className="rounded border bg-muted px-1 font-mono">↑</kbd> <kbd className="rounded border bg-muted px-1 font-mono">↓</kbd> escolher</span>
          <span><kbd className="rounded border bg-muted px-1 font-mono">Enter</kbd> abrir</span>
          <span><kbd className="rounded border bg-muted px-1 font-mono">Esc</kbd> fechar</span>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function Confirmar() {
  const { confirmacao, setConfirmacao } = useArara()
  const fechar = (ok: boolean) => { confirmacao?.resolver(ok); setConfirmacao(null) }
  return (
    <AlertDialog open={!!confirmacao} onOpenChange={(a) => { if (!a) fechar(false) }}>
      <AlertDialogContent className="rounded-2xl">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-[17px] font-semibold">{confirmacao?.titulo}</AlertDialogTitle>
          <AlertDialogDescription className="text-pretty">{confirmacao?.texto}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="rounded-b-2xl">
          <AlertDialogCancel onClick={() => fechar(false)}>Cancelar</AlertDialogCancel>
          <AlertDialogAction
            onClick={() => fechar(true)}
            // o merge de classes do shadcn não conhece as cores do projeto: '!' garante o vermelho
            className={confirmacao?.destrutivo ? '!bg-esgotado !text-white hover:!bg-esgotado/90' : ''}
          >{confirmacao?.acao}</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
