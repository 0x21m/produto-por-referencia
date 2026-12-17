/** Produtos: a lista da Shopify (ficha F1), com filtros, ordem, seleção em massa (F10) e "+ Novo produto" (F4). */
import { useEffect, useMemo, useRef, useState } from 'react'
import type React from 'react'
import { ArrowUpDown, Check, ChevronDown, ClipboardCheck, ListChecks, Plus, Search, SlidersHorizontal, Tag, Trash2, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Skeleton } from '@/components/ui/skeleton'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { BotaoFaixa, Tela } from '@/components/Tela'
import { Cartao, Miniatura, SeloProduto, Vazio } from '@/components/pecinhas'
import { useArara } from '@/lib/app'
import { contagens, filtrar, total, type FiltroStatus, type Ordem } from '@/lib/estoque'
import { brl, plural } from '@/lib/formato'
import { cn } from '@/lib/utils'
import type { Produto } from '@/lib/tipos'
import { ArteAraraVazia, ArteBusca } from '@/marca/ilustracoes'
import { categorias, textos } from '@/conteudo'

const ordens: { id: Ordem; nome: string }[] = [
  { id: 'recentes', nome: 'Mexidos por último' }, { id: 'nome', nome: 'Nome (A–Z)' },
  { id: 'menor-estoque', nome: 'Menor estoque' }, { id: 'maior-estoque', nome: 'Maior estoque' },
]
const chips: { id: FiltroStatus; nome: string }[] = [
  { id: 'todos', nome: 'Todos' }, { id: 'baixo', nome: 'Repor' }, { id: 'esgotado', nome: 'Esgotados' }, { id: 'rascunho', nome: 'Rascunhos' },
]

