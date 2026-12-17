import { useEffect, type ReactNode } from 'react'
import { destinos, produto } from '@/conteudo'
import { abrir, ir, ROTA_INICIAL, useBanco, useRota } from '@/lib/estado'
import { Moldura, type Aviso, type ItemBusca } from '@/moldura/Moldura'
import { diasDesde } from '@/moldura/comuns'
import { Ajustes, Historico, Lixeira } from '@/telas/Sistema'
import { FormItem, Inicio, Itens } from '@/telas/Exemplo'
import { CircleAlert } from 'lucide-react'

const TELAS: Record<string, () => ReactNode> = {
  inicio: Inicio,
  itens: Itens,
  ajustes: Ajustes,
  lixeira: Lixeira,
  historico: Historico,
}

export default function App() {
  const rota = useRota()
  const { itens } = useBanco()
  const nome = rota.split('-')[0]
  const Tela = TELAS[nome] ?? TELAS[ROTA_INICIAL]
  useEffect(() => {
    const titulo = [...destinos, { rota: 'lixeira', nome: 'Lixeira' }, { rota: 'historico', nome: 'Histórico' }, { rota: 'ajustes', nome: 'Ajustes' }].find((d) => d.rota === nome)?.nome
    document.title = titulo ? `${titulo} · ${produto.nome}` : produto.nome
  }, [nome])

  // Avisos e itens da busca vêm dos dados do produto.
  const avisos: Aviso[] = itens
    .filter((i) => i.etapa === 'a fazer' && diasDesde(i.criadoEm) > 2)
    .map((i) => ({ id: `parado-${i.id}`, titulo: `"${i.titulo}" está parado`, texto: `Com ${i.responsavel} há mais de 2 dias.`, quando: i.atualizadoEm, icone: CircleAlert, abrir: () => (ir('itens'), abrir({ novoItem: i.id })) }))
  const busca: ItemBusca[] = itens.map((i) => ({ grupo: 'Itens', valor: i.id, rotulo: i.titulo, detalhe: i.responsavel, abrir: () => (ir('itens'), abrir({ novoItem: i.id })) }))

  return (
    <Moldura avisos={avisos} busca={busca}>
      <Tela />
      <FormItem />
    </Moldura>
  )
}
