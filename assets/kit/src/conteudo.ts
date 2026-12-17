/**
 * Tudo o que a pessoa vai querer trocar mora aqui: nome do produto, telas, textos
 * e dados de exemplo. As telas leem deste arquivo; nada de texto espalhado pelo código.
 *
 * O exemplo abaixo (uma lista de "itens") é só para o kit funcionar de saída.
 * Troque pelo assunto do produto: as coleções, os tipos, os destinos e os dados.
 */
import { CircleCheck, House, LayoutGrid, Plus, type LucideIcon } from 'lucide-react'
import type { Base, EntradaHistorico, Semente } from '@/lib/dados'

export const produto = {
  nome: 'Produto',
  /** Prefixo das chaves no navegador e do formato do backup: só letras, números e hífen. */
  chave: 'produto',
  descricao: 'Uma frase que diz o que o produto faz e para quem.',
  dona: { nome: 'Ana Ribeiro', cargo: 'Dona' },
}

/** Destinos principais: aparecem no menu lateral (computador), no dock (celular) e na busca. De 3 a 5. */
export const destinos: { rota: string; nome: string; icone: LucideIcon }[] = [
  { rota: 'inicio', nome: 'Início', icone: House },
  { rota: 'itens', nome: 'Itens', icone: CircleCheck },
  { rota: 'ajustes', nome: 'Ajustes', icone: LayoutGrid },
]

/** Opções do botão Criar (menu lateral e botão + do celular). Cada uma abre a gaveta com esse nome. */
export const criar: { nome: string; icone: LucideIcon; gaveta: string }[] = [{ nome: 'Novo item', icone: Plus, gaveta: 'novoItem' }]

/* ---------- Coleções de dados ---------- */
export type Item = Base & { titulo: string; etapa: 'a fazer' | 'feito'; responsavel: string }
export type Colecoes = { itens: Item }
export const COLECOES = ['itens'] as const

/** Nomes legíveis dos campos, para o histórico ("Etapa: a fazer → feito"). */
export const rotulos: Record<string, string> = { titulo: 'Título', etapa: 'Etapa', responsavel: 'Responsável' }

/** Como cada item aparece no histórico e nas confirmações. */
export function tituloDoItem(colecao: keyof Colecoes, item: object): string {
  if (colecao === 'itens') return `Item "${(item as Item).titulo}"`
  return 'Item'
}

/** Dados de exemplo com cara de real: entram só no primeiro uso. Datas relativas a hoje. */
export function dadosDeExemplo(): Semente {
  const dias = (n: number) => new Date(Date.now() - n * 86_400_000).toISOString()
  const item = (id: string, titulo: string, etapa: Item['etapa'], responsavel: string, criado: number, apagado?: number): Item => ({
    id, titulo, etapa, responsavel, criadoEm: dias(criado), atualizadoEm: dias(Math.max(0, criado - 1)), ...(apagado !== undefined ? { apagadoEm: dias(apagado) } : {}),
  })
  const itens = [
    item('i1', 'Revisar a proposta da Construtora Vale Norte', 'a fazer', 'Ana Ribeiro', 3),
    item('i2', 'Enviar o contrato assinado para o financeiro', 'feito', 'Bruno Lima', 6),
    item('i3', 'Agendar a reunião de alinhamento de março', 'a fazer', 'Carla Souza', 1),
    item('i4', 'Atualizar a planilha de fornecedores', 'a fazer', 'Ana Ribeiro', 9, 2),
  ]
  const historico: EntradaHistorico[] = [
    { id: 'h1', quando: dias(2), colecao: 'itens', itemId: 'i4', acao: 'apagou', titulo: 'Item "Atualizar a planilha de fornecedores"', mudancas: [] },
    { id: 'h2', quando: dias(5), colecao: 'itens', itemId: 'i2', acao: 'alterou', titulo: 'Item "Enviar o contrato assinado para o financeiro"', mudancas: [{ campo: 'Etapa', de: 'a fazer', para: 'feito' }] },
  ]
  return { colecoes: { itens }, historico }
}
