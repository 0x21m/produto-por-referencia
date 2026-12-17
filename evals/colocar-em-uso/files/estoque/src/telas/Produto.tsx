/** Produto: arte grande, preço e margem, grade tamanho × cor (F6), canais (F5), anotações e histórico da peça (F3). */
import { useEffect, useMemo, useState } from 'react'
import { ArrowDownToLine, ChevronLeft, ClipboardCheck, Copy, Ellipsis, Pencil, RotateCcw, Share2, ShoppingBag, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { BotaoFaixa, Tela } from '@/components/Tela'
import { Cartao, LogoCanal, Miniatura, Selo, SeloProduto, TituloBloco, Vazio } from '@/components/pecinhas'
import { LinhaHistorico } from './Historico'
import { useAgora, useArara } from '@/lib/app'
import * as dados from '@/lib/dados'
import { chave, estadoVariante, linkWhatsApp, margem, paraRepor, qtd, textoReposicao, total } from '@/lib/estoque'
import { brl, pct, relativo } from '@/lib/formato'
import { ir, voltarOu } from '@/lib/rota'
import { cn } from '@/lib/utils'
import type { Produto as TProduto, RegistroHistorico } from '@/lib/tipos'
import { ArteBusca } from '@/marca/ilustracoes'
import { logos } from '@/marca/logos'
import { canais as nomesCanais, pessoaAtual } from '@/conteudo'

export function Produto({ id, lado = false }: { id: string; lado?: boolean }) {
  const { produtos, lixeira, carregando, fornecedores, loja, abrirMovimentar, abrirFormProduto, paraLixeira, salvarProduto, confirmar, restaurar } = useArara()
  const p = produtos.find((x) => x.id === id)
  const naLixeira = lixeira.find((x) => x.id === id)
  const [corAtiva, setCorAtiva] = useState(0)
  const [hist, setHist] = useState<RegistroHistorico[]>([])
  const agora = useAgora()

  useEffect(() => { void dados.historico({ itemId: id, limite: 8 }).then(setHist) }, [id, p?.atualizadoEm])
  useEffect(() => setCorAtiva(0), [id])

  const voltar = lado ? null : (
    <button onClick={() => voltarOu({ tela: 'produtos' })} className="-ml-2 mb-1 flex h-9 items-center gap-0.5 rounded-lg pr-2 text-sm font-medium text-white/70 hover:text-white">
      <ChevronLeft className="size-5" /> Produtos
    </button>
  )

  if (!p) {
    return (
      <Tela titulo={carregando ? 'Carregando…' : 'Peça não encontrada'} voltar={voltar}>
        {carregando ? null : (
          <Cartao>
            <Vazio arte={<ArteBusca />} titulo={naLixeira ? 'Esta peça está na lixeira' : 'Não achamos esta peça'}
              texto={naLixeira ? `${naLixeira.nome} foi para a lixeira. Restaure para ver e vender de novo.` : 'Ela pode ter sido apagada de vez. Volte para a lista de produtos.'}
              acao={naLixeira ? <Button onClick={() => void restaurar(naLixeira)}><RotateCcw /> Restaurar peça</Button> : <Button variant="outline" onClick={() => ir({ tela: 'produtos' })}>Ver produtos</Button>} />
          </Cartao>
        )}
      </Tela>
    )
  }

  const t = total(p)
  const fornecedor = fornecedores.find((f) => f.id === p.fornecedorId)
  const repor = paraRepor([p])
  const textoCompartilhar = `${p.nome} — ${brl(p.preco)}\nTamanhos disponíveis: ${p.tamanhos.filter((tam) => p.cores.some((c) => qtd(p, chave(tam, c.nome)) > 0)).join(', ') || 'esgotado'}\n${loja.nome} · ${loja.instagram}`

  const duplicar = async () => {
    const novo: TProduto = { ...p, id: dados.novoId('p'), nome: `${p.nome} (cópia)`, sku: `${p.sku}-C`, status: 'rascunho', criadoEm: Date.now(), atualizadoEm: Date.now(), estoque: Object.fromEntries(Object.keys(p.estoque).map((k) => [k, 0])) }
    await salvarProduto(novo)
    ir({ tela: 'produto', id: novo.id })
  }
  const lixeiraUm = async () => {
    const ok = await confirmar({ titulo: `Mandar ${p.nome} para a lixeira?`, texto: `As ${t} peças em estoque saem das contas. Dá para restaurar pela Lixeira, em Ajustes.`, acao: 'Mandar para a lixeira', destrutivo: true })
    if (ok) { await paraLixeira([p]); ir({ tela: 'produtos' }) }
  }

  return (
    <Tela
      titulo={p.nome}
      voltar={voltar}
      seletor={<h1 className="line-clamp-2 text-[24px] leading-tight font-semibold tracking-[-0.03em] lg:text-[28px]">{p.nome}</h1>}
      acoes={
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <BotaoFaixa size="icon" className="rounded-full bg-white/10" aria-label="Mais ações da peça"><Ellipsis className="size-5" /></BotaoFaixa>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-60">
            <DropdownMenuItem onSelect={() => abrirFormProduto(p)}><Pencil /> Editar peça</DropdownMenuItem>
            <DropdownMenuItem onSelect={() => void duplicar()}><Copy /> Duplicar como rascunho</DropdownMenuItem>
            <DropdownMenuItem asChild><a href={linkWhatsApp(textoCompartilhar)} target="_blank" rel="noopener noreferrer"><Share2 /> Mandar pelo WhatsApp</a></DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive" onSelect={() => void lixeiraUm()}><Trash2 /> Mandar para a lixeira</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      }
      ferramentas={
        <div className="flex flex-wrap items-center gap-2 text-sm text-white/70">
          <span className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-xs text-white/85">{p.sku}</span>
          <span>{p.categoria}</span>
          <span aria-hidden="true">·</span>
          <span>atualizada {relativo(p.atualizadoEm, agora)}</span>
          <SeloProduto produto={p} />
        </div>
      }
    >
      <div className="@container"><div className="grid gap-4 @lg:grid-cols-[minmax(0,220px)_1fr] @3xl:grid-cols-[300px_1fr]">
        <div>
          <Miniatura produto={p} tamanho="xl" corIndice={corAtiva} className="sombra-camadas" />
          {p.cores.length > 1 ? (
            <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Ver cor">
              {p.cores.map((c, i) => (
                <button key={c.nome} role="radio" aria-checked={corAtiva === i} onClick={() => setCorAtiva(i)}
                  className={cn('flex h-9 items-center gap-2 rounded-full border bg-card pr-3 pl-1.5 text-[13px] font-medium', corAtiva === i && 'border-foreground')}>
                  <span className="size-6 rounded-full ring-1 ring-black/15" style={{ background: c.hex }} /> {c.nome}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="flex flex-col gap-4">
          <Cartao className="grid grid-cols-3 divide-x p-0">
            <Numero rotulo="Preço" valor={brl(p.preco)} />
            <Numero rotulo="Custo" valor={brl(p.custo)} />
            <Numero rotulo="Margem" valor={pct(margem(p))} destaque />
          </Cartao>
          <Cartao className="grid grid-cols-2 divide-x p-0">
            <Numero rotulo="Em estoque" valor={`${t} ${t === 1 ? 'peça' : 'peças'}`} tom={t === 0 ? 'esgotado' : undefined} />
            <Numero rotulo="Valor na arara" valor={brl(t * p.preco)} />
          </Cartao>
          <div className="grid grid-cols-2 gap-2 @4xl:grid-cols-4">
            <Button size="lg" className="col-span-2 @4xl:col-span-1" onClick={() => abrirMovimentar('venda', p.id)} disabled={t === 0}><ShoppingBag /> Vender</Button>
            <Button size="lg" variant="outline" onClick={() => abrirMovimentar('entrada', p.id)}><ArrowDownToLine /> Entrada</Button>
            <Button size="lg" variant="outline" onClick={() => abrirMovimentar('ajuste', p.id)}><ClipboardCheck /> Contagem</Button>
            <Button size="lg" variant="outline" onClick={() => abrirMovimentar('devolucao', p.id)} className="col-span-2 @4xl:col-span-1"><RotateCcw /> Devolução</Button>
          </div>
          {t === 0 ? <p className="-mt-2 text-xs text-muted-foreground">Sem peças para vender. Registre uma entrada quando a mercadoria chegar.</p> : null}
        </div>
      </div></div>

      <Cartao className="mt-4 p-4" aria-labelledby="t-grade">
        <TituloBloco id="t-grade" rotulo="Grade" titulo="Estoque por tamanho"
          acao={<span className="text-xs text-muted-foreground">Mínimo: <b className="numeros text-foreground">{p.minimo}</b> por tamanho</span>} />
        <Grade p={p} />
        <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-sm bg-esgotado-suave ring-1 ring-esgotado/40" /> Esgotado</span>
          <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-sm bg-baixo-suave ring-1 ring-baixo/50" /> No mínimo: repor</span>
        </div>
        {repor.length && fornecedor ? (
          <a href={linkWhatsApp(textoReposicao(loja.nome, repor), fornecedor.whatsapp)} target="_blank" rel="noopener noreferrer"
            className="mt-4 flex min-h-12 items-center gap-3 rounded-xl bg-[#25D366]/10 px-3 py-2 text-sm font-medium hover:bg-[#25D366]/15">
            <img src={logos.whatsapp} alt="" className="size-6" />
            <span className="flex-1">Pedir reposição a {fornecedor.nome}<span className="block text-xs font-normal text-muted-foreground">Mensagem pronta com os tamanhos que faltam</span></span>
          </a>
        ) : null}
      </Cartao>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Cartao className="p-4" aria-labelledby="t-canais">
          <TituloBloco id="t-canais" rotulo={`${p.canais.length} canais`} titulo="Onde a peça é vendida" />
          <ul className="flex flex-col gap-2">
            {p.canais.map((c) => (
              <li key={c} className="flex items-center gap-2.5 text-sm"><LogoCanal canal={c} className="size-7" /> {nomesCanais[c]}</li>
            ))}
          </ul>
          <Button variant="outline" className="mt-4 w-full" asChild>
            <a href={linkWhatsApp(textoCompartilhar)} target="_blank" rel="noopener noreferrer"><img src={logos.whatsapp} alt="" className="size-4" /> Mandar para uma cliente</a>
          </Button>
        </Cartao>
        <Cartao className="p-4" aria-labelledby="t-forn">
          <TituloBloco id="t-forn" rotulo="Fornecedor" titulo={fornecedor?.nome ?? 'Sem fornecedor'} />
          {fornecedor ? (
            <>
              <p className="text-sm text-muted-foreground">{fornecedor.cidade}</p>
              <Button variant="outline" className="mt-4 w-full" asChild>
                <a href={linkWhatsApp(`Olá! Aqui é da ${loja.nome}. Queria saber sobre ${p.nome} (${p.sku}).`, fornecedor.whatsapp)} target="_blank" rel="noopener noreferrer">
                  <img src={logos.whatsapp} alt="" className="size-4" /> Falar com o fornecedor
                </a>
              </Button>
            </>
          ) : <p className="text-sm text-muted-foreground">Escolha o fornecedor em Editar peça.</p>}
        </Cartao>
      </div>

      <Anotacoes p={p} />

      <Cartao className="mt-4 p-4" aria-labelledby="t-hist">
        <TituloBloco id="t-hist" rotulo="O que mudou" titulo="Histórico desta peça"
          acao={<Button variant="ghost" size="sm" className="text-marca" onClick={() => ir({ tela: 'historico' })}>Ver tudo</Button>} />
        {hist.length ? (
          <ul className="-mx-1 divide-y">{hist.map((h) => <LinhaHistorico key={h.id} h={h} produto={undefined} agora={agora} naPeca />)}</ul>
        ) : <p className="text-sm text-muted-foreground">Nada registrado ainda nesta peça.</p>}
      </Cartao>
    </Tela>
  )
}

function Numero({ rotulo, valor, destaque, tom }: { rotulo: string; valor: string; destaque?: boolean; tom?: 'esgotado' }) {
  return (
    <div className="p-3.5">
      <p className="rotulo">{rotulo}</p>
      <p className={cn('numeros mt-1 text-[17px] font-semibold tracking-tight whitespace-nowrap @3xl:text-[19px]', destaque && 'text-marca', tom === 'esgotado' && 'text-esgotado')}>{valor}</p>
    </div>
  )
}

function Grade({ p }: { p: TProduto }) {
  return (
    <div className="-mx-1 overflow-x-auto px-1">
      <table className="w-full min-w-max border-separate border-spacing-1 text-center sm:border-spacing-1.5">
        <thead>
          <tr>
            <th className="w-1 text-left"><span className="sr-only">Cor</span></th>
            {p.tamanhos.map((t) => <th key={t} scope="col" className="rotulo min-w-9 pb-1 text-center sm:min-w-11">{t}</th>)}
            <th scope="col" className="rotulo pb-1">Total</th>
          </tr>
        </thead>
        <tbody>
          {p.cores.map((c) => {
            const soma = p.tamanhos.reduce((s, t) => s + qtd(p, chave(t, c.nome)), 0)
            return (
              <tr key={c.nome}>
                <th scope="row" className="pr-2 text-left text-[13px] font-medium whitespace-nowrap">
                  <span className="flex items-center gap-2"><span className="size-4 shrink-0 rounded-full ring-1 ring-black/15" style={{ background: c.hex }} /><span className="sr-only sm:not-sr-only">{c.nome}</span></span>
                </th>
                {p.tamanhos.map((t) => {
                  const k = chave(t, c.nome)
                  const e = estadoVariante(p, k)
                  return (
                    <td key={t} aria-label={`${t} ${c.nome}: ${qtd(p, k)}`}
                      className={cn('numeros h-11 rounded-lg border text-[15px] font-semibold',
                        e === 'esgotado' ? 'border-esgotado/30 bg-esgotado-suave text-esgotado' : e === 'baixo' ? 'border-baixo/40 bg-baixo-suave text-[color-mix(in_oklch,var(--baixo)_70%,black)] dark:text-baixo' : 'bg-card')}>
                      {qtd(p, k)}
                    </td>
                  )
                })}
                <td className="numeros text-[15px] font-semibold text-muted-foreground">{soma}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

function Anotacoes({ p }: { p: TProduto }) {
  const { salvarProduto } = useArara()
  const [texto, setTexto] = useState(p.anotacoes)
  const [salvando, setSalvando] = useState(false)
  useEffect(() => setTexto(p.anotacoes), [p.id, p.anotacoes])
  const mudou = texto.trim() !== p.anotacoes.trim()
  const id = useMemo(() => `anot-${p.id}`, [p.id])
  return (
    <Cartao className="mt-4 p-4">
      <TituloBloco rotulo="Só para a equipe" titulo="Anotações" acao={p.anotacoes ? <Selo tom="marca" ponto={false}>{pessoaAtual.split(' ')[0]}</Selo> : null} />
      <label htmlFor={id} className="sr-only">Anotações da peça</label>
      <Textarea id={id} value={texto} onChange={(e) => setTexto(e.target.value)} rows={3}
        placeholder="Ex.: modelagem pequena, sugerir um número acima; cliente Joana pediu o G em Terracota." className="min-h-20 bg-background" />
      {mudou ? (
        <div className="mt-2 flex justify-end gap-2">
          <Button variant="ghost" onClick={() => setTexto(p.anotacoes)}>Descartar</Button>
          <Button disabled={salvando} onClick={async () => { setSalvando(true); await salvarProduto({ ...p, anotacoes: texto.trim() }, p); setSalvando(false) }}>
            {salvando ? 'Salvando…' : 'Salvar anotação'}
          </Button>
        </div>
      ) : null}
    </Cartao>
  )
}
