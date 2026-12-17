/** Lixeira: restaurar ou apagar de vez, com segunda confirmação. */
import { ChevronLeft, RotateCcw, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tela } from '@/components/Tela'
import { Cartao, Miniatura, Vazio } from '@/components/pecinhas'
import { useAgora, useArara } from '@/lib/app'
import { total } from '@/lib/estoque'
import { plural, relativo } from '@/lib/formato'
import { ir, voltarOu } from '@/lib/rota'
import { ArteAraraVazia } from '@/marca/ilustracoes'
import { textos } from '@/conteudo'
import type { Produto } from '@/lib/tipos'

export function Lixeira() {
  const { lixeira, restaurar, apagarDeVez, confirmar, carregando } = useArara()
  const agora = useAgora()

  const deVez = async (lista: Produto[]) => {
    const um = lista.length === 1
    const ok1 = await confirmar({
      titulo: um ? `Apagar ${lista[0].nome} de vez?` : `Esvaziar a lixeira (${plural(lista.length, 'peça', 'peças')})?`,
      texto: 'Depois disso não dá para restaurar. O histórico do que aconteceu continua guardado.',
      acao: um ? 'Apagar de vez' : 'Esvaziar lixeira', destrutivo: true,
    })
    if (!ok1) return
    if (!um) {
      const ok2 = await confirmar({ titulo: 'Tem certeza?', texto: `${plural(lista.length, 'peça será apagada', 'peças serão apagadas')} para sempre.`, acao: 'Sim, apagar tudo', destrutivo: true })
      if (!ok2) return
    }
    await apagarDeVez(lista)
  }

  return (
    <Tela
      titulo="Lixeira"
      voltar={<button onClick={() => voltarOu({ tela: 'ajustes' })} className="-ml-2 mb-1 flex h-9 items-center gap-0.5 rounded-lg pr-2 text-sm font-medium text-white/70 hover:text-white"><ChevronLeft className="size-5" /> Ajustes</button>}
      acoes={lixeira.length > 1 ? <Button variant="ghost" className="text-[oklch(0.8_0.12_25)] hover:bg-white/10 hover:text-[oklch(0.85_0.12_25)]" onClick={() => void deVez(lixeira)}><Trash2 /> Esvaziar</Button> : null}
    >
      {!carregando && lixeira.length === 0 ? (
        <Cartao><Vazio arte={<ArteAraraVazia />} titulo={textos.vazio.lixeira.titulo} texto={textos.vazio.lixeira.texto}
          acao={<Button variant="outline" onClick={() => ir({ tela: 'produtos' })}>Ver produtos</Button>} /></Cartao>
      ) : (
        <>
          <p className="mb-3 px-1 text-sm text-muted-foreground">Peças apagadas ficam aqui até você restaurar ou apagar de vez.</p>
          <Cartao className="divide-y">
            {lixeira.map((p) => (
              <div key={p.id} className="flex flex-wrap items-center gap-3 px-4 py-3">
                <Miniatura produto={p} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[15px] font-semibold">{p.nome}</p>
                  <p className="text-[13px] text-muted-foreground">Apagada {relativo(p.apagadoEm ?? 0, agora)} · {total(p)} peças</p>
                </div>
                <div className="flex w-full gap-2 sm:w-auto">
                  <Button variant="outline" className="flex-1 sm:flex-none" onClick={() => void restaurar(p)}><RotateCcw /> Restaurar</Button>
                  <Button variant="ghost" className="flex-1 !text-esgotado hover:!bg-esgotado-suave sm:flex-none" onClick={() => void deVez([p])}><Trash2 /> Apagar de vez</Button>
                </div>
              </div>
            ))}
          </Cartao>
        </>
      )}
    </Tela>
  )
}
