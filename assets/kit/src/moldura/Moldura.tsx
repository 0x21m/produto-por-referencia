/**
 * Moldura padrão de um app (modo Operar): é o encanamento, não a cara do produto.
 * - Computador: menu lateral com o botão Criar, os destinos e o status de salvamento.
 * - Celular: cabeçalho com menu (gaveta lateral), barra de ferramentas da tela, dock embaixo e botão +.
 * - Em todo tamanho: busca (Ctrl K ou /), notificações, perfil com tema, confirmação global.
 * Se a base do produto organiza a navegação de outro jeito, siga a base e adapte este arquivo.
 */
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { ArrowLeft, Bell, Cloud, CloudOff, History, Loader2, Menu, Moon, Plus, Search, Settings, Sun, Trash2, type LucideIcon } from 'lucide-react'
import { useTheme } from 'next-themes'
import { cn } from '@/lib/utils'
import { criar, destinos, produto } from '@/conteudo'
import { abrir, dados, ir, mudarPrefs, responderConfirmacao, useAbertos, usePedidoConfirmacao, usePrefs, useRota, useStatusSalvamento } from '@/lib/estado'
import { Logo } from '@/marca/Logo'
import { Avatar, relativo, Vazio } from './comuns'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog'

export type Aviso = { id: string; titulo: string; texto: string; quando?: string; icone?: LucideIcon; abrir: () => void }
export type ItemBusca = { grupo: string; valor: string; rotulo: string; detalhe?: string; abrir: () => void }
const Contexto = createContext<{ avisos: Aviso[]; busca: ItemBusca[] }>({ avisos: [], busca: [] })

const EXTRAS = [
  { rota: 'historico', nome: 'Histórico', icone: History },
  { rota: 'lixeira', nome: 'Lixeira', icone: Trash2 },
]
/** Sub-rotas seguem o destino: "#itens-i1" acende "Itens". */
const ativo = (rota: string, destino: string) => rota === destino || rota.startsWith(`${destino}-`)

/* ---------- Status de salvamento ---------- */
export function IndicadorSalvo({ className }: { className?: string }) {
  const status = useStatusSalvamento()
  if (status === 'erro')
    return (
      <button onClick={() => dados.tentarDeNovo()} className={cn('flex items-center gap-1.5 text-xs font-medium text-destructive', className)}>
        <CloudOff className="size-3.5" /> Não salvou: tentar de novo
      </button>
    )
  return (
    <span role="status" className={cn('flex items-center gap-1.5 text-xs text-muted-foreground', className)}>
      {status === 'salvando' ? <Loader2 className="size-3.5 animate-spin" /> : <Cloud className="size-3.5" />}
      {status === 'salvando' ? 'Salvando…' : 'Salvo neste aparelho'}
    </span>
  )
}

