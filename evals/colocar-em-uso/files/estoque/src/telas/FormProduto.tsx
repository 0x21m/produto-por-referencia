/**
 * Gaveta Novo / Editar produto: "Cancelar / Salvar" fixos e blocos separados por faixa cinza,
 * como o editar produto da Shopify (ficha F5); tamanhos e cores em chips (F6).
 */
import { useEffect, useMemo, useState } from 'react'
import type React from 'react'
import { Check } from 'lucide-react'
import { Drawer, DrawerContent, DrawerDescription, DrawerTitle } from '@/components/ui/drawer'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { QuantityStepper } from '@/components/ui/quantity-stepper'
import { LogoCanal, Miniatura } from '@/components/pecinhas'
import { useArara } from '@/lib/app'
import { useComputador } from '@/lib/rota'
import * as dados from '@/lib/dados'
import { chave, margem, rotuloChave, variantes } from '@/lib/estoque'
import { brl, pct } from '@/lib/formato'
import { cn } from '@/lib/utils'
import type { Canal, Cor, Modelo, Produto } from '@/lib/tipos'
import { canais as nomesCanais, categorias, grades, modelos, paleta } from '@/conteudo'
import { ir } from '@/lib/rota'

type Rascunho = {
  nome: string; categoria: string; modelo: Modelo; sku: string; fornecedorId: string
  preco: string; custo: string; tamanhos: string[]; cores: Cor[]; minimo: number
  status: 'ativo' | 'rascunho'; canais: Canal[]; anotacoes: string; estoque: Record<string, number>
}

const numero = (s: string) => Number(s.replace(/\./g, '').replace(',', '.'))
const paraTexto = (n: number) => (n ? n.toFixed(2).replace('.', ',') : '')

