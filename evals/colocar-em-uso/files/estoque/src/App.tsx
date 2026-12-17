import { useEffect } from 'react'
import { RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Shell } from '@/components/Shell'
import { AraraProvider, useArara } from '@/lib/app'
import { useComputador, useRota, type Rota } from '@/lib/rota'
import { Inicio } from '@/telas/Inicio'
import { Produtos } from '@/telas/Produtos'
import { Produto } from '@/telas/Produto'
import { Historico } from '@/telas/Historico'
import { Ajustes } from '@/telas/Ajustes'
import { Lixeira } from '@/telas/Lixeira'
import { Simbolo } from '@/marca/Logo'
import { app, textos } from '@/conteudo'

const titulos: Record<Rota['tela'], string> = {
  inicio: 'Início', produtos: 'Produtos', produto: 'Produto', historico: 'Histórico', ajustes: 'Ajustes', lixeira: 'Lixeira',
}

function Telas() {
  const rota = useRota()
  const computador = useComputador()
  const { erro, produtos } = useArara()

  useEffect(() => {
    const nome = rota.tela === 'produto' ? produtos.find((p) => p.id === rota.id)?.nome ?? 'Produto' : titulos[rota.tela]
    document.title = `${nome} · ${app.nome}`
  }, [rota, produtos])

  if (erro) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-tinta p-8 text-center text-white">
        <Simbolo className="size-14" />
        <p className="max-w-sm text-pretty">{textos.erroCarregar}</p>
        <code className="max-w-sm rounded-xl bg-white/10 p-3 text-xs">{erro}</code>
        <Button onClick={() => location.reload()} className="bg-white text-tinta hover:bg-white/90"><RefreshCw /> Recarregar</Button>
      </div>
    )
  }

  let tela
  switch (rota.tela) {
    case 'produtos': tela = <Produtos />; break
    case 'produto':
      tela = computador ? (
        <div className="grid h-dvh grid-cols-[380px_1fr] xl:grid-cols-[420px_1fr]">
          <div className="min-h-0 border-r"><Produtos selecionadoId={rota.id} embutido /></div>
          <div className="min-h-0 overflow-y-auto bg-tinta"><Produto id={rota.id} lado /></div>
        </div>
      ) : <Produto id={rota.id} />
      break
    case 'historico': tela = <Historico />; break
    case 'ajustes': tela = <Ajustes />; break
    case 'lixeira': tela = <Lixeira />; break
    default: tela = <Inicio />
  }
  return <Shell rota={rota}>{tela}</Shell>
}

export default function App() {
  return (
    <AraraProvider>
      <Telas />
    </AraraProvider>
  )
}
