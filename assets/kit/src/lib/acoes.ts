/**
 * Ações que mudam dados: perguntam antes, fazem pela camada de dados e mostram um aviso
 * com Desfazer. O Desfazer é a ação inversa, feita também pela camada: assim fica no histórico.
 * Para uma ação nova do produto, siga o mesmo molde: confirmar → fazer → aviso com Desfazer.
 */
import { toast } from 'sonner'
import type { Colecoes } from '@/conteudo'
import type { Base, NomeColecao } from './dados'
import { confirmar, dados } from './estado'

const desfazer = (fazer: () => Promise<unknown>) => ({
  label: 'Desfazer',
  onClick: () => void fazer().then(() => toast('Desfeito.')),
})

/** Salva (cria ou altera). Sem confirmação por padrão: criar e editar já são gestos deliberados. */
export async function salvar<C extends NomeColecao>(c: C, item: Omit<Colecoes[C], keyof Base> & Partial<Base>, aviso: string, pedir?: { titulo: string; descricao?: string; acao: string }) {
  if (pedir && !(await confirmar(pedir))) return undefined
  const anterior = item.id ? await dados.obter(c, item.id) : undefined
  const salvo = await dados.salvar(c, item)
  toast.success(aviso, { action: desfazer(() => (anterior ? dados.salvar(c, anterior) : dados.apagarDeVez(c, salvo.id))) })
  return salvo
}

/** Muda um campo com confirmação (mudar etapa, marcar como feito, cancelar…). */
export async function mudar<C extends NomeColecao>(c: C, item: Colecoes[C], mudanca: Partial<Colecoes[C]>, textos: { titulo: string; descricao?: string; acao: string; feito: string; destrutiva?: boolean }) {
  if (!(await confirmar(textos))) return false
  await dados.salvar(c, { ...item, ...mudanca })
  toast.success(textos.feito, { action: desfazer(() => dados.salvar(c, item)) })
  return true
}

/** Manda um ou vários itens para a lixeira, com confirmação e Desfazer. */
export async function apagar(c: NomeColecao, itens: { id: string; nome: string }[]) {
  if (!itens.length) return false
  const um = itens.length === 1
  const ok = await confirmar({
    titulo: um ? `Apagar ${itens[0].nome}?` : `Apagar ${itens.length} itens?`,
    descricao: `${um ? 'Ele vai' : 'Eles vão'} para a lixeira, de onde dá para restaurar.`,
    acao: um ? 'Apagar' : `Apagar ${itens.length}`,
    destrutiva: true,
  })
  if (!ok) return false
  for (const i of itens) await dados.apagar(c, i.id)
  toast(um ? `${itens[0].nome} foi para a lixeira.` : `${itens.length} itens foram para a lixeira.`, {
    action: desfazer(async () => {
      for (const i of itens) await dados.restaurar(c, i.id)
    }),
  })
  return true
}

export async function restaurar(c: NomeColecao, id: string, nome: string) {
  if (!(await confirmar({ titulo: `Restaurar ${nome}?`, descricao: 'Ele volta para onde estava.', acao: 'Restaurar' }))) return
  await dados.restaurar(c, id)
  toast.success(`${nome} foi restaurado.`, { action: desfazer(() => dados.apagar(c, id)) })
}

export async function apagarDeVez(c: NomeColecao, id: string, nome: string) {
  const ok = await confirmar({
    titulo: `Apagar ${nome} de vez?`,
    descricao: 'Esta ação não tem volta: o item sai da lixeira e não dá mais para restaurar. O histórico guarda que ele existiu.',
    acao: 'Apagar de vez',
    destrutiva: true,
  })
  if (!ok) return
  await dados.apagarDeVez(c, id)
  toast(`${nome} foi apagado de vez.`)
}
