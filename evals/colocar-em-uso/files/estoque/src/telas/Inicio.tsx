/** Início: resumo do período, o que repor, mais vendidos e últimas movimentações (ficha F7). */
import { useMemo, useState } from 'react'
import { ArrowRight, Check, Package, Plus, ShoppingBag, TriangleAlert, Wallet, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { StatCard } from '@/components/ui/stat-card'
import { Tela } from '@/components/Tela'
import { Cartao, LogoCanal, Miniatura, Qtd, TituloBloco, Vazio } from '@/components/pecinhas'
import { LinhaHistorico } from './Historico'
import { useAgora, useArara, useProdutosPorId } from '@/lib/app'
import { diasDo, linkWhatsApp, maisVendidos, noEstoque, paraRepor, resumoVendas, rotuloChave, textoReposicao, type Periodo } from '@/lib/estoque'
import type { Canal, Movimentacao } from '@/lib/tipos'
import { brl, DIA, inicioDoDia, num } from '@/lib/formato'
import { ir } from '@/lib/rota'
import { cn } from '@/lib/utils'
import { ArteArara } from '@/marca/ilustracoes'
import { logos } from '@/marca/logos'
import { canais as nomesCanais, textos } from '@/conteudo'

const periodos: { id: Periodo; nome: string; comparado: string }[] = [
  { id: 'hoje', nome: 'Hoje', comparado: 'vs. ontem' },
  { id: '7d', nome: '7 dias', comparado: 'vs. 7 dias antes' },
  { id: '30d', nome: '30 dias', comparado: 'vs. 30 dias antes' },
]

export function Inicio() {
  const { carregando, produtos, movimentacoes, historico, fornecedores, loja, abrirMovimentar, abrirFormProduto } = useArara()
  const [periodo, setPeriodo] = useState<Periodo>('7d')
  const agora = useAgora()
  const r = useMemo(() => resumoVendas(movimentacoes, periodo, agora), [movimentacoes, periodo, agora])
  const estoque = useMemo(() => noEstoque(produtos.filter((p) => p.status === 'ativo')), [produtos])
  const repor = useMemo(() => paraRepor(produtos), [produtos])
  const top = useMemo(() => maisVendidos(movimentacoes, produtos, periodo, agora), [movimentacoes, produtos, periodo, agora])
  const porId = useProdutosPorId()
  const variantesRepor = repor.reduce((s, x) => s + x.chaves.length, 0)
  const comparado = periodos.find((p) => p.id === periodo)!.comparado
  const hora = new Date(agora).getHours()
  const saudacao = hora < 12 ? 'Bom dia' : hora < 18 ? 'Boa tarde' : 'Boa noite'

  return (
    <Tela
      titulo={`${saudacao}, ${loja.dona.split(' ')[0]}`}
      ferramentas={
        <div className="flex items-center gap-2" role="tablist" aria-label="Período">
          {periodos.map((p) => (
            <button key={p.id} role="tab" aria-selected={periodo === p.id} onClick={() => setPeriodo(p.id)}
              className={cn('h-9 rounded-full px-4 text-sm font-medium transition-colors', periodo === p.id ? 'bg-white text-tinta' : 'bg-white/10 text-white/80 hover:bg-white/15')}>
              {p.nome}
            </button>
          ))}
        </div>
      }
    >
      {!loja.boasVindasFechada && !carregando ? <BoasVindas /> : null}

      <section aria-label="Resumo" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard loading={carregando} label="Vendido" icon={<Wallet className="size-3.5" />} value={r.valor} format="currency"
          delta={{ value: r.variacaoValor, label: comparado }} trend={r.serieValor} className="col-span-2 sm:col-span-1" />
        <StatCard loading={carregando} label="Peças vendidas" icon={<ShoppingBag className="size-3.5" />} value={r.pecas}
          delta={{ value: r.variacaoPecas, label: comparado }} trend={r.seriePecas} hint={`${num(r.vendas)} ${r.vendas === 1 ? 'venda' : 'vendas'}`} />
        <StatCard loading={carregando} label="Em estoque" icon={<Package className="size-3.5" />} value={estoque.pecas} unit="peças"
          hint={`${brl(estoque.custo)} em custo · ${brl(estoque.venda)} em venda`} />
        <StatCard loading={carregando} label="Para repor" icon={<TriangleAlert className="size-3.5" />} value={variantesRepor} unit={variantesRepor === 1 ? 'tamanho' : 'tamanhos'}
          hint={`em ${repor.length} ${repor.length === 1 ? 'peça' : 'peças'}`} />
      </section>

      <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <Cartao className="p-4" aria-labelledby="t-repor">
          <TituloBloco id="t-repor" rotulo="Estoque" titulo="Repor agora"
            acao={<Button variant="ghost" size="sm" className="text-marca" onClick={() => { sessionStorage.setItem('arara:filtro', 'baixo'); ir({ tela: 'produtos' }) }}>Ver todas <ArrowRight /></Button>} />
          {carregando ? <ListaEsqueleto /> : produtos.length === 0 ? (
            <Vazio arte={<ArteArara className="w-36" />} titulo={textos.vazio.produtos.titulo} texto={textos.vazio.produtos.texto} className="py-4"
              acao={<Button onClick={() => abrirFormProduto()}><Plus /> Novo produto</Button>} />
          ) : repor.length === 0 ? (
            <Vazio arte={<ArteArara className="w-36" />} titulo={textos.vazio.repor.titulo} texto={textos.vazio.repor.texto} className="py-4" />
          ) : (
            <>
              <ul className="-mx-1 divide-y">
                {repor.slice(0, 5).map(({ produto: p, chaves }) => (
                  <li key={p.id}>
                    <button onClick={() => ir({ tela: 'produto', id: p.id })} className="flex w-full items-center gap-3 rounded-xl px-1 py-2.5 text-left hover:bg-accent/60">
                      <Miniatura produto={p} />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[15px] font-medium">{p.nome}</span>
                        <span className="mt-1 flex flex-wrap gap-1">
                          {chaves.slice(0, 4).map((k) => (
                            <span key={k} className={cn('numeros rounded-md px-1.5 py-0.5 text-xs font-medium', (p.estoque[k] ?? 0) === 0 ? 'bg-esgotado-suave text-esgotado' : 'bg-baixo-suave text-[color-mix(in_oklch,var(--baixo)_70%,black)] dark:text-baixo')}>
                              {rotuloChave(p, k)}: {p.estoque[k] ?? 0}
                            </span>
                          ))}
                          {chaves.length > 4 ? <span className="text-xs text-muted-foreground">+{chaves.length - 4}</span> : null}
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              <PedirReposicao repor={repor} fornecedores={fornecedores} loja={loja.nome} />
            </>
          )}
        </Cartao>

        <Cartao className="p-4" aria-labelledby="t-top">
          <TituloBloco id="t-top" rotulo={periodos.find((p) => p.id === periodo)!.nome} titulo="Mais vendidos" />
          {carregando ? <ListaEsqueleto /> : top.length === 0 ? (
            <Vazio arte={<ArteArara className="w-32" />} titulo={textos.vazio.vendas.titulo} texto={textos.vazio.vendas.texto} className="py-4"
              acao={<Button onClick={() => abrirMovimentar('venda')}>Registrar venda</Button>} />
          ) : (
            <ol className="flex flex-col gap-1">
              {top.map(({ produto: p, pecas }, i) => (
                <li key={p.id}>
                  <button onClick={() => ir({ tela: 'produto', id: p.id })} className="flex w-full items-center gap-3 rounded-xl p-1 text-left hover:bg-accent/60">
                    <span className="numeros w-4 text-center font-mono text-xs text-muted-foreground">{i + 1}</span>
                    <Miniatura produto={p} tamanho="sm" />
                    <span className="min-w-0 flex-1 truncate text-sm font-medium">{p.nome}</span>
                    <span className="numeros text-sm font-semibold">{pecas}</span>
                    <span className="w-9 text-xs text-muted-foreground">{pecas === 1 ? 'peça' : 'peças'}</span>
                  </button>
                </li>
              ))}
            </ol>
          )}
          {!carregando && r.vendas ? <PorCanal movs={movimentacoes} periodo={periodo} agora={agora} /> : null}
        </Cartao>
      </div>

      <Cartao className="mt-6 p-4" aria-labelledby="t-ultimas">
        <TituloBloco id="t-ultimas" rotulo="Agora há pouco" titulo="Últimas movimentações"
          acao={<Button variant="ghost" size="sm" className="text-marca" onClick={() => ir({ tela: 'historico' })}>Histórico <ArrowRight /></Button>} />
        {carregando ? <ListaEsqueleto /> : (
          <ul className="-mx-1 divide-y">
            {historico.slice(0, 6).map((h) => <LinhaHistorico key={h.id} h={h} produto={porId.get(h.itemId)} agora={agora} />)}
          </ul>
        )}
      </Cartao>

    </Tela>
  )
}

function PorCanal({ movs, periodo, agora }: { movs: Movimentacao[]; periodo: Periodo; agora: number }) {
  const inicio = inicioDoDia(agora) - (diasDo(periodo) - 1) * DIA
  const vendas = movs.filter((m) => m.tipo === 'venda' && m.criadoEm >= inicio)
  const soma = vendas.reduce((s, m) => s + m.valor, 0) || 1
  const linhas = (Object.keys(nomesCanais) as Canal[])
    .map((c) => ({ c, valor: vendas.filter((m) => (m.canal ?? 'loja') === c).reduce((s, m) => s + m.valor, 0) }))
    .filter((l) => l.valor > 0)
    .sort((a, b) => b.valor - a.valor)
  return (
    <div className="mt-5 border-t pt-4">
      <p className="rotulo mb-3">Por canal</p>
      <ul className="flex flex-col gap-2.5">
        {linhas.map(({ c, valor }) => (
          <li key={c} className="grid grid-cols-[auto_88px_1fr_auto] items-center gap-2.5 text-[13px]">
            <LogoCanal canal={c} className="size-6" />
            <span className="truncate font-medium">{nomesCanais[c]}</span>
            <span className="h-2 overflow-hidden rounded-full bg-muted"><span className="block h-full rounded-full bg-marca" style={{ width: `${(valor / soma) * 100}%` }} /></span>
            <span className="numeros w-24 text-right text-muted-foreground">{brl(valor)}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function PedirReposicao({ repor, fornecedores, loja }: { repor: ReturnType<typeof paraRepor>; fornecedores: { id: string; nome: string; whatsapp: string }[]; loja: string }) {
  // agrupa por fornecedor: cada um recebe só as peças dele
  const grupos = fornecedores
    .map((f) => ({ f, itens: repor.filter((x) => x.produto.fornecedorId === f.id) }))
    .filter((g) => g.itens.length)
  return (
    <div className="mt-3 rounded-xl bg-muted/60 p-3">
      <p className="mb-2 flex items-center gap-2 text-sm font-medium">
        <img src={logos.whatsapp} alt="" className="size-4" /> Pedir reposição pelo WhatsApp
      </p>
      <div className="flex flex-wrap gap-2">
        {grupos.map(({ f, itens }) => (
          <a key={f.id} href={linkWhatsApp(textoReposicao(loja, itens), f.whatsapp)} target="_blank" rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border bg-card px-3 text-[13px] font-medium hover:bg-accent">
            {f.nome} <span className="numeros text-muted-foreground">{itens.length}</span>
          </a>
        ))}
      </div>
    </div>
  )
}

function BoasVindas() {
  const { salvarLoja, historico, produtos } = useArara()
  // os registros do exemplo têm id "h-…"; os feitos pela pessoa, não
  const daPessoa = historico.filter((h) => !h.id.startsWith('h-'))
  const feitos = {
    venda: daPessoa.some((h) => h.tipo === 'venda'),
    produto: daPessoa.some((h) => h.tipo === 'criou' && h.colecao === 'produtos'),
    backup: localStorage.getItem('arara:ultimo-backup') !== null,
  }
  return (
    <Cartao className="entrar relative mb-5 flex items-center gap-6 overflow-hidden p-4 pr-12">
      <div className="min-w-0 flex-1">
      <button onClick={() => void salvarLoja({ boasVindasFechada: true }, { silencioso: true })} aria-label="Fechar boas-vindas"
        className="absolute top-2 right-2 flex size-10 items-center justify-center rounded-full text-muted-foreground hover:bg-accent">
        <X className="size-4" />
      </button>
      <p className="rotulo text-marca">Primeiros passos</p>
      <h2 className="mt-0.5 text-lg font-semibold">{textos.boasVindas.titulo}</h2>
      <p className="mt-1 max-w-md text-sm text-pretty text-muted-foreground">{produtos.length ? textos.boasVindas.texto : textos.boasVindas.textoVazio}</p>
      <ol className="mt-3 flex max-w-md flex-col gap-1.5">
        {textos.boasVindas.passos.map((p) => {
          const ok = feitos[p.id as keyof typeof feitos]
          return (
            <li key={p.id} className="flex items-start gap-2.5">
              <span className={cn('mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border-[1.5px]', ok ? 'border-marca bg-marca text-white' : 'border-dashed border-muted-foreground/50')}>
                {ok ? <Check className="size-3" strokeWidth={3} /> : null}
              </span>
              <span className="text-sm"><span className={cn('font-medium', ok && 'text-muted-foreground line-through')}>{p.titulo}</span> <span className="text-muted-foreground">{p.detalhe}</span></span>
            </li>
          )
        })}
      </ol>
      </div>
      <div className="pointer-events-none hidden shrink-0 rounded-2xl bg-marca-suave px-4 pt-3 pb-1 sm:block" aria-hidden="true"><ArteArara className="w-48" /></div>
    </Cartao>
  )
}

function ListaEsqueleto() {
  return (
    <div className="flex flex-col gap-3" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <div key={i} className="flex items-center gap-3">
          <Skeleton className="size-12 rounded-xl" />
          <div className="flex-1 space-y-2"><Skeleton className="h-3.5 w-2/3" /><Skeleton className="h-3 w-1/3" /></div>
          <Qtd n={0} className="invisible" />
        </div>
      ))}
    </div>
  )
}
