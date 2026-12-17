/**
 * Telas de exemplo: mostram como usar a moldura, a gaveta, as ações com Desfazer e os estados.
 * Troque pelas telas do produto (e apague este arquivo quando não servir mais de molde).
 */
import { useMemo, useState } from 'react'
import { CheckCircle2, Circle, Pencil, Trash2, X } from 'lucide-react'
import { produto, type Item } from '@/conteudo'
import { abrir, ir, mudarPrefs, useAbertos, useBanco, usePrefs } from '@/lib/estado'
import { apagar, mudar, salvar } from '@/lib/acoes'
import { Cabecalho } from '@/moldura/Moldura'
import { Gaveta } from '@/moldura/Gaveta'
import { Avatar, EsqueletoLista, relativo, Rotulo, Vazio } from '@/moldura/comuns'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function Inicio() {
  const { carregando, itens } = useBanco()
  const { boasVindasFechada } = usePrefs()
  const aFazer = itens.filter((i) => i.etapa === 'a fazer')
  return (
    <>
      <Cabecalho titulo="Início" />
      <main className="mx-auto max-w-5xl space-y-6 px-4 py-4">
        <h2 className="text-2xl font-semibold tracking-tight">Olá, {produto.dona.nome.split(' ')[0]}</h2>
        {!boasVindasFechada && (
          <div className="relative rounded-3xl border bg-accent/50 p-5 pr-12">
            <p className="font-semibold">Seu {produto.nome} já está montado</p>
            <p className="mt-1 text-sm text-muted-foreground">Ele começou com dados de exemplo para você ver tudo funcionando. Quando quiser começar de verdade, apague tudo em Ajustes.</p>
            <Button variant="ghost" size="icon" className="absolute top-2 right-2 rounded-full" aria-label="Fechar boas-vindas" onClick={() => mudarPrefs({ boasVindasFechada: true })}>
              <X />
            </Button>
          </div>
        )}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[['A fazer', aFazer.length], ['Feitos', itens.length - aFazer.length]].map(([n, v]) => (
            <div key={n} className="rounded-3xl border bg-card p-4">
              <p className="text-sm text-muted-foreground">{n}</p>
              <p className="numeros text-3xl font-semibold">{carregando ? '–' : v}</p>
            </div>
          ))}
        </div>
        <section>
          <Rotulo className="pb-2">Próximos</Rotulo>
          {carregando ? <EsqueletoLista linhas={3} /> : aFazer.length ? <Lista itens={aFazer.slice(0, 5)} /> : <Vazio titulo="Nada a fazer" texto="Tudo em dia. Crie um item quando surgir algo novo." />}
          <Button variant="link" className="px-0" onClick={() => ir('itens')}>Ver todos</Button>
        </section>
      </main>
    </>
  )
}

function Lista({ itens }: { itens: Item[] }) {
  return (
    <ul className="divide-y rounded-3xl border bg-card">
      {itens.map((i) => (
        <li key={i.id} className="flex items-center gap-3 px-4 py-3">
          <Button
            variant="ghost"
            size="icon"
            className="shrink-0 rounded-full"
            aria-label={i.etapa === 'feito' ? `Reabrir ${i.titulo}` : `Marcar ${i.titulo} como feito`}
            onClick={() => void mudar('itens', i, { etapa: i.etapa === 'feito' ? 'a fazer' : 'feito' }, { titulo: i.etapa === 'feito' ? `Reabrir "${i.titulo}"?` : `Marcar "${i.titulo}" como feito?`, acao: i.etapa === 'feito' ? 'Reabrir' : 'Marcar como feito', feito: i.etapa === 'feito' ? 'Item reaberto.' : 'Item feito.' })}
          >
            {i.etapa === 'feito' ? <CheckCircle2 className="text-primary" /> : <Circle />}
          </Button>
          <div className="min-w-0 flex-1">
            <p className={`truncate font-medium ${i.etapa === 'feito' ? 'text-muted-foreground line-through' : ''}`}>{i.titulo}</p>
            <p className="text-sm text-muted-foreground">Atualizado {relativo(i.atualizadoEm)}</p>
          </div>
          <Avatar nome={i.responsavel} className="hidden sm:flex" />
          <Button variant="ghost" size="icon" className="rounded-full" aria-label={`Editar ${i.titulo}`} onClick={() => abrir({ novoItem: i.id })}>
            <Pencil />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full" aria-label={`Apagar ${i.titulo}`} onClick={() => void apagar('itens', [{ id: i.id, nome: `"${i.titulo}"` }])}>
            <Trash2 />
          </Button>
        </li>
      ))}
    </ul>
  )
}

