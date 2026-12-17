/** Histórico: tudo o que mudou, por dia, com quem fez, de quanto para quanto (ficha F8). */
import { useMemo, useState } from 'react'
import { ArrowDownToLine, ClipboardCheck, Pencil, Plus, RotateCcw, ShoppingBag, Trash2, Undo2, Upload } from 'lucide-react'
import { Tela } from '@/components/Tela'
import { Avatar, Cartao, LogoCanal, Miniatura, Vazio } from '@/components/pecinhas'
import { useAgora, useArara, useProdutosPorId } from '@/lib/app'
import { brl, horaDe, relativo, tituloDia } from '@/lib/formato'
import { ir } from '@/lib/rota'
import { cn } from '@/lib/utils'
import type { Produto, RegistroHistorico, TipoHistorico } from '@/lib/tipos'
import { ArteHistorico } from '@/marca/ilustracoes'
import { textos } from '@/conteudo'

const icones: Record<TipoHistorico, { I: typeof ShoppingBag; cor: string }> = {
  venda: { I: ShoppingBag, cor: 'bg-marca text-white' },
  entrada: { I: ArrowDownToLine, cor: 'bg-ok text-white' },
  devolucao: { I: RotateCcw, cor: 'bg-sol text-tinta' },
  ajuste: { I: ClipboardCheck, cor: 'bg-baixo text-white' },
  criou: { I: Plus, cor: 'bg-muted text-foreground' },
  editou: { I: Pencil, cor: 'bg-muted text-foreground' },
  lixeira: { I: Trash2, cor: 'bg-esgotado-suave text-esgotado' },
  restaurou: { I: Undo2, cor: 'bg-muted text-foreground' },
  'apagou-de-vez': { I: Trash2, cor: 'bg-esgotado text-white' },
  desfez: { I: Undo2, cor: 'bg-muted text-foreground' },
  importou: { I: Upload, cor: 'bg-muted text-foreground' },
}

const nomesCampos: Record<string, string> = {
  preco: 'Preço', custo: 'Custo', nome: 'Nome', categoria: 'Categoria', minimo: 'Mínimo', status: 'Status', anotacoes: 'Anotações',
  tamanhos: 'Tamanhos', cores: 'Cores', canais: 'Canais', modelo: 'Desenho', fornecedorId: 'Fornecedor', sku: 'Código',
}
const nomeCampo = (c: string) => (c.startsWith('estoque ') ? c.slice(8) : nomesCampos[c] ?? c)
const curto = (v: string | number) => { const s = String(v); return s.length > 28 ? `${s.slice(0, 26)}…` : s }
const valor = (campo: string, v: string | number) =>
  (campo === 'preco' || campo === 'custo') && typeof v === 'number' ? brl(v) : campo === 'status' ? (v === 'ativo' ? 'Ativo' : v === 'rascunho' ? 'Rascunho' : curto(v)) : curto(v)

export function LinhaHistorico({ h, produto, agora, comHora = false, naPeca = false }: { h: RegistroHistorico; produto?: Produto; agora: number; comHora?: boolean; naPeca?: boolean }) {
  const { I, cor } = icones[h.tipo] ?? icones.editou
  const mov = h.tipo === 'venda' || h.tipo === 'entrada' || h.tipo === 'devolucao' || h.tipo === 'ajuste'
  // "Venda de 2 peças · Vestido Midi" vira título = peça, linha de apoio = ação
  const [acao, nome] = h.resumo.includes(' · ') ? h.resumo.split(' · ') : [h.resumo, '']
  const conteudo = (
    <>
      <span className="relative mt-0.5 shrink-0">
        {produto ? <Miniatura produto={produto} tamanho="sm" /> : <span className={cn('flex size-9 items-center justify-center rounded-lg', cor)}><I className="size-4" /></span>}
        {produto ? <span className={cn('absolute -right-1.5 -bottom-1.5 flex size-5 items-center justify-center rounded-full ring-2 ring-card', cor)}><I className="size-3" /></span> : null}
      </span>
      <span className="min-w-0 flex-1">
        {nome && !naPeca ? (
          <>
            <span className="block truncate text-[14px] font-semibold">{nome}</span>
            <span className="block truncate text-[13px] text-muted-foreground">{acao}</span>
          </>
        ) : <span className="block text-[14px] font-medium text-pretty">{acao}</span>}
        <span className="mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs text-muted-foreground">
          {h.mudancas.slice(0, 3).map((m) => (
            <span key={m.campo} className="numeros rounded bg-muted px-1.5 py-px">{nomeCampo(m.campo)}: {valor(m.campo, m.de)} → <b className="font-semibold text-foreground">{valor(m.campo, m.para)}</b></span>
          ))}
          {h.mudancas.length > 3 ? <span>+{h.mudancas.length - 3}</span> : null}
        </span>
        <span className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
          {h.pessoa ? <><Avatar nome={h.pessoa} className="size-4 text-[7px] ring-0" />{h.pessoa.split(' ')[0]} ·</> : null}
          {comHora ? horaDe(h.quando) : relativo(h.quando, agora)}
          {h.canal ? <><span>·</span><LogoCanal canal={h.canal} className="size-4 rounded" /></> : null}
        </span>
      </span>
      {mov && typeof h.qtd === 'number' ? (
        <span className="shrink-0 text-right">
          <span className={cn('numeros block text-[15px] font-semibold', h.qtd < 0 ? 'text-foreground' : 'text-ok')}>{h.qtd > 0 ? `+${h.qtd}` : h.qtd}</span>
          {h.valor ? <span className="numeros block text-xs text-muted-foreground">{brl(h.valor)}</span> : null}
        </span>
      ) : null}
    </>
  )
  return (
    <li>
      {produto && !produto.apagadoEm ? (
        <button onClick={() => ir({ tela: 'produto', id: produto.id })} className="flex w-full items-start gap-3 rounded-xl px-1 py-3 text-left hover:bg-accent/60">{conteudo}</button>
      ) : (
        <div className="flex w-full items-start gap-3 px-1 py-3">{conteudo}</div>
      )}
    </li>
  )
}

