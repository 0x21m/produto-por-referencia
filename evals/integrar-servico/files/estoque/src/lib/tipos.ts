export type Modelo =
  | 'vestido' | 'blusa' | 'camisa' | 'calca' | 'saia' | 'short' | 'jaqueta'
  | 'macacao' | 'cardigan' | 'regata' | 'body' | 'top' | 'bolsa' | 'cinto' | 'lenco'

export type Cor = { nome: string; hex: string }

export type Canal = 'loja' | 'instagram' | 'whatsapp' | 'shopee' | 'tiktok'
export type Pagamento = 'pix' | 'cartao' | 'dinheiro'
export type TipoMov = 'venda' | 'entrada' | 'ajuste' | 'devolucao'

/** Campos que toda coleção tem. */
export type Base = { id: string; criadoEm: number; atualizadoEm: number; apagadoEm?: number }

export type Produto = Base & {
  nome: string
  sku: string
  categoria: string
  modelo: Modelo
  preco: number
  custo: number
  fornecedorId: string
  tamanhos: string[]
  cores: Cor[]
  /** quantidade por variante; a chave é "tamanho|cor" */
  estoque: Record<string, number>
  minimo: number
  status: 'ativo' | 'rascunho'
  canais: Canal[]
  anotacoes: string
}

export type ItemMov = { chave: string; qtd: number }

export type Movimentacao = Base & {
  tipo: TipoMov
  produtoId: string
  produtoNome: string
  /** qtd sempre positiva em venda/entrada/devolução; no ajuste é a diferença (pode ser negativa) */
  itens: ItemMov[]
  canal?: Canal
  pagamento?: Pagamento
  valor: number
  pessoa: string
  obs: string
}

export type Fornecedor = Base & { nome: string; cidade: string; whatsapp: string }

export type Loja = Base & {
  nome: string
  cidade: string
  dona: string
  instagram: string
  minimoPadrao: number
  tema: 'claro' | 'escuro'
  boasVindasFechada: boolean
  /** notificações até esta data já foram vistas */
  lidasAte: number
}

export type Colecoes = {
  produtos: Produto
  movimentacoes: Movimentacao
  fornecedores: Fornecedor
  loja: Loja
}
export type NomeColecao = keyof Colecoes

export type TipoHistorico =
  | TipoMov | 'criou' | 'editou' | 'lixeira' | 'restaurou' | 'apagou-de-vez' | 'desfez' | 'importou'

export type Mudanca = { campo: string; de: string | number; para: string | number }

export type RegistroHistorico = {
  id: string
  quando: number
  colecao: NomeColecao | 'backup'
  itemId: string
  tipo: TipoHistorico
  resumo: string
  mudancas: Mudanca[]
  pessoa?: string
  canal?: Canal
  valor?: number
  /** soma das quantidades movidas (negativa em saída) */
  qtd?: number
}