export function FormProduto({ aberto, aoFechar, produto }: { aberto: boolean; aoFechar: () => void; produto?: Produto }) {
  const { fornecedores, loja, salvarProduto, confirmar, produtos } = useArara()
  const computador = useComputador()
  const inicial = useMemo<Rascunho>(() => produto ? {
    nome: produto.nome, categoria: produto.categoria, modelo: produto.modelo, sku: produto.sku, fornecedorId: produto.fornecedorId,
    preco: paraTexto(produto.preco), custo: paraTexto(produto.custo), tamanhos: produto.tamanhos, cores: produto.cores,
    minimo: produto.minimo, status: produto.status, canais: produto.canais, anotacoes: produto.anotacoes, estoque: produto.estoque,
  } : {
    nome: '', categoria: 'Vestidos', modelo: 'vestido', sku: '', fornecedorId: fornecedores[0]?.id ?? '',
    preco: '', custo: '', tamanhos: [...grades.roupa], cores: [paleta[0]], minimo: loja.minimoPadrao,
    status: 'ativo', canais: ['loja', 'instagram', 'whatsapp'], anotacoes: '', estoque: {},
  }, [produto, fornecedores, loja.minimoPadrao])

  const [r, setR] = useState<Rascunho>(inicial)
  const [tentou, setTentou] = useState(false)
  const [salvando, setSalvando] = useState(false)
  useEffect(() => { if (aberto) { setR(inicial); setTentou(false) } }, [aberto, inicial])

  const muda = <K extends keyof Rascunho>(k: K, v: Rascunho[K]) => setR((x) => ({ ...x, [k]: v }))
  const sujo = JSON.stringify(r) !== JSON.stringify(inicial)
  const preco = numero(r.preco), custo = numero(r.custo)
  const erros = {
    nome: r.nome.trim().length < 2 ? 'Dê um nome à peça (ex.: Vestido Midi Linho).' : '',
    preco: !(preco > 0) ? 'Informe o preço de venda.' : '',
    custo: r.custo && !(custo >= 0) ? 'Custo inválido.' : custo > preco ? 'O custo está maior que o preço.' : '',
    tamanhos: r.tamanhos.length ? '' : 'Escolha pelo menos um tamanho.',
    cores: r.cores.length ? '' : 'Escolha pelo menos uma cor.',
  }
  const valido = !Object.values(erros).some(Boolean)

  const sugestaoSku = () => {
    const prefixo = r.categoria.slice(0, 3).normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase()
    return `${prefixo}-${String(produtos.length + 1).padStart(3, '0')}`
  }

  const fechar = async () => {
    if (sujo && !(await confirmar({ titulo: 'Descartar o que você preencheu?', texto: 'As mudanças desta peça não foram salvas e vão se perder.', acao: 'Descartar', destrutivo: true }))) return
    aoFechar()
  }

  const salvar = async () => {
    setTentou(true)
    if (!valido) {
      document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
      return
    }
    setSalvando(true)
    const estoque = Object.fromEntries(variantes(r).map((k) => [k, r.estoque[k] ?? 0]))
    const novo: Produto = {
      id: produto?.id ?? dados.novoId('p'), criadoEm: produto?.criadoEm ?? Date.now(), atualizadoEm: Date.now(),
      nome: r.nome.trim(), sku: r.sku.trim() || sugestaoSku(), categoria: r.categoria, modelo: r.modelo, preco, custo: custo || 0,
      fornecedorId: r.fornecedorId, tamanhos: r.tamanhos, cores: r.cores, estoque, minimo: r.minimo, status: r.status,
      canais: r.canais, anotacoes: r.anotacoes.trim(),
    }
    await salvarProduto(novo, produto)
    setSalvando(false)
    aoFechar()
    if (!produto) ir({ tela: 'produto', id: novo.id })
  }

  const presetGrade = (g: keyof typeof grades) => muda('tamanhos', [...grades[g]])
  const todosTamanhos = [...new Set([...grades.roupa, ...grades.numeracao, ...grades.unico, ...r.tamanhos])]
  const gradeAtual = (Object.keys(grades) as (keyof typeof grades)[]).find((g) => r.tamanhos.every((t) => grades[g].includes(t)))
  const visiveis = gradeAtual ? grades[gradeAtual] : todosTamanhos

  return (
    <Drawer open={aberto} onOpenChange={(a) => { if (!a) void fechar() }} direction={computador ? 'right' : 'bottom'} repositionInputs={false} dismissible={!sujo}>
      <DrawerContent className={cn('flex flex-col bg-pagina', computador ? 'w-[520px] sm:max-w-[520px] data-[vaul-drawer-direction=right]:w-[520px]' : 'h-[96dvh] max-h-[96dvh] rounded-t-[24px] data-[vaul-drawer-direction=bottom]:max-h-[96dvh]')}>
        <div className="flex items-center justify-between gap-2 border-b bg-popover px-3 py-2">
          <Button variant="ghost" onClick={() => void fechar()}>Cancelar</Button>
          <div className="min-w-0 text-center">
            <DrawerTitle className="truncate text-[16px] font-semibold">{produto ? 'Editar peça' : 'Novo produto'}</DrawerTitle>
            <DrawerDescription className="sr-only">Preencha os dados da peça e toque em Salvar produto.</DrawerDescription>
          </div>
          <Button disabled={salvando} onClick={() => void salvar()}>{salvando ? 'Salvando…' : produto ? 'Salvar' : 'Salvar produto'}</Button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto pb-10">
          <Bloco>
            <div className="flex items-center gap-3">
              <Miniatura produto={{ nome: r.nome, modelo: r.modelo, cores: r.cores.length ? r.cores : [paleta[1]] }} tamanho="lg" />
              <div className="flex-1">
                <p className="text-sm font-medium">Situação</p>
                <p className="text-xs text-muted-foreground">{r.status === 'ativo' ? 'Ativa: aparece nas vendas e nos alertas de reposição.' : 'Rascunho: fica guardada, fora das vendas.'}</p>
              </div>
              <label className="flex items-center gap-2 text-sm font-medium">
                <Switch checked={r.status === 'ativo'} onCheckedChange={(v) => muda('status', v ? 'ativo' : 'rascunho')} aria-label="Peça ativa" />
                {r.status === 'ativo' ? 'Ativa' : 'Rascunho'}
              </label>
            </div>
          </Bloco>

          <Bloco titulo="Peça">
            <Campo rotulo="Nome" erro={tentou ? erros.nome : ''}>
              {(id, inval) => <Input id={id} aria-invalid={inval} value={r.nome} onChange={(e) => muda('nome', e.target.value)} placeholder="Ex.: Vestido Midi Linho Alça Fina" maxLength={80} />}
            </Campo>
            <div className="grid grid-cols-2 gap-3">
              <Campo rotulo="Categoria">
                {(id) => (
                  <Select value={r.categoria} onValueChange={(v) => muda('categoria', v)}>
                    <SelectTrigger id={id} className="w-full"><SelectValue /></SelectTrigger>
                    <SelectContent>{categorias.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                  </Select>
                )}
              </Campo>
              <Campo rotulo="Desenho">
                {(id) => (
                  <Select value={r.modelo} onValueChange={(v) => muda('modelo', v as Modelo)}>
                    <SelectTrigger id={id} className="w-full"><SelectValue /></SelectTrigger>
                    <SelectContent>{modelos.map((m) => <SelectItem key={m.id} value={m.id}>{m.nome}</SelectItem>)}</SelectContent>
                  </Select>
                )}
              </Campo>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Campo rotulo="Código (SKU)" ajuda="Deixe em branco para criar sozinho.">
                {(id) => <Input id={id} value={r.sku} onChange={(e) => muda('sku', e.target.value.toUpperCase())} placeholder={sugestaoSku()} className="font-mono" maxLength={20} />}
              </Campo>
              <Campo rotulo="Fornecedor">
                {(id) => (
                  <Select value={r.fornecedorId} onValueChange={(v) => muda('fornecedorId', v)}>
                    <SelectTrigger id={id} className="w-full"><SelectValue placeholder="Escolha" /></SelectTrigger>
                    <SelectContent>{fornecedores.map((f) => <SelectItem key={f.id} value={f.id}>{f.nome}</SelectItem>)}</SelectContent>
                  </Select>
                )}
              </Campo>
            </div>
          </Bloco>

          <Bloco titulo="Preço">
            <div className="grid grid-cols-2 gap-3">
              <Campo rotulo="Preço de venda" erro={tentou ? erros.preco : ''}>
                {(id, inval) => <Dinheiro id={id} inval={inval} valor={r.preco} aoMudar={(v) => muda('preco', v)} />}
              </Campo>
              <Campo rotulo="Custo" erro={erros.custo}>
                {(id, inval) => <Dinheiro id={id} inval={inval} valor={r.custo} aoMudar={(v) => muda('custo', v)} />}
              </Campo>
            </div>
            {preco > 0 && custo > 0 && custo <= preco ? (
              <p className="numeros text-sm text-muted-foreground">Margem de <b className="text-marca">{pct(margem({ preco, custo }))}</b> · lucro de {brl(preco - custo)} por peça</p>
            ) : null}
          </Bloco>

          <Bloco titulo="Grade">
            <div>
              <p className="mb-2 text-sm font-medium">Tamanhos</p>
              <div className="mb-2 flex gap-1 rounded-xl bg-muted p-1">
                {([['roupa', 'PP a GG'], ['numeracao', '36 a 46'], ['unico', 'Único']] as const).map(([g, nome]) => (
                  <button key={g} type="button" onClick={() => presetGrade(g)} aria-pressed={gradeAtual === g}
                    className={cn('h-9 flex-1 rounded-lg text-[13px] font-medium', gradeAtual === g ? 'bg-card shadow-sm' : 'text-muted-foreground')}>{nome}</button>
                ))}
              </div>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Tamanhos da peça">
                {visiveis.map((t) => {
                  const on = r.tamanhos.includes(t)
                  return (
                    <button key={t} type="button" aria-pressed={on}
                      onClick={() => muda('tamanhos', on ? r.tamanhos.filter((x) => x !== t) : visiveis.filter((x) => x === t || r.tamanhos.includes(x)))}
                      className={cn('h-11 min-w-12 rounded-lg border px-3 text-sm font-semibold', on ? 'border-foreground bg-foreground text-background' : 'bg-background text-muted-foreground')}>{t}</button>
                  )
                })}
              </div>
              {tentou && erros.tamanhos ? <p className="mt-1.5 text-xs text-esgotado">{erros.tamanhos}</p> : null}
            </div>
            <div>
              <p className="mb-2 text-sm font-medium">Cores <span className="font-normal text-muted-foreground">({r.cores.length})</span></p>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Cores da peça">
                {paleta.map((c) => {
                  const on = r.cores.some((x) => x.nome === c.nome)
                  return (
                    <button key={c.nome} type="button" aria-pressed={on}
                      onClick={() => muda('cores', on ? r.cores.filter((x) => x.nome !== c.nome) : [...r.cores, c])}
                      className={cn('flex h-9 items-center gap-1.5 rounded-full border pr-3 pl-1 text-[13px] font-medium', on ? 'border-marca bg-marca-suave text-marca' : 'bg-background text-muted-foreground')}>
                      <span className="flex size-7 items-center justify-center rounded-full ring-1 ring-black/15" style={{ background: c.hex }}>{on ? <Check className="size-3.5 mix-blend-difference text-white" /> : null}</span>
                      {c.nome}
                    </button>
                  )
                })}
              </div>
              {tentou && erros.cores ? <p className="mt-1.5 text-xs text-esgotado">{erros.cores}</p> : null}
            </div>
          </Bloco>

          <Bloco titulo="Estoque">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-medium">Mínimo por tamanho</p>
                <p className="text-xs text-muted-foreground">Abaixo disso, a peça entra em “Repor agora”.</p>
              </div>
              <QuantityStepper value={r.minimo} onValueChange={(v) => muda('minimo', v)} min={0} max={20} label="Estoque mínimo" />
            </div>
            {produto ? (
              <p className="rounded-xl bg-muted p-3 text-[13px] text-muted-foreground">Para mudar as quantidades, use <b className="text-foreground">Contagem</b> ou <b className="text-foreground">Entrada</b> na página da peça. Assim tudo fica no histórico.</p>
            ) : r.tamanhos.length && r.cores.length ? (
              <div>
                <p className="mb-1 text-sm font-medium">Quantidade inicial</p>
                <ul className="divide-y rounded-2xl border bg-background">
                  {r.cores.flatMap((c) => r.tamanhos.map((t) => chave(t, c.nome))).map((k) => (
                    <li key={k} className="flex items-center justify-between gap-3 py-1.5 pr-1.5 pl-3">
                      <span className="text-[15px] font-medium">{rotuloChave(r, k)}</span>
                      <QuantityStepper value={r.estoque[k] ?? 0} onValueChange={(v) => muda('estoque', { ...r.estoque, [k]: v })} min={0} max={999} label={`Quantidade inicial de ${rotuloChave(r, k)}`} />
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </Bloco>

          <Bloco titulo="Onde vende">
            <div className="flex flex-wrap gap-2">
              {(Object.keys(nomesCanais) as Canal[]).map((c) => {
                const on = r.canais.includes(c)
                return (
                  <button key={c} type="button" aria-pressed={on} onClick={() => muda('canais', on ? r.canais.filter((x) => x !== c) : [...r.canais, c])}
                    className={cn('flex h-10 items-center gap-2 rounded-full border pr-3.5 pl-2 text-[13px] font-medium', on ? 'border-marca bg-marca-suave text-marca' : 'bg-background text-muted-foreground')}>
                    <LogoCanal canal={c} className={cn('size-6 rounded-full', !on && 'opacity-60 grayscale')} /> {nomesCanais[c]}
                  </button>
                )
              })}
            </div>
          </Bloco>

          <Bloco titulo="Anotações">
            <Campo rotulo="Só a equipe vê">
              {(id) => <Textarea id={id} value={r.anotacoes} onChange={(e) => muda('anotacoes', e.target.value)} rows={3} placeholder="Ex.: modelagem pequena, sugerir um número acima." className="bg-background" />}
            </Campo>
          </Bloco>
        </div>
      </DrawerContent>
    </Drawer>
  )
}

function Bloco({ titulo, children }: { titulo?: string; children: React.ReactNode }) {
  return (
    <section className="mt-2 flex flex-col gap-3 bg-popover px-4 py-4 first:mt-0">
      {titulo ? <h3 className="text-[15px] font-semibold">{titulo}</h3> : null}
      {children}
    </section>
  )
}

let contadorCampos = 0
function Campo({ rotulo, ajuda, erro, children }: { rotulo: string; ajuda?: string; erro?: string; children: (id: string, invalido: boolean) => React.ReactNode }) {
  const [id] = useState(() => `campo-${++contadorCampos}`)
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">{rotulo}</label>
      {children(id, !!erro)}
      {erro ? <p className="text-xs text-esgotado" role="alert">{erro}</p> : ajuda ? <p className="text-xs text-muted-foreground">{ajuda}</p> : null}
    </div>
  )
}

function Dinheiro({ id, valor, aoMudar, inval }: { id: string; valor: string; aoMudar: (v: string) => void; inval: boolean }) {
  return (
    <div className="relative">
      <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-muted-foreground">R$</span>
      <Input id={id} aria-invalid={inval} inputMode="decimal" value={valor} placeholder="0,00" className="numeros pl-9"
        onChange={(e) => aoMudar(e.target.value.replace(/[^\d,]/g, '').replace(/,(?=.*,)/g, ''))} />
    </div>
  )
}