type Filtro = 'tudo' | 'venda' | 'entrada' | 'ajuste' | 'edicao'
const filtros: { id: Filtro; nome: string; tipos?: TipoHistorico[] }[] = [
  { id: 'tudo', nome: 'Tudo' },
  { id: 'venda', nome: 'Vendas', tipos: ['venda'] },
  { id: 'entrada', nome: 'Entradas', tipos: ['entrada', 'devolucao'] },
  { id: 'ajuste', nome: 'Ajustes', tipos: ['ajuste'] },
  { id: 'edicao', nome: 'Edições', tipos: ['criou', 'editou', 'lixeira', 'restaurou', 'apagou-de-vez', 'desfez', 'importou'] },
]

export function Historico() {
  const { historico, carregando } = useArara()
  const porId = useProdutosPorId()
  const agora = useAgora()
  const [filtro, setFiltro] = useState<Filtro>('tudo')
  const [quantos, setQuantos] = useState(60)
  const contagem = (f: (typeof filtros)[number]) => (f.tipos ? historico.filter((h) => f.tipos!.includes(h.tipo)).length : historico.length)
  const lista = useMemo(() => {
    const f = filtros.find((x) => x.id === filtro)!
    return f.tipos ? historico.filter((h) => f.tipos!.includes(h.tipo)) : historico
  }, [historico, filtro])
  const grupos = useMemo(() => {
    const g: { dia: string; itens: RegistroHistorico[] }[] = []
    for (const h of lista.slice(0, quantos)) {
      const dia = tituloDia(h.quando, agora)
      if (g.at(-1)?.dia === dia) g.at(-1)!.itens.push(h)
      else g.push({ dia, itens: [h] })
    }
    return g
  }, [lista, quantos, agora])

  return (
    <Tela
      titulo="Histórico"
      ferramentas={
        <div className="sem-barra -mx-4 flex gap-2 overflow-x-auto px-4" role="tablist" aria-label="Filtrar histórico">
          {filtros.map((f) => (
            <button key={f.id} role="tab" aria-selected={filtro === f.id} onClick={() => { setFiltro(f.id); setQuantos(60) }}
              className={cn('flex h-9 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-sm font-medium transition-colors', filtro === f.id ? 'bg-white text-tinta' : 'bg-white/10 text-white/80 hover:bg-white/15')}>
              {f.nome} <span className={cn('numeros text-xs', filtro === f.id ? 'text-tinta/60' : 'text-white/50')}>{contagem(f)}</span>
            </button>
          ))}
        </div>
      }
    >
      {!carregando && lista.length === 0 ? (
        <Cartao><Vazio arte={<ArteHistorico />} titulo={textos.vazio.historico.titulo} texto={textos.vazio.historico.texto} /></Cartao>
      ) : (
        <div className="flex flex-col gap-4">
          {grupos.map((g) => (
            <section key={g.dia} aria-label={g.dia}>
              <h2 className="sticky top-0 z-10 -mx-4 bg-pagina/95 px-5 py-2 text-[13px] font-semibold capitalize backdrop-blur lg:static lg:mx-0 lg:px-1">{g.dia}</h2>
              <Cartao className="px-3">
                <ul className="divide-y">{g.itens.map((h) => <LinhaHistorico key={h.id} h={h} produto={porId.get(h.itemId)} agora={agora} comHora={g.dia !== 'Hoje'} />)}</ul>
              </Cartao>
            </section>
          ))}
          {lista.length > quantos ? (
            <button onClick={() => setQuantos((q) => q + 60)} className="mx-auto h-11 rounded-full border bg-card px-5 text-sm font-medium hover:bg-accent">
              Ver mais {Math.min(60, lista.length - quantos)} de {lista.length - quantos}
            </button>
          ) : null}
        </div>
      )}
    </Tela>
  )
}