export function Itens() {
  const { carregando, itens } = useBanco()
  const [filtro, setFiltro] = useState<'todos' | Item['etapa']>('todos')
  const visiveis = useMemo(() => itens.filter((i) => filtro === 'todos' || i.etapa === filtro), [itens, filtro])
  const barra = (
    <div className="flex gap-2 overflow-x-auto" role="tablist" aria-label="Filtrar itens">
      {(['todos', 'a fazer', 'feito'] as const).map((f) => (
        <Button key={f} role="tab" aria-selected={filtro === f} variant={filtro === f ? 'secondary' : 'ghost'} size="sm" className="rounded-full capitalize" onClick={() => setFiltro(f)}>
          {f} <Badge variant="outline" className="numeros">{f === 'todos' ? itens.length : itens.filter((i) => i.etapa === f).length}</Badge>
        </Button>
      ))}
    </div>
  )
  return (
    <>
      <Cabecalho titulo="Itens" barra={barra} />
      <main className="mx-auto max-w-5xl px-4 py-4">
        {carregando ? <EsqueletoLista /> : visiveis.length ? <Lista itens={visiveis} /> : <Vazio titulo="Nenhum item aqui" texto="Crie o primeiro pelo botão +." acao={<Button onClick={() => abrir({ novoItem: true })}>Novo item</Button>} />}
      </main>
    </>
  )
}

/** Formulário na gaveta padrão: celular de baixo, computador pela lateral. Fica no App, para o botão Criar abrir de qualquer tela. */
export function FormItem() {
  const { novoItem } = useAbertos()
  const { itens } = useBanco()
  const editando = typeof novoItem === 'string' ? itens.find((i) => i.id === novoItem) : undefined
  const inicial = { titulo: editando?.titulo ?? '', responsavel: editando?.responsavel ?? produto.dona.nome }
  const [form, setForm] = useState(inicial)
  const [aberta, setAberta] = useState<unknown>(undefined)
  if (aberta !== novoItem) {
    // Reabriu (ou trocou de item): começa do valor certo.
    setAberta(novoItem)
    setForm(inicial)
  }
  const sujo = !!novoItem && JSON.stringify(form) !== JSON.stringify(inicial)
  const fechar = () => abrir({ novoItem: undefined })
  async function enviar() {
    if (!form.titulo.trim()) return
    await salvar('itens', { ...editando, ...form, titulo: form.titulo.trim(), etapa: editando?.etapa ?? 'a fazer' }, editando ? 'Item salvo.' : 'Item criado.')
    fechar()
  }
  return (
    <Gaveta aberta={!!novoItem} aoFechar={fechar} titulo={editando ? 'Editar item' : 'Novo item'} sujo={sujo} rodape={<Button size="lg" disabled={!form.titulo.trim()} onClick={() => void enviar()}>{editando ? 'Salvar' : 'Criar item'}</Button>}>
      <form className="space-y-4 pt-1" onSubmit={(e) => (e.preventDefault(), void enviar())}>
        <label className="block space-y-1.5">
          <span className="text-sm font-medium">Título</span>
          <Input autoFocus value={form.titulo} onChange={(e) => setForm({ ...form, titulo: e.target.value })} placeholder="O que precisa ser feito" aria-invalid={sujo && !form.titulo.trim()} />
        </label>
        <label className="block space-y-1.5">
          <span className="text-sm font-medium">Responsável</span>
          <Input value={form.responsavel} onChange={(e) => setForm({ ...form, responsavel: e.target.value })} />
        </label>
      </form>
    </Gaveta>
  )
}