export function Produtos({ selecionadoId, embutido = false }: { selecionadoId?: string; embutido?: boolean }) {
  const { produtos, carregando, abrirFormProduto, abrirMovimentar, paraLixeira, mudarCategoria, confirmar } = useArara()
  const [busca, setBusca] = useState('')
  const [status, setStatus] = useState<FiltroStatus>(() => {
    const f = sessionStorage.getItem('arara:filtro') as FiltroStatus | null
    sessionStorage.removeItem('arara:filtro')
    return f ?? 'todos'
  })
  const [categoria, setCategoria] = useState('')
  const [ordem, setOrdem] = useState<Ordem>('recentes')
  const [selecionando, setSelecionando] = useState(false)
  const [marcados, setMarcados] = useState<Set<string>>(new Set())
  const lista = useMemo(() => filtrar(produtos, { busca, status, categoria, ordem }), [produtos, busca, status, categoria, ordem])
  const cont = useMemo(() => contagens(produtos, categoria), [produtos, categoria])
  const filtroAtivo = !!categoria || status !== 'todos' || ordem !== 'recentes'
  const listaRef = useRef<HTMLUListElement>(null)

  // quando o menu lateral pede um filtro (Para repor / Esgotados) com a tela já aberta
  useEffect(() => {
    const aoMudar = () => {
      const f = sessionStorage.getItem('arara:filtro') as FiltroStatus | null
      if (f) { setStatus(f); sessionStorage.removeItem('arara:filtro') }
    }
    addEventListener('hashchange', aoMudar)
    return () => removeEventListener('hashchange', aoMudar)
  }, [])

  const selecionados = lista.filter((p) => marcados.has(p.id))
  const alternar = (id: string) => setMarcados((m) => { const n = new Set(m); if (n.has(id)) n.delete(id); else n.add(id); return n })
  const sairDaSelecao = () => { setSelecionando(false); setMarcados(new Set()) }

  const lixeiraEmMassa = async () => {
    const ok = await confirmar({
      titulo: `Mandar ${plural(selecionados.length, 'peça', 'peças')} para a lixeira?`,
      texto: 'Elas saem da lista e das contas do estoque. Dá para restaurar pela Lixeira, em Ajustes.',
      acao: 'Mandar para a lixeira', destrutivo: true,
    })
    if (ok) { await paraLixeira(selecionados); sairDaSelecao() }
  }
  const categoriaEmMassa = async (c: string) => {
    const ok = await confirmar({ titulo: `Mover ${plural(selecionados.length, 'peça', 'peças')} para ${c}?`, texto: 'A categoria muda em todas as peças marcadas.', acao: `Mover para ${c}` })
    if (ok) { await mudarCategoria(selecionados, c); sairDaSelecao() }
  }

  // setas andam na lista quando ela está em foco
  const aoTeclarLista = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    const itens = [...(listaRef.current?.querySelectorAll<HTMLElement>('[data-linha]') ?? [])]
    const i = itens.indexOf(document.activeElement as HTMLElement)
    const prox = itens[Math.max(0, Math.min(itens.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1)))]
    if (prox) { e.preventDefault(); prox.focus() }
  }

  const titulo = (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="-ml-1 flex min-h-11 items-center gap-1.5 rounded-xl px-1 text-left hover:bg-white/10" aria-label={`Categoria: ${categoria || 'todas'}. Trocar categoria`}>
          <h1 className="truncate text-[28px] leading-tight font-semibold tracking-[-0.03em]">{categoria || 'Produtos'}</h1>
          <ChevronDown className="mt-1 size-5 opacity-70" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-60">
        <DropdownMenuLabel className="rotulo">Categoria</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={categoria} onValueChange={setCategoria}>
          <DropdownMenuRadioItem value="">Todas <span className="numeros ml-auto pl-4 text-xs text-muted-foreground">{produtos.length}</span></DropdownMenuRadioItem>
          {categorias.map((c) => (
            <DropdownMenuRadioItem key={c} value={c}>{c} <span className="numeros ml-auto pl-4 text-xs text-muted-foreground">{produtos.filter((p) => p.categoria === c).length}</span></DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )

  const conteudo = (
    <>
      {carregando ? <Esqueleto /> : produtos.length === 0 ? (
        <Cartao><Vazio arte={<ArteAraraVazia />} titulo={textos.vazio.produtos.titulo} texto={textos.vazio.produtos.texto}
          acao={<Button size="lg" onClick={() => abrirFormProduto()}><Plus /> Novo produto</Button>} /></Cartao>
      ) : lista.length === 0 ? (
        <Cartao><Vazio arte={<ArteBusca />} titulo={textos.vazio.busca.titulo} texto={textos.vazio.busca.texto}
          acao={<Button variant="outline" onClick={() => { setBusca(''); setStatus('todos'); setCategoria('') }}>Limpar busca e filtros</Button>} /></Cartao>
      ) : (
        <Cartao className="overflow-hidden">
          <div className="flex items-center justify-between border-b px-4 py-2.5">
            <p className="text-[13px] text-muted-foreground"><b className="numeros font-semibold text-foreground">{lista.length}</b> {lista.length === 1 ? 'peça' : 'peças'} · <span className="numeros">{lista.reduce((s, p) => s + total(p), 0)}</span> no estoque</p>
            {selecionando ? (
              <button className="text-[13px] font-medium text-marca" onClick={() => setMarcados(selecionados.length === lista.length ? new Set() : new Set(lista.map((p) => p.id)))}>
                {selecionados.length === lista.length ? 'Desmarcar todos' : 'Selecionar todos'}
              </button>
            ) : (
              <button className="flex items-center gap-1 text-[13px] font-medium text-muted-foreground hover:text-foreground" onClick={() => setSelecionando(true)}>
                <ListChecks className="size-4" /> Selecionar
              </button>
            )}
          </div>
          <ul ref={listaRef} onKeyDown={aoTeclarLista} className="divide-y" aria-label="Lista de produtos">
            {lista.map((p) => (
              <LinhaProduto key={p.id} p={p} selecionando={selecionando} marcado={marcados.has(p.id)} ativo={p.id === selecionadoId}
                aoMarcar={() => alternar(p.id)} />
            ))}
          </ul>
        </Cartao>
      )}

      {selecionando ? (
        <div className="pb-seguro fixed inset-x-0 bottom-0 z-50 px-3 lg:bottom-6 lg:left-[248px]">
          <div className="entrar mx-auto flex max-w-xl items-center gap-1 rounded-2xl bg-tinta p-2 text-white shadow-2xl">
            <button onClick={sairDaSelecao} aria-label="Sair da seleção" className="flex size-11 items-center justify-center rounded-xl hover:bg-white/10"><X className="size-5" /></button>
            <span className="numeros flex-1 text-sm font-medium">{selecionados.length} {selecionados.length === 1 ? 'selecionada' : 'selecionadas'}</span>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <BotaoFaixa disabled={!selecionados.length} className="h-11"><Tag /> Categoria</BotaoFaixa>
              </DropdownMenuTrigger>
              <DropdownMenuContent side="top" align="end">
                <DropdownMenuLabel className="rotulo">Mover para</DropdownMenuLabel>
                {categorias.map((c) => <DropdownMenuItem key={c} onSelect={() => void categoriaEmMassa(c)}>{c}</DropdownMenuItem>)}
              </DropdownMenuContent>
            </DropdownMenu>
            <BotaoFaixa disabled={!selecionados.length} onClick={() => void lixeiraEmMassa()} className="h-11 text-[oklch(0.8_0.12_25)] hover:text-[oklch(0.85_0.12_25)]"><Trash2 /> Lixeira</BotaoFaixa>
          </div>
        </div>
      ) : null}
    </>
  )

  const ferramentas = (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <label className="flex h-11 flex-1 items-center gap-2 rounded-full bg-white/10 px-4 ring-white/30 focus-within:bg-white/15 focus-within:ring-2">
          <Search className="size-[18px] text-white/60" />
          <input value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar nome, cor ou código" aria-label="Buscar produto"
            className="min-w-0 flex-1 bg-transparent text-base text-white outline-none placeholder:text-white/50" />
          {busca ? <button onClick={() => setBusca('')} aria-label="Limpar busca" className="-mr-2 flex size-8 items-center justify-center rounded-full hover:bg-white/10"><X className="size-4" /></button> : null}
        </label>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <BotaoFaixa size="icon" className="relative size-11 rounded-full bg-white/10" aria-label="Ordenar e filtrar">
              <SlidersHorizontal className="size-[18px]" />
              {filtroAtivo ? <span className="absolute top-2 right-2 size-2 rounded-full bg-sol" aria-hidden="true" /> : null}
            </BotaoFaixa>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-60">
            <DropdownMenuLabel className="rotulo flex items-center gap-1.5"><ArrowUpDown className="size-3" /> Ordenar</DropdownMenuLabel>
            <DropdownMenuRadioGroup value={ordem} onValueChange={(v) => setOrdem(v as Ordem)}>
              {ordens.map((o) => <DropdownMenuRadioItem key={o.id} value={o.id}>{o.nome}</DropdownMenuRadioItem>)}
            </DropdownMenuRadioGroup>
            {filtroAtivo ? (
              <>
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={() => { setOrdem('recentes'); setStatus('todos'); setCategoria('') }}><X /> Limpar filtros</DropdownMenuItem>
              </>
            ) : null}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <div className="sem-barra -mx-4 flex gap-2 overflow-x-auto px-4" role="tablist" aria-label="Filtrar por situação">
        {chips.map((c) => (
          <button key={c.id} role="tab" aria-selected={status === c.id} onClick={() => setStatus(c.id)}
            className={cn('flex h-9 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-sm font-medium transition-colors', status === c.id ? 'bg-white text-tinta' : 'bg-white/10 text-white/80 hover:bg-white/15')}>
            {c.id === 'baixo' ? <span className="size-1.5 rounded-full bg-baixo" /> : c.id === 'esgotado' ? <span className="size-1.5 rounded-full bg-esgotado" /> : null}
            {c.nome} <span className={cn('numeros text-xs', status === c.id ? 'text-tinta/60' : 'text-white/50')}>{cont[c.id]}</span>
          </button>
        ))}
        {categoria ? (
          <button onClick={() => setCategoria('')} className="flex h-9 shrink-0 items-center gap-1 rounded-full bg-sol px-3 text-sm font-medium text-tinta" aria-label={`Tirar filtro de categoria ${categoria}`}>
            {categoria} <X className="size-3.5" />
          </button>
        ) : null}
      </div>
    </div>
  )

  if (embutido) {
    return (
      <div className="flex h-dvh flex-col">
        <div className="textura-pontos bg-tinta px-4 pt-4 pb-4 text-white">
          <div className="mb-3 flex items-center gap-2">{titulo}
            <Button size="sm" className="ml-auto rounded-full bg-white text-tinta hover:bg-white/90" onClick={() => abrirFormProduto()}><Plus /> Novo</Button>
          </div>
          {ferramentas}
        </div>
        <div className="flex-1 overflow-y-auto bg-pagina p-3">{conteudo}</div>
      </div>
    )
  }

  return (
    <Tela
      titulo="Produtos"
      seletor={titulo}
      acoes={
        <>
          <BotaoFaixa size="icon" className="rounded-full" aria-label="Contagem: corrigir estoque pelo que tem na arara" onClick={() => abrirMovimentar('ajuste')}><ClipboardCheck className="size-5" /></BotaoFaixa>
          <Button className="h-10 rounded-full bg-white px-4 text-tinta hover:bg-white/90" onClick={() => abrirFormProduto()}><Plus /> <span className="hidden sm:inline">Novo produto</span><span className="sm:hidden">Novo</span></Button>
        </>
      }
      ferramentas={ferramentas}
    >
      {conteudo}
    </Tela>
  )
}

function LinhaProduto({ p, selecionando, marcado, ativo, aoMarcar }: { p: Produto; selecionando: boolean; marcado: boolean; ativo: boolean; aoMarcar: () => void }) {
  const t = total(p)
  const conteudo = (
    <>
      {selecionando ? <Checkbox checked={marcado} tabIndex={-1} aria-hidden="true" className="size-5 rounded-md" /> : null}
      <Miniatura produto={p} />
      <span className="min-w-0 flex-1">
        <span className="line-clamp-2 text-[15px] leading-snug font-semibold">{p.nome}</span>
        <span className={cn('numeros block truncate text-[13px]', t === 0 ? 'font-medium text-esgotado' : 'text-muted-foreground')}>
          {t === 0 ? 'Esgotado' : `${t} ${t === 1 ? 'peça' : 'peças'}`}{p.tamanhos.length > 1 ? ` · ${p.tamanhos[0]} a ${p.tamanhos.at(-1)}` : ''}{p.cores.length > 1 ? ` · ${p.cores.length} cores` : ''}
        </span>
        <span className="numeros block text-[13px] text-muted-foreground">{brl(p.preco)} <span className="font-mono text-[11px] opacity-70">· {p.sku}</span></span>
      </span>
      <SeloProduto produto={p} />
    </>
  )
  return (
    <li>
      {selecionando ? (
        <button data-linha onClick={aoMarcar} aria-pressed={marcado} className={cn('flex w-full items-center gap-3 px-4 py-3 text-left', marcado && 'bg-marca-suave')}>
          {conteudo}{marcado ? <Check className="sr-only" /> : null}
        </button>
      ) : (
        <a data-linha href={`#produto-${p.id}`} aria-current={ativo ? 'true' : undefined}
          className={cn('flex items-center gap-3 px-4 py-3 transition-colors hover:bg-accent/50 focus-visible:bg-accent', ativo && 'bg-marca-suave hover:bg-marca-suave')}>
          {conteudo}
        </a>
      )}
    </li>
  )
}

function Esqueleto() {
  return (
    <Cartao className="divide-y" aria-busy="true" aria-label="Carregando produtos">
      {Array.from({ length: 7 }, (_, i) => (
        <div key={i} className="flex items-center gap-3 px-4 py-3">
          <Skeleton className="size-12 rounded-xl" />
          <div className="flex-1 space-y-2"><Skeleton className="h-4 w-3/5" /><Skeleton className="h-3 w-2/5" /><Skeleton className="h-3 w-1/4" /></div>
          <Skeleton className="h-6 w-16 rounded-full" />
        </div>
      ))}
    </Cartao>
  )
}