/* ---------- Busca (Ctrl K ou /) ---------- */
function Busca() {
  const { busca } = useAbertos()
  const { busca: itens } = useContext(Contexto)
  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      const alvo = e.target as HTMLElement | null
      const digitando = /input|textarea|select/i.test(alvo?.tagName ?? '') || alvo?.isContentEditable
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !digitando)) {
        e.preventDefault()
        abrir({ busca: true })
      }
    }
    addEventListener('keydown', tecla)
    return () => removeEventListener('keydown', tecla)
  }, [])
  const fechar = () => abrir({ busca: false })
  const grupos = [...new Set(itens.map((i) => i.grupo))]
  return (
    <CommandDialog open={!!busca} onOpenChange={(v) => abrir({ busca: v })} title="Buscar" description="Busque itens e telas">
      <Command>
        <CommandInput placeholder="Buscar…" />
        <CommandList className="max-h-[60vh]">
          <CommandEmpty>Nada encontrado. Tente outra palavra.</CommandEmpty>
          {grupos.map((g) => (
            <CommandGroup key={g} heading={g}>
              {itens.filter((i) => i.grupo === g).map((i) => (
                <CommandItem key={`${g}-${i.valor}`} value={`${i.rotulo} ${i.valor}`} onSelect={() => (fechar(), i.abrir())}>
                  <span className="truncate">{i.rotulo}</span>
                  {i.detalhe && <span className="ml-auto text-xs text-muted-foreground">{i.detalhe}</span>}
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
          <CommandGroup heading="Ir para">
            {[...destinos, ...EXTRAS].map((d) => (
              <CommandItem key={d.rota} value={`ir ${d.nome}`} onSelect={() => (fechar(), ir(d.rota))}>
                <d.icone /> {d.nome}
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </Command>
    </CommandDialog>
  )
}

/* ---------- Notificações ---------- */
function Notificacoes() {
  const { avisos } = useContext(Contexto)
  const { lidas } = usePrefs()
  const { notificacoes } = useAbertos()
  const novas = avisos.filter((a) => !lidas.includes(a.id))
  return (
    <Popover open={!!notificacoes} onOpenChange={(v) => abrir({ notificacoes: v })}>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative size-11 rounded-full" aria-label={`Notificações${novas.length ? `, ${novas.length} novas` : ''}`}>
          <Bell className="size-5" />
          {novas.length > 0 && (
            <span className="numeros absolute top-1 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground ring-2 ring-background">
              {novas.length > 9 ? '9+' : novas.length}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-[min(92vw,380px)] p-0">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <p className="font-semibold">Notificações</p>
          {novas.length > 0 && (
            <Button variant="ghost" size="sm" onClick={() => mudarPrefs({ lidas: [...lidas, ...novas.map((n) => n.id)] })}>
              Marcar todas como lidas
            </Button>
          )}
        </div>
        <div className="rolagem-contida max-h-[60vh] overflow-y-auto">
          {avisos.length === 0 && <Vazio icone={Bell} titulo="Tudo em dia" texto="Quando algo pedir sua atenção, avisamos aqui." />}
          {avisos.map((a) => {
            const Icone = a.icone ?? Bell
            const nova = !lidas.includes(a.id)
            return (
              <button
                key={a.id}
                className="flex w-full items-start gap-3 px-4 py-3 text-left hover:bg-muted/60 focus-visible:bg-muted/60 focus-visible:outline-none"
                onClick={() => (mudarPrefs({ lidas: [...new Set([...lidas, a.id])] }), abrir({ notificacoes: false }), a.abrir())}
              >
                <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                  <Icone className="size-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className={cn('block text-sm', nova ? 'font-semibold' : 'font-medium')}>{a.titulo}</span>
                  <span className="block text-sm text-muted-foreground">{a.texto}</span>
                  {a.quando && <span className="block text-xs text-muted-foreground">{relativo(a.quando)}</span>}
                </span>
                {nova && <span className="mt-2 size-2 shrink-0 rounded-full bg-primary" aria-label="Nova" />}
              </button>
            )
          })}
        </div>
      </PopoverContent>
    </Popover>
  )
}

/* ---------- Perfil: tema, ajustes, histórico, lixeira ---------- */
function MenuPerfil() {
  const { resolvedTheme, setTheme } = useTheme()
  const escuro = resolvedTheme === 'dark'
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="pressiona flex size-11 items-center justify-center rounded-full focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none" aria-label="Seu perfil e preferências">
          <Avatar nome={produto.dona.nome} className="size-9" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel className="flex items-center gap-3 py-2">
          <Avatar nome={produto.dona.nome} />
          <span className="min-w-0">
            <span className="block truncate font-semibold">{produto.dona.nome}</span>
            <span className="block truncate text-xs font-normal text-muted-foreground">{produto.dona.cargo}</span>
          </span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem onSelect={() => setTheme(escuro ? 'light' : 'dark')}>
            {escuro ? <Sun /> : <Moon />} Tema {escuro ? 'claro' : 'escuro'}
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => ir('ajustes')}>
            <Settings /> Ajustes e backup
          </DropdownMenuItem>
          {EXTRAS.map((e) => (
            <DropdownMenuItem key={e.rota} onSelect={() => ir(e.rota)}>
              <e.icone /> {e.nome}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/* ---------- Confirmação global (toda ação que muda ou apaga dados passa por aqui) ---------- */
function Confirmacao() {
  const p = usePedidoConfirmacao()
  return (
    <AlertDialog open={!!p} onOpenChange={(v) => !v && responderConfirmacao(false)}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{p?.titulo}</AlertDialogTitle>
          <AlertDialogDescription className={p?.descricao ? '' : 'sr-only'}>{p?.descricao ?? p?.titulo}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={() => responderConfirmacao(false)}>Voltar</AlertDialogCancel>
          <AlertDialogAction variant={p?.destrutiva ? 'destructive' : 'default'} onClick={() => responderConfirmacao(true)}>
            {p?.acao}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

/* ---------- Menu (coluna no computador, gaveta lateral no celular) ---------- */
function ConteudoMenu({ extra, aoEscolher }: { extra?: ReactNode; aoEscolher?: () => void }) {
  const rota = useRota()
  const link = (d: { rota: string; nome: string; icone: LucideIcon }, alto = 'h-11') => (
    <a
      key={d.rota}
      href={`#${d.rota}`}
      onClick={aoEscolher}
      aria-current={ativo(rota, d.rota) ? 'page' : undefined}
      className={cn('pressiona flex items-center gap-3 rounded-full px-4 text-sm font-medium hover:bg-muted', alto, ativo(rota, d.rota) && 'bg-accent text-accent-foreground hover:bg-accent')}
    >
      <d.icone className="size-[18px]" /> {d.nome}
    </a>
  )
  return (
    <div className="rolagem-contida flex h-full flex-col gap-5 overflow-y-auto px-3 pb-4">
      {criar.length > 0 && (
        <div className="hidden lg:block">
          <BotaoCriar />
        </div>
      )}
      <nav className="space-y-0.5" aria-label="Telas">
        {destinos.map((d) => link(d))}
      </nav>
      {extra}
      <div className="mt-auto space-y-0.5 border-t pt-3">
        {EXTRAS.map((e) => link(e, 'h-10'))}
        <IndicadorSalvo className="px-4 pt-2" />
      </div>
    </div>
  )
}

/* ---------- Criar: botão no menu (computador) e botão + (celular) ---------- */
function BotaoCriar() {
  if (criar.length === 1)
    return (
      <Button size="lg" className="pressiona h-14 gap-3 rounded-2xl px-5 text-base shadow-md" onClick={() => abrir({ [criar[0].gaveta]: true })}>
        <Plus className="size-5" /> {criar[0].nome}
      </Button>
    )
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button size="lg" className="pressiona h-14 gap-3 rounded-2xl px-5 text-base shadow-md">
          <Plus className="size-5" /> Criar
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-56">
        <DropdownMenuGroup>
          {criar.map((o) => (
            <DropdownMenuItem key={o.nome} onSelect={() => abrir({ [o.gaveta]: true })} className="h-10">
              <o.icone /> {o.nome}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function BotaoMais() {
  const [aberto, setAberto] = useState(false)
  useEffect(() => {
    if (!aberto) return
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setAberto(false)
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  }, [aberto])
  if (!criar.length) return null
  const unico = criar.length === 1
  return (
    <>
      <div aria-hidden onClick={() => setAberto(false)} className={cn('fixed inset-0 z-30 bg-background/70 backdrop-blur-[2px] transition-opacity duration-200 lg:hidden', aberto ? 'opacity-100' : 'pointer-events-none opacity-0')} />
      <div className="pointer-events-none fixed right-4 z-40 flex flex-col items-end gap-3 lg:hidden" style={{ bottom: 'calc(env(safe-area-inset-bottom) + 84px)' }}>
        {!unico &&
          criar.map((o, i) => (
            <button
              key={o.nome}
              tabIndex={aberto ? 0 : -1}
              aria-hidden={!aberto}
              onClick={() => (setAberto(false), abrir({ [o.gaveta]: true }))}
              className={cn('pressiona flex h-12 items-center gap-2.5 rounded-2xl bg-accent px-4 text-sm font-semibold text-accent-foreground shadow-sm transition-all duration-200 ease-out', aberto ? 'pointer-events-auto translate-y-0 opacity-100' : 'translate-y-3 opacity-0')}
              style={{ transitionDelay: aberto ? `${(criar.length - 1 - i) * 40}ms` : '0ms' }}
            >
              <o.icone className="size-[18px]" /> {o.nome}
            </button>
          ))}
        <button
          onClick={() => (unico ? abrir({ [criar[0].gaveta]: true }) : setAberto((v) => !v))}
          aria-expanded={unico ? undefined : aberto}
          aria-label={unico ? criar[0].nome : aberto ? 'Fechar opções' : 'Criar'}
          className="pressiona pointer-events-auto flex size-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg"
        >
          <Plus className={cn('size-6 transition-transform duration-200', aberto && 'rotate-45')} />
        </button>
      </div>
    </>
  )
}

/* ---------- Dock (celular) ---------- */
function Dock() {
  const rota = useRota()
  return (
    <nav className="pb-seguro fixed inset-x-0 bottom-0 z-30 border-t bg-background/95 backdrop-blur lg:hidden" aria-label="Telas principais">
      <div className="mx-auto grid h-16 max-w-lg" style={{ gridTemplateColumns: `repeat(${destinos.length}, minmax(0, 1fr))` }}>
        {destinos.map((d) => {
          const aqui = ativo(rota, d.rota)
          return (
            <a key={d.rota} href={`#${d.rota}`} aria-current={aqui ? 'page' : undefined} className="group flex flex-col items-center justify-center gap-1 text-[11px] font-medium outline-none">
              <span className={cn('flex h-8 w-14 items-center justify-center rounded-full transition-colors duration-200 group-focus-visible:ring-2 group-focus-visible:ring-ring', aqui ? 'bg-accent text-accent-foreground' : 'text-muted-foreground group-active:bg-muted')}>
                <d.icone className="size-5" strokeWidth={aqui ? 2.3 : 1.9} />
              </span>
              <span className={aqui ? 'text-foreground' : 'text-muted-foreground'}>{d.nome}</span>
            </a>
          )
        })}
      </div>
    </nav>
  )
}

/* ---------- Cabeçalho de cada tela ---------- */
export function Cabecalho({ titulo, centro, direita, barra, voltar }: {
  titulo?: ReactNode
  /** Troca o título por outro conteúdo (seletor de mês, abas). */
  centro?: ReactNode
  /** Ações próprias da tela, antes da busca e do perfil. */
  direita?: ReactNode
  /** Barra de ferramentas logo abaixo do cabeçalho (filtros, abas, ordenação). */
  barra?: ReactNode
  /** Mostra a seta de voltar no lugar do menu (telas de detalhe). */
  voltar?: () => void
}) {
  const [menu, setMenu] = useState(false)
  return (
    <header className="pt-seguro sticky top-0 z-20 bg-background/95 backdrop-blur">
      <div className="flex h-16 items-center gap-1 px-2 lg:px-4">
        {voltar ? (
          <Button variant="ghost" size="icon" className="size-11 rounded-full" onClick={voltar} aria-label="Voltar">
            <ArrowLeft className="size-5" />
          </Button>
        ) : (
          <Button variant="ghost" size="icon" className="size-11 rounded-full lg:hidden" onClick={() => setMenu(true)} aria-label="Abrir menu">
            <Menu className="size-5" />
          </Button>
        )}
        <div className="flex min-w-0 flex-1 items-center gap-2">{centro ?? <h1 className="truncate px-1 text-[22px] font-semibold tracking-tight">{titulo}</h1>}</div>
        <button onClick={() => abrir({ busca: true })} className="pressiona hidden h-11 w-64 items-center gap-2 rounded-full bg-muted px-4 text-sm text-muted-foreground hover:bg-muted/70 md:flex">
          <Search className="size-4 shrink-0" /> Buscar
          <kbd className="ml-auto rounded-md border bg-background px-1.5 py-0.5 font-sans text-[11px]">Ctrl K</kbd>
        </button>
        <Button variant="ghost" size="icon" className="size-11 rounded-full md:hidden" onClick={() => abrir({ busca: true })} aria-label="Buscar">
          <Search className="size-5" />
        </Button>
        {direita}
        <Notificacoes />
        <MenuPerfil />
      </div>
      {barra && <div className="border-b px-2 pb-2 lg:px-4">{barra}</div>}
      <Sheet open={menu} onOpenChange={setMenu}>
        <SheetContent side="left" className="w-[86vw] max-w-80 gap-0 p-0">
          <SheetHeader className="px-5 pt-5 pb-4">
            <SheetTitle>
              <Logo />
            </SheetTitle>
            <SheetDescription className="sr-only">Telas do {produto.nome}</SheetDescription>
          </SheetHeader>
          <ConteudoMenu aoEscolher={() => setMenu(false)} />
        </SheetContent>
      </Sheet>
    </header>
  )
}

/* ---------- Moldura inteira ---------- */
export function Moldura({ children, avisos = [], busca = [], menuExtra }: { children: ReactNode; avisos?: Aviso[]; busca?: ItemBusca[]; menuExtra?: ReactNode }) {
  return (
    <Contexto.Provider value={{ avisos, busca }}>
      <div className="min-h-dvh lg:grid lg:grid-cols-[280px_1fr]">
        <aside className="sticky top-0 hidden h-dvh flex-col border-r bg-sidebar lg:flex">
          <a href={`#${destinos[0]?.rota ?? ''}`} className="flex h-16 items-center px-5" aria-label={`${produto.nome}, início`}>
            <Logo />
          </a>
          <ConteudoMenu extra={menuExtra} />
        </aside>
        <div className="min-w-0 pb-[calc(env(safe-area-inset-bottom)+80px)] lg:pb-0">{children}</div>
        <Dock />
        <BotaoMais />
        <Busca />
        <Confirmacao />
      </div>
    </Contexto.Provider>
  )
}
