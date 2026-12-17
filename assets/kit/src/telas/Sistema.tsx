/** Telas que todo app de uso diário tem: Lixeira, Histórico e Ajustes (tema e backup). */
import { useRef, useState } from 'react'
import { ClipboardCopy, Download, History, RotateCcw, Trash2, Upload } from 'lucide-react'
import { useTheme } from 'next-themes'
import { toast } from 'sonner'
import { COLECOES, produto, tituloDoItem } from '@/conteudo'
import { confirmar, dados, useConsulta } from '@/lib/estado'
import { apagarDeVez, restaurar } from '@/lib/acoes'
import type { EntradaHistorico } from '@/lib/dados'
import { Cabecalho, IndicadorSalvo } from '@/moldura/Moldura'
import { diaPorExtenso, relativo, Rotulo, Vazio } from '@/moldura/comuns'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'

export function Lixeira() {
  const itens = useConsulta(
    async () => (await Promise.all(COLECOES.map(async (c) => (await dados.listarLixeira(c)).map((i) => ({ c, i }))))).flat().sort((a, b) => (b.i.apagadoEm ?? '').localeCompare(a.i.apagadoEm ?? '')),
    [],
  )
  return (
    <>
      <Cabecalho titulo="Lixeira" />
      <main className="mx-auto max-w-3xl px-4 py-2">
        {itens.length === 0 ? (
          <Vazio icone={Trash2} titulo="A lixeira está vazia" texto="O que você apagar fica aqui, e dá para restaurar quando quiser." />
        ) : (
          <ul className="divide-y">
            {itens.map(({ c, i }) => {
              const nome = tituloDoItem(c, i)
              return (
                <li key={`${c}-${i.id}`} className="flex flex-wrap items-center gap-3 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{nome}</p>
                    <p className="text-sm text-muted-foreground">Apagado {relativo(i.apagadoEm!)}</p>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => void restaurar(c, i.id, nome)}>
                    <RotateCcw /> Restaurar
                  </Button>
                  <Button variant="ghost" size="sm" className="text-destructive" onClick={() => void apagarDeVez(c, i.id, nome)}>
                    Apagar de vez
                  </Button>
                </li>
              )
            })}
          </ul>
        )}
      </main>
    </>
  )
}

const VERBO: Record<EntradaHistorico['acao'], string> = { criou: 'Criado', alterou: 'Alterado', apagou: 'Foi para a lixeira', restaurou: 'Restaurado', 'apagou de vez': 'Apagado de vez', importou: 'Backup importado', limpou: 'Dados apagados' }

