/**
 * Gaveta Movimentar: venda, entrada, contagem (ajuste) e devolução.
 * Estrutura da gaveta de estoque da Shopify (ficha F2) + produto no topo e observação da Vivino (F3).
 */
import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, Banknote, CreditCard, Search, TriangleAlert } from 'lucide-react'
import { Drawer, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle } from '@/components/ui/drawer'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { QuantityStepper } from '@/components/ui/quantity-stepper'
import { LogoCanal, Miniatura } from '@/components/pecinhas'
import { useArara } from '@/lib/app'
import { filtrar, pecasMovidas, qtd, rotuloChave, total, valorDe, variantes } from '@/lib/estoque'
import { brl, plural } from '@/lib/formato'
import { cn } from '@/lib/utils'
import type { Canal, Pagamento, TipoMov } from '@/lib/tipos'
import { logos } from '@/marca/logos'
import { canais as nomesCanais, pagamentos, tiposMov } from '@/conteudo'

const tipos: TipoMov[] = ['venda', 'entrada', 'ajuste', 'devolucao']

export function Movimentar({ aberto, aoFechar, inicial }: { aberto: boolean; aoFechar: () => void; inicial?: { produtoId?: string; mov: TipoMov } }) {
  const { produtos, movimentar } = useArara()
  const [tipo, setTipo] = useState<TipoMov>('venda')
  const [produtoId, setProdutoId] = useState<string | undefined>()
  const [veioEscolhido, setVeioEscolhido] = useState(false)
  const [contas, setContas] = useState<Record<string, number>>({})
  const [canal, setCanal] = useState<Canal>('loja')
  const [pagamento, setPagamento] = useState<Pagamento>('pix')
  const [obs, setObs] = useState('')
  const [confirmando, setConfirmando] = useState(false)
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [busca, setBusca] = useState('')

  const p = produtos.find((x) => x.id === produtoId)

  // ao abrir, começa do zero com o que veio de fora
  useEffect(() => {
    if (!aberto) return
    setTipo(inicial?.mov ?? 'venda'); setProdutoId(inicial?.produtoId); setVeioEscolhido(!!inicial?.produtoId)
    setCanal('loja'); setPagamento('pix'); setObs(''); setConfirmando(false); setErro(''); setBusca('')
  }, [aberto, inicial?.mov, inicial?.produtoId])

  // no ajuste o contador começa no que o app acha que tem; nos outros, em zero
  useEffect(() => {
    if (!p) { setContas({}); return }
    setContas(Object.fromEntries(variantes(p).map((k) => [k, tipo === 'ajuste' ? qtd(p, k) : 0])))
    setConfirmando(false); setErro('')
  }, [p?.id, tipo])

  const itens = useMemo(() => {
    if (!p) return []
    return variantes(p)
      .map((k) => ({ chave: k, qtd: tipo === 'ajuste' ? (contas[k] ?? 0) - qtd(p, k) : contas[k] ?? 0 }))
      .filter((i) => i.qtd !== 0)
  }, [p, contas, tipo])
  const pecas = pecasMovidas(itens)
  const valor = p ? valorDe(p, tipo, itens) : 0
  const info = tiposMov[tipo]

  const textoBotao = !p ? 'Escolha a peça' : tipo === 'ajuste'
    ? (itens.length ? `${info.botao} · ${plural(itens.length, 'tamanho mudou', 'tamanhos mudaram')}` : 'Nada mudou na contagem')
    : pecas ? `${info.botao} · ${plural(pecas, 'peça', 'peças')}${tipo === 'venda' ? ` · ${brl(valor)}` : ''}` : 'Escolha a quantidade'

  const frase = !p ? '' : tipo === 'venda'
    ? `Vender ${plural(pecas, 'peça', 'peças')} de ${p.nome} por ${brl(valor)} (${nomesCanais[canal]}, ${pagamentos[pagamento]})?`
    : tipo === 'entrada' ? `Somar ${plural(pecas, 'peça', 'peças')} de ${p.nome} ao estoque?`
      : tipo === 'devolucao' ? `Voltar ${plural(pecas, 'peça', 'peças')} de ${p.nome} para o estoque?`
        : `Corrigir o estoque de ${p.nome} pela contagem?`

  const registrar = async () => {
    if (!p) return
    setEnviando(true); setErro('')
    try {
      await movimentar(p, tipo, itens, { canal: tipo === 'venda' || tipo === 'devolucao' ? canal : undefined, pagamento: tipo === 'venda' ? pagamento : undefined, obs: obs.trim() })
      aoFechar()
    } catch (e) {
      setErro(e instanceof Error ? e.message : String(e)); setConfirmando(false)
    } finally { setEnviando(false) }
  }

  const listaEscolha = useMemo(() => filtrar(produtos.filter((x) => x.status === 'ativo'), { busca, ordem: 'nome' }), [produtos, busca])

  return (
    <Drawer open={aberto} onOpenChange={(a) => { if (!a) aoFechar() }} repositionInputs={false}>
      <DrawerContent className="mx-auto max-h-[94dvh] max-w-xl rounded-t-[24px] data-[vaul-drawer-direction=bottom]:max-h-[94dvh]">
        <DrawerHeader className="gap-3 pb-2 text-left md:text-left">
          <DrawerTitle className="text-center text-[17px] font-semibold">{info.nome}</DrawerTitle>
          <DrawerDescription className="sr-only">{info.ajuda}</DrawerDescription>
          <div className="grid grid-cols-4 gap-1 rounded-xl bg-muted p-1" role="tablist" aria-label="Tipo de movimentação">
            {tipos.map((t) => (
              <button key={t} role="tab" aria-selected={tipo === t} onClick={() => setTipo(t)}
                className={cn('h-10 rounded-lg text-[13px] font-medium transition-colors', tipo === t ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground')}>
                {tiposMov[t].nome}
              </button>
            ))}
          </div>
        </DrawerHeader>

        <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-2">
          {!p ? (
            <div>
              <label className="flex h-11 items-center gap-2 rounded-xl border bg-background px-3 focus-within:ring-3 focus-within:ring-ring/50">
                <Search className="size-4 text-muted-foreground" />
                <input autoFocus value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Qual peça? Nome, cor ou código" aria-label="Buscar a peça"
                  className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground" />
              </label>
              <ul className="mt-2 divide-y">
                {listaEscolha.map((x) => {
                  const semEstoque = tipo === 'venda' && total(x) === 0
                  return (
                    <li key={x.id}>
                      <button disabled={semEstoque} onClick={() => setProdutoId(x.id)} className="flex w-full items-center gap-3 py-2.5 text-left disabled:opacity-45">
                        <Miniatura produto={x} tamanho="sm" />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[15px] font-medium">{x.nome}</span>
                          <span className="numeros text-xs text-muted-foreground">{semEstoque ? 'Esgotado' : `${total(x)} em estoque`} · {brl(x.preco)}</span>
                        </span>
                      </button>
                    </li>
                  )
                })}
                {!listaEscolha.length ? <li className="py-8 text-center text-sm text-muted-foreground">Nenhuma peça com “{busca}”.</li> : null}
              </ul>
            </div>
          ) : (
            <div>
              <div className="flex items-center gap-3 rounded-2xl border bg-background p-2.5">
                <Miniatura produto={p} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[15px] font-semibold">{p.nome}</p>
                  <p className="numeros text-xs text-muted-foreground">{brl(p.preco)} · {total(p)} em estoque · <span className="font-mono">{p.sku}</span></p>
                </div>
                {!veioEscolhido ? <Button variant="ghost" size="sm" onClick={() => setProdutoId(undefined)}>Trocar</Button> : null}
              </div>
              <p className="mt-3 text-[13px] text-muted-foreground">{info.ajuda}</p>

              <div className="mt-2 flex items-center justify-between px-1 pb-1">
                <span className="rotulo">Tamanho e cor</span>
                <span className="rotulo">{tipo === 'ajuste' ? 'Contei' : 'Quantidade'}</span>
              </div>
              <ul className="divide-y rounded-2xl border bg-background">
                {variantes(p).map((k) => {
                  const tem = qtd(p, k)
                  const cor = p.cores.find((c) => c.nome === k.split('|')[1])
                  const max = tipo === 'venda' ? tem : 999
                  const dif = tipo === 'ajuste' ? (contas[k] ?? tem) - tem : 0
                  return (
                    <li key={k} className="flex items-center gap-3 py-1.5 pr-1.5 pl-3">
                      <span className="size-3.5 shrink-0 rounded-full ring-1 ring-black/15" style={{ background: cor?.hex }} aria-hidden="true" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-[15px] font-medium">{rotuloChave(p, k)}</span>
                        <span className={cn('numeros text-xs', tem === 0 ? 'text-esgotado' : 'text-muted-foreground')}>
                          {tem === 0 ? 'sem estoque' : `tem ${tem}`}
                          {tipo === 'ajuste' && dif !== 0 ? <b className={cn('ml-1.5 font-semibold', dif > 0 ? 'text-ok' : 'text-esgotado')}>{dif > 0 ? `+${dif}` : dif}</b> : null}
                        </span>
                      </span>
                      <QuantityStepper
                        value={contas[k] ?? 0} onValueChange={(v) => setContas((c) => ({ ...c, [k]: v }))}
                        min={0} max={max} disabled={tipo === 'venda' && tem === 0}
                        label={`Quantidade de ${rotuloChave(p, k)}`} tone={tipo === 'venda' ? 'saida' : tipo === 'ajuste' ? 'neutro' : 'entrada'}
                      />
                    </li>
                  )
                })}
              </ul>

              {tipo === 'venda' || tipo === 'devolucao' ? (
                <fieldset className="mt-4">
                  <legend className="rotulo mb-2 px-1">Canal</legend>
                  <div className="sem-barra -mx-4 flex gap-2 overflow-x-auto px-4">
                    {(Object.keys(nomesCanais) as Canal[]).map((c) => (
                      <button key={c} type="button" aria-pressed={canal === c} onClick={() => setCanal(c)}
                        className={cn('flex h-10 shrink-0 items-center gap-2 rounded-full border bg-background pr-3.5 pl-2 text-[13px] font-medium', canal === c && 'border-marca bg-marca-suave text-marca')}>
                        <LogoCanal canal={c} className="size-6 rounded-full" /> {nomesCanais[c]}
                      </button>
                    ))}
                  </div>
                </fieldset>
              ) : null}
              {tipo === 'venda' ? (
                <fieldset className="mt-3">
                  <legend className="rotulo mb-2 px-1">Pagamento</legend>
                  <div className="grid grid-cols-3 gap-2">
                    {(Object.keys(pagamentos) as Pagamento[]).map((pg) => (
                      <button key={pg} type="button" aria-pressed={pagamento === pg} onClick={() => setPagamento(pg)}
                        className={cn('flex h-11 items-center justify-center gap-2 rounded-xl border bg-background text-[13px] font-medium', pagamento === pg && 'border-marca bg-marca-suave text-marca')}>
                        {pg === 'pix' ? <img src={logos.pix} alt="" className="size-4" /> : pg === 'cartao' ? <CreditCard className="size-4" /> : <Banknote className="size-4" />}
                        {pagamentos[pg]}
                      </button>
                    ))}
                  </div>
                </fieldset>
              ) : null}

              <label className="mt-4 block">
                <span className="rotulo mb-2 block px-1">Observação (opcional)</span>
                <Input value={obs} onChange={(e) => setObs(e.target.value)} maxLength={140} className="bg-background"
                  placeholder={tipo === 'venda' ? 'Ex.: cliente pediu para separar o cinto também' : tipo === 'entrada' ? 'Ex.: nota 4821 da Toritama' : tipo === 'ajuste' ? 'Ex.: peça com defeito separada' : 'Ex.: trocou o 40 pelo 42'} />
              </label>
            </div>
          )}
        </div>

        <DrawerFooter className="pb-seguro border-t bg-popover pt-3">
          {erro ? <p role="alert" className="flex items-start gap-2 rounded-xl bg-esgotado-suave p-3 text-sm text-esgotado"><TriangleAlert className="mt-0.5 size-4 shrink-0" />{erro}</p> : null}
          {confirmando && p ? (
            <div className="entrar flex flex-col gap-2">
              <p className="text-center text-[15px] font-medium text-balance">{frase}</p>
              <p className="text-center text-xs text-muted-foreground">{itens.map((i) => `${rotuloChave(p, i.chave)} ${tipo === 'ajuste' ? (i.qtd > 0 ? `+${i.qtd}` : i.qtd) : `×${i.qtd}`}`).join(' · ')}</p>
              <div className="grid grid-cols-[auto_1fr] gap-2">
                <Button size="lg" variant="outline" onClick={() => setConfirmando(false)} aria-label="Voltar e mudar"><ArrowLeft /> Voltar</Button>
                <Button size="lg" disabled={enviando} onClick={() => void registrar()}>{enviando ? 'Salvando…' : `Sim, ${info.botao.toLowerCase()}`}</Button>
              </div>
            </div>
          ) : (
            <Button size="lg" disabled={!p || itens.length === 0} onClick={() => setConfirmando(true)} className="numeros">{textoBotao}</Button>
          )}
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