export function Historico() {
  const entradas = useConsulta(() => dados.historico(), [] as EntradaHistorico[])
  const porDia = Object.entries(entradas.reduce<Record<string, EntradaHistorico[]>>((g, e) => ((g[e.quando.slice(0, 10)] ??= []).push(e), g), {}))
  return (
    <>
      <Cabecalho titulo="Histórico" />
      <main className="mx-auto max-w-3xl px-4 py-2">
        {entradas.length === 0 && <Vazio icone={History} titulo="Nada mudou ainda" texto="Cada criação, mudança e exclusão aparece aqui, com o antes e o depois." />}
        {porDia.map(([dia, lista]) => (
          <section key={dia} className="py-3">
            <Rotulo className="pb-2 first-letter:uppercase">{diaPorExtenso(`${dia}T12:00`)}</Rotulo>
            <ul className="space-y-2">
              {lista!.map((e) => (
                <li key={e.id} className="rounded-2xl border bg-card p-3">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="min-w-0 truncate font-medium">{e.titulo}</p>
                    <span className="shrink-0 text-xs text-muted-foreground">{relativo(e.quando)}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{VERBO[e.acao]}</p>
                  {e.mudancas.map((m, i) => (
                    <p key={i} className="text-sm">
                      <span className="text-muted-foreground">{m.campo}:</span> {m.de && <s className="text-muted-foreground">{m.de}</s>} {m.de && '→'} {m.para}
                    </p>
                  ))}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
    </>
  )
}

export function Ajustes() {
  const { theme, setTheme } = useTheme()
  const [colado, setColado] = useState('')
  const arquivo = useRef<HTMLInputElement>(null)

  async function importar(texto: string) {
    if (!(await confirmar({ titulo: 'Importar este backup?', descricao: 'Ele se junta ao que já existe: nada é apagado, e no mesmo item vence a versão mais recente.', acao: 'Importar' }))) return
    try {
      const r = await dados.importar(texto)
      toast.success(`Backup importado: ${r.novos} novos, ${r.atualizados} atualizados.`)
      setColado('')
    } catch (e) {
      toast.error((e as Error).message)
    }
  }
  async function baixar() {
    const url = URL.createObjectURL(new Blob([await dados.exportar()], { type: 'application/json' }))
    const a = Object.assign(document.createElement('a'), { href: url, download: `${produto.chave}-backup-${new Date().toISOString().slice(0, 10)}.json` })
    a.click()
    URL.revokeObjectURL(url)
  }
  async function copiar() {
    try {
      await navigator.clipboard.writeText(await dados.exportar())
      toast.success('Backup copiado. Cole num lugar seguro, como um e-mail para você mesma.')
    } catch {
      toast.error('Não deu para copiar aqui. Use "Baixar backup".')
    }
  }

  return (
    <>
      <Cabecalho titulo="Ajustes" />
      <main className="mx-auto max-w-3xl space-y-8 px-4 py-4">
        <section className="space-y-3">
          <Rotulo>Aparência</Rotulo>
          <div className="grid grid-cols-3 gap-1 rounded-xl bg-muted p-1" role="radiogroup" aria-label="Tema">
            {[['light', 'Claro'], ['dark', 'Escuro'], ['system', 'Do aparelho']].map(([v, n]) => (
              <button key={v} role="radio" aria-checked={theme === v} onClick={() => setTheme(v)} className={`h-10 rounded-lg text-sm font-medium ${theme === v ? 'bg-card shadow-sm' : 'text-muted-foreground'}`}>
                {n}
              </button>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <Rotulo>Backup</Rotulo>
          <p className="text-sm text-muted-foreground">Os dados ficam só neste aparelho. Guarde um backup de vez em quando, e use-o para levar tudo para outro aparelho.</p>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => void baixar()}><Download /> Baixar backup</Button>
            <Button variant="outline" onClick={() => void copiar()}><ClipboardCopy /> Copiar backup</Button>
            <Button variant="outline" onClick={() => arquivo.current?.click()}><Upload /> Importar arquivo</Button>
            <input ref={arquivo} type="file" accept="application/json,.json" className="sr-only" onChange={async (e) => { const f = e.target.files?.[0]; e.target.value = ''; if (f) await importar(await f.text()) }} />
          </div>
          <Textarea value={colado} onChange={(e) => setColado(e.target.value)} placeholder="Ou cole aqui o texto de um backup" className="min-h-24" aria-label="Texto do backup" />
          <Button disabled={!colado.trim()} onClick={() => void importar(colado)}>Importar texto colado</Button>
          <IndicadorSalvo />
        </section>

        <section className="space-y-3">
          <Rotulo>Dados de exemplo</Rotulo>
          <p className="text-sm text-muted-foreground">O app começou com dados de exemplo. Quando for usar de verdade, apague tudo e comece do zero.</p>
          <div className="flex flex-wrap gap-2">
            <Button variant="destructive" onClick={async () => { if (await confirmar({ titulo: 'Apagar todos os dados?', descricao: 'Tudo some, inclusive a lixeira e o histórico. Se quiser guardar algo, baixe um backup antes.', acao: 'Apagar e começar do zero', destrutiva: true })) { await dados.limparTudo(); toast('Tudo apagado. O app está pronto para começar.') } }}>
              Apagar dados de exemplo
            </Button>
            <Button variant="ghost" onClick={async () => { if (await confirmar({ titulo: 'Voltar aos dados de exemplo?', descricao: 'O que existe hoje é trocado pelos exemplos do início.', acao: 'Voltar aos exemplos', destrutiva: true })) await dados.recomecarComExemplos() }}>
              Voltar aos exemplos
            </Button>
          </div>
        </section>
      </main>
    </>
  )
}
