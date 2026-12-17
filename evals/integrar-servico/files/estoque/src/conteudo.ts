/**
 * TEXTOS E DADOS DE EXEMPLO DO ARARA — troque aqui.
 * Tudo o que é nome, texto de tela, loja, equipe, fornecedores e peças de exemplo mora neste arquivo.
 * Os dados de exemplo entram só no primeiro uso; "Ajustes → Apagar dados de exemplo" limpa tudo.
 * Lista completa do que foi inventado: CONTEUDO.md.
 */
import type {
  Canal, Colecoes, Cor, Fornecedor, Loja, Modelo, Movimentacao, Pagamento, Produto, RegistroHistorico, TipoMov,
} from '@/lib/tipos'

// ---------- marca e textos ----------

export const app = {
  nome: 'Arara',
  slogan: 'O estoque da sua loja de roupas, no bolso.',
  descricao: 'Controle peças, tamanhos e cores, registre vendas em dois toques e saiba o que repor antes de acabar.',
}

export const lojaPadrao: Omit<Loja, 'criadoEm' | 'atualizadoEm'> = {
  id: 'loja',
  nome: 'Ateliê Jabuticaba',
  cidade: 'Belo Horizonte, MG',
  dona: 'Carla Menezes',
  instagram: '@ateliejabuticaba',
  minimoPadrao: 2,
  tema: 'claro',
  boasVindasFechada: false,
  lidasAte: 0,
}

export const equipe = [
  { nome: 'Carla Menezes', papel: 'Dona', cor: '#2747C9' },
  { nome: 'Bruno Lacerda', papel: 'Vendedor', cor: '#C0603F' },
  { nome: 'Lívia Prado', papel: 'Vendedora', cor: '#6B7044' },
]
/** Quem está usando o app agora (aparece no perfil e no histórico). */
export const pessoaAtual = equipe[0].nome

export const textos = {
  boasVindas: {
    titulo: 'Boas-vindas ao Arara',
    texto: 'Sua loja de exemplo já está montada para você ver tudo funcionando. Comece por aqui:',
    textoVazio: 'Agora o Arara é todo seu. Três passos para começar:',
    passos: [
      { id: 'venda', titulo: 'Registre uma venda', detalhe: 'Toque no + (no computador, em Registrar) e escolha a peça.' },
      { id: 'produto', titulo: 'Cadastre uma peça sua', detalhe: 'Em Produtos, toque em "Novo produto".' },
      { id: 'backup', titulo: 'Guarde um backup', detalhe: 'Em Ajustes, copie ou baixe seus dados.' },
    ],
  },
  vazio: {
    produtos: { titulo: 'Nenhuma peça por aqui', texto: 'Cadastre a primeira peça da loja para começar a controlar o estoque.' },
    busca: { titulo: 'Nada encontrado', texto: 'Tente outro nome, a cor ou o código da peça. Ou limpe os filtros.' },
    historico: { titulo: 'Nada registrado ainda', texto: 'Vendas, entradas e mudanças nas peças aparecem aqui, por dia.' },
    lixeira: { titulo: 'A lixeira está vazia', texto: 'Peças apagadas ficam aqui até você restaurar ou apagar de vez.' },
    repor: { titulo: 'Tudo abastecido', texto: 'Nenhuma peça está no mínimo. Quando estiver, ela aparece aqui.' },
    vendas: { titulo: 'Sem vendas neste período', texto: 'Registre uma venda pelo + e ela aparece aqui na hora.' },
  },
  erroCarregar: 'Não conseguimos abrir seus dados. Recarregue a página; se continuar, importe o último backup em Ajustes.',
}

// ---------- catálogo ----------

export const categorias = ['Vestidos', 'Blusas', 'Camisas', 'Calças', 'Saias', 'Shorts', 'Casacos', 'Macacões', 'Acessórios']

export const grades = {
  roupa: ['PP', 'P', 'M', 'G', 'GG'],
  numeracao: ['36', '38', '40', '42', '44', '46'],
  unico: ['Único'],
}

export const paleta: Cor[] = [
  { nome: 'Terracota', hex: '#C0603F' },
  { nome: 'Off-white', hex: '#EFE8DA' },
  { nome: 'Preto', hex: '#232327' },
  { nome: 'Azul-marinho', hex: '#23314F' },
  { nome: 'Verde-oliva', hex: '#6B7044' },
  { nome: 'Rosa-chá', hex: '#D9A6A0' },
  { nome: 'Caramelo', hex: '#B57A45' },
  { nome: 'Jeans claro', hex: '#8FA9C9' },
  { nome: 'Jeans escuro', hex: '#3B4E6E' },
  { nome: 'Vinho', hex: '#6E2A35' },
  { nome: 'Amarelo-manteiga', hex: '#EFD58E' },
  { nome: 'Lilás', hex: '#B7A6D6' },
  { nome: 'Branco', hex: '#F6F5F1' },
  { nome: 'Cinza mescla', hex: '#A7A9AC' },
  { nome: 'Bege', hex: '#D8C3A5' },
  { nome: 'Verde-água', hex: '#9CCFC2' },
  { nome: 'Azul-céu', hex: '#A9C6E4' },
  { nome: 'Champanhe', hex: '#E6D3B3' },
]
const cor = (nome: string) => paleta.find((c) => c.nome === nome)!

export const modelos: { id: Modelo; nome: string }[] = [
  { id: 'vestido', nome: 'Vestido' }, { id: 'blusa', nome: 'Blusa' }, { id: 'camisa', nome: 'Camisa' },
  { id: 'regata', nome: 'Regata' }, { id: 'top', nome: 'Top cropped' }, { id: 'body', nome: 'Body' },
  { id: 'calca', nome: 'Calça' }, { id: 'saia', nome: 'Saia' }, { id: 'short', nome: 'Short' },
  { id: 'jaqueta', nome: 'Jaqueta ou blazer' }, { id: 'cardigan', nome: 'Cardigan ou tricô' },
  { id: 'macacao', nome: 'Macacão' }, { id: 'bolsa', nome: 'Bolsa' }, { id: 'cinto', nome: 'Cinto' }, { id: 'lenco', nome: 'Lenço' },
]

export const canais: Record<Canal, string> = {
  loja: 'Loja física', instagram: 'Instagram', whatsapp: 'WhatsApp', shopee: 'Shopee', tiktok: 'TikTok Shop',
}
export const pagamentos: Record<Pagamento, string> = { pix: 'Pix', cartao: 'Cartão', dinheiro: 'Dinheiro' }

export const tiposMov: Record<TipoMov, { nome: string; verbo: string; botao: string; ajuda: string }> = {
  venda: { nome: 'Venda', verbo: 'vendeu', botao: 'Registrar venda', ajuda: 'Tira do estoque as peças vendidas.' },
  entrada: { nome: 'Entrada', verbo: 'recebeu', botao: 'Registrar entrada', ajuda: 'Soma ao estoque as peças que chegaram.' },
  ajuste: { nome: 'Ajuste', verbo: 'ajustou', botao: 'Salvar contagem', ajuda: 'Corrija para o que você contou na arara.' },
  devolucao: { nome: 'Devolução', verbo: 'recebeu de volta', botao: 'Registrar devolução', ajuda: 'Volta ao estoque uma peça trocada ou devolvida.' },
}

const fornecedoresBase: Omit<Fornecedor, 'criadoEm' | 'atualizadoEm'>[] = [
  { id: 'f-serra', nome: 'Malharia Serra Azul', cidade: 'Jacutinga, MG', whatsapp: '5535900000101' },
  { id: 'f-bomretiro', nome: 'Confecções Rua Aimorés', cidade: 'São Paulo, SP', whatsapp: '5511900000102' },
  { id: 'f-toritama', nome: 'Toritama Jeans', cidade: 'Toritama, PE', whatsapp: '5581900000103' },
  { id: 'f-linho', nome: 'Linho & Cia Ateliê', cidade: 'Divinópolis, MG', whatsapp: '5537900000104' },
  { id: 'f-franca', nome: 'Couros Franca', cidade: 'Franca, SP', whatsapp: '5516900000105' },
]

type Spec = {
  id: string; nome: string; categoria: string; modelo: Modelo; preco: number; custo: number; forn: string
  grade: keyof typeof grades; cores: string[]; minimo?: number; status?: 'ativo' | 'rascunho'
  canais?: Canal[]; anot?: string; forcar?: Record<string, number>; peso?: number; idadeDias?: number
}

const todosCanais: Canal[] = ['loja', 'instagram', 'whatsapp']
const specs: Spec[] = [
  { id: 'p01', nome: 'Vestido Midi Linho Alça Fina', categoria: 'Vestidos', modelo: 'vestido', preco: 249.9, custo: 98, forn: 'f-linho', grade: 'roupa', cores: ['Terracota', 'Off-white'], minimo: 2, peso: 16, canais: ['loja', 'instagram', 'whatsapp', 'shopee'], anot: 'Campeão de vendas do verão. Linho lavado, forro só no busto. Pedir mais Terracota em M e G antes do Natal.', forcar: { 'M|Terracota': 1, 'G|Terracota': 0 } },
  { id: 'p02', nome: 'Vestido Chemise Viscose Listrado', categoria: 'Vestidos', modelo: 'vestido', preco: 219.9, custo: 86, forn: 'f-bomretiro', grade: 'roupa', cores: ['Azul-marinho'], peso: 4 },
  { id: 'p03', nome: 'Vestido Longo Floral Babado', categoria: 'Vestidos', modelo: 'vestido', preco: 289.9, custo: 112, forn: 'f-bomretiro', grade: 'roupa', cores: ['Rosa-chá'], peso: 5, forcar: { 'P|Rosa-chá': 1 } },
  { id: 'p04', nome: 'Vestido Tubinho Canelado', categoria: 'Vestidos', modelo: 'vestido', preco: 159.9, custo: 58, forn: 'f-serra', grade: 'roupa', cores: ['Preto', 'Vinho'], peso: 4 },
  { id: 'p05', nome: 'Blusa Ombro a Ombro Lese', categoria: 'Blusas', modelo: 'blusa', preco: 129.9, custo: 45, forn: 'f-bomretiro', grade: 'roupa', cores: ['Branco'], peso: 6 },
  { id: 'p06', nome: 'Blusa Tricô Gola Alta', categoria: 'Blusas', modelo: 'cardigan', preco: 179.9, custo: 68, forn: 'f-serra', grade: 'roupa', cores: ['Caramelo', 'Off-white', 'Preto'], peso: 3 },
  { id: 'p07', nome: 'Regata Canelada Básica', categoria: 'Blusas', modelo: 'regata', preco: 59.9, custo: 19, forn: 'f-serra', grade: 'roupa', cores: ['Branco', 'Preto', 'Verde-oliva'], minimo: 2, peso: 14, canais: ['loja', 'instagram', 'whatsapp', 'shopee', 'tiktok'], forcar: { 'M|Preto': 2 } },
  { id: 'p08', nome: 'Body Decote V Manga Longa', categoria: 'Blusas', modelo: 'body', preco: 99.9, custo: 34, forn: 'f-bomretiro', grade: 'roupa', cores: ['Preto', 'Vinho'], peso: 4 },
  { id: 'p09', nome: 'Camisa Linho Manga Longa', categoria: 'Camisas', modelo: 'camisa', preco: 229.9, custo: 89, forn: 'f-linho', grade: 'roupa', cores: ['Off-white', 'Verde-oliva'], peso: 4 },
  { id: 'p10', nome: 'Camisa Oversized Tricoline', categoria: 'Camisas', modelo: 'camisa', preco: 169.9, custo: 61, forn: 'f-bomretiro', grade: 'roupa', cores: ['Branco', 'Azul-céu'], peso: 4 },
  { id: 'p11', nome: 'Calça Pantalona Alfaiataria', categoria: 'Calças', modelo: 'calca', preco: 239.9, custo: 92, forn: 'f-bomretiro', grade: 'numeracao', cores: ['Preto', 'Bege'], peso: 6 },
  { id: 'p12', nome: 'Calça Jeans Wide Leg', categoria: 'Calças', modelo: 'calca', preco: 259.9, custo: 97, forn: 'f-toritama', grade: 'numeracao', cores: ['Jeans claro'], minimo: 2, peso: 12, canais: ['loja', 'instagram', 'whatsapp', 'shopee'], anot: 'Modelagem grande: sugerir um número abaixo. Lavagem clara esgota rápido no 38 e no 40.', forcar: { '38|Jeans claro': 0, '40|Jeans claro': 1 } },
  { id: 'p13', nome: 'Calça Jeans Reta Cintura Alta', categoria: 'Calças', modelo: 'calca', preco: 229.9, custo: 84, forn: 'f-toritama', grade: 'numeracao', cores: ['Jeans escuro'], peso: 5 },
  { id: 'p14', nome: 'Calça Jogger Moletinho', categoria: 'Calças', modelo: 'calca', preco: 149.9, custo: 52, forn: 'f-serra', grade: 'roupa', cores: ['Cinza mescla'], peso: 3 },
  { id: 'p15', nome: 'Saia Midi Plissada', categoria: 'Saias', modelo: 'saia', preco: 189.9, custo: 70, forn: 'f-bomretiro', grade: 'roupa', cores: ['Verde-oliva', 'Lilás'], peso: 4 },
  { id: 'p16', nome: 'Saia Jeans Mini Destroyed', categoria: 'Saias', modelo: 'saia', preco: 139.9, custo: 49, forn: 'f-toritama', grade: 'numeracao', cores: ['Jeans claro'], peso: 5, anot: 'Esgotou na live do Instagram. Toritama prometeu nova remessa para janeiro.', forcar: { '36|Jeans claro': 0, '38|Jeans claro': 0, '40|Jeans claro': 0, '42|Jeans claro': 0, '44|Jeans claro': 0, '46|Jeans claro': 0 } },
  { id: 'p17', nome: 'Short Alfaiataria com Cinto', categoria: 'Shorts', modelo: 'short', preco: 149.9, custo: 55, forn: 'f-bomretiro', grade: 'numeracao', cores: ['Bege', 'Preto'], peso: 4 },
  { id: 'p18', nome: 'Short Jeans Barra Desfiada', categoria: 'Shorts', modelo: 'short', preco: 119.9, custo: 41, forn: 'f-toritama', grade: 'numeracao', cores: ['Jeans claro'], peso: 5 },
  { id: 'p19', nome: 'Jaqueta Jeans Oversized', categoria: 'Casacos', modelo: 'jaqueta', preco: 299.9, custo: 118, forn: 'f-toritama', grade: 'roupa', cores: ['Jeans claro'], peso: 3, forcar: { 'M|Jeans claro': 1 } },
  { id: 'p20', nome: 'Blazer Alfaiataria Acinturado', categoria: 'Casacos', modelo: 'jaqueta', preco: 349.9, custo: 139, forn: 'f-bomretiro', grade: 'roupa', cores: ['Preto', 'Bege'], peso: 3 },
  { id: 'p21', nome: 'Cardigan Tricô com Botões', categoria: 'Casacos', modelo: 'cardigan', preco: 199.9, custo: 74, forn: 'f-serra', grade: 'roupa', cores: ['Amarelo-manteiga', 'Off-white'], peso: 3 },
  { id: 'p22', nome: 'Macacão Pantalona Linho', categoria: 'Macacões', modelo: 'macacao', preco: 299.9, custo: 115, forn: 'f-linho', grade: 'roupa', cores: ['Terracota'], peso: 3 },
  { id: 'p23', nome: 'Macaquinho Viscose Estampado', categoria: 'Macacões', modelo: 'macacao', preco: 179.9, custo: 66, forn: 'f-bomretiro', grade: 'roupa', cores: ['Rosa-chá'], peso: 3 },
  { id: 'p24', nome: 'Bolsa Baguete de Couro', categoria: 'Acessórios', modelo: 'bolsa', preco: 269.9, custo: 105, forn: 'f-franca', grade: 'unico', cores: ['Caramelo', 'Preto'], minimo: 1, peso: 4, forcar: { 'Único|Caramelo': 1 } },
  { id: 'p25', nome: 'Bolsa Tote de Palha', categoria: 'Acessórios', modelo: 'bolsa', preco: 189.9, custo: 71, forn: 'f-franca', grade: 'unico', cores: ['Bege'], minimo: 1, peso: 3 },
  { id: 'p26', nome: 'Cinto de Couro Fivela Dourada', categoria: 'Acessórios', modelo: 'cinto', preco: 89.9, custo: 29, forn: 'f-franca', grade: 'unico', cores: ['Caramelo', 'Preto'], minimo: 1, peso: 3 },
  { id: 'p27', nome: 'Lenço de Seda Estampado', categoria: 'Acessórios', modelo: 'lenco', preco: 69.9, custo: 22, forn: 'f-bomretiro', grade: 'unico', cores: ['Vinho'], minimo: 1, peso: 3, forcar: { 'Único|Vinho': 0 } },
  { id: 'p28', nome: 'Top Cropped Amarração', categoria: 'Blusas', modelo: 'top', preco: 89.9, custo: 31, forn: 'f-bomretiro', grade: 'roupa', cores: ['Verde-água', 'Preto'], peso: 4 },
  { id: 'p29', nome: 'Vestido Slip Dress Cetim', categoria: 'Vestidos', modelo: 'vestido', preco: 199.9, custo: 76, forn: 'f-bomretiro', grade: 'roupa', cores: ['Verde-oliva', 'Champanhe'], peso: 4 },
  { id: 'p30', nome: 'Blusa Manga Bufante Laise', categoria: 'Blusas', modelo: 'blusa', preco: 139.9, custo: 50, forn: 'f-bomretiro', grade: 'roupa', cores: ['Off-white'], status: 'rascunho', idadeDias: 2, peso: 0, anot: 'Coleção de verão. Falta tirar as fotos antes de ativar.' },
  { id: 'p31', nome: 'Calça Cargo Sarja', categoria: 'Calças', modelo: 'calca', preco: 219.9, custo: 83, forn: 'f-toritama', grade: 'numeracao', cores: ['Verde-oliva'], status: 'rascunho', idadeDias: 2, peso: 0 },
  { id: 'p32', nome: 'Conjunto Moletom Cropped', categoria: 'Blusas', modelo: 'top', preco: 229.9, custo: 86, forn: 'f-serra', grade: 'roupa', cores: ['Lilás'], peso: 3 },
]

const naLixeira: (Spec & { apagadoHaDias: number })[] = [
  { id: 'p90', nome: 'Vestido Ciganinha Bordado', categoria: 'Vestidos', modelo: 'vestido', preco: 199.9, custo: 72, forn: 'f-bomretiro', grade: 'roupa', cores: ['Branco'], apagadoHaDias: 3 },
  { id: 'p91', nome: 'Saia Envelope Couro Eco', categoria: 'Saias', modelo: 'saia', preco: 169.9, custo: 63, forn: 'f-franca', grade: 'numeracao', cores: ['Caramelo'], apagadoHaDias: 9 },
]

// ---------- gerador dos dados de exemplo ----------

/** Números "aleatórios" sempre iguais: os mesmos dados toda vez que o exemplo é criado. */
function sorteio(semente: number) {
  let a = semente
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const HORA = 3_600_000
const DIA = 24 * HORA

export function dadosDeExemplo(agora: number): { colecoes: { [K in keyof Colecoes]: Colecoes[K][] }; historico: RegistroHistorico[] } {
  const r = sorteio(20261217)
  const entre = (a: number, b: number) => a + Math.floor(r() * (b - a + 1))
  const um = <T,>(l: T[]) => l[Math.floor(r() * l.length)]

  const fornecedores: Fornecedor[] = fornecedoresBase.map((f) => ({ ...f, criadoEm: agora - 200 * DIA, atualizadoEm: agora - 200 * DIA }))

  const montar = (s: Spec): Produto => {
    const tamanhos = grades[s.grade]
    const minimo = s.minimo ?? 1
    const estoque: Record<string, number> = {}
    for (const c of s.cores) {
      tamanhos.forEach((t, i) => {
        const ponta = tamanhos.length >= 4 && (i === 0 || i === tamanhos.length - 1)
        estoque[`${t}|${c}`] = s.grade === 'unico' ? entre(minimo + 2, 9) : ponta ? entre(minimo + 1, minimo + 3) : entre(minimo + 2, minimo + 7)
      })
    }
    Object.assign(estoque, s.forcar)
    const criado = agora - (s.idadeDias ?? entre(40, 160)) * DIA
    const sku = `${s.categoria.slice(0, 3).normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase()}-${s.id.slice(1).padStart(3, '0')}`
    return {
      id: s.id, criadoEm: criado, atualizadoEm: criado, nome: s.nome, sku, categoria: s.categoria, modelo: s.modelo,
      preco: s.preco, custo: s.custo, fornecedorId: s.forn, tamanhos: [...tamanhos], cores: s.cores.map(cor), estoque,
      minimo, status: s.status ?? 'ativo', canais: s.canais ?? todosCanais, anotacoes: s.anot ?? '',
    }
  }

  const produtos = specs.map(montar)
  const lixeira = naLixeira.map((s) => ({ ...montar(s), apagadoEm: agora - s.apagadoHaDias * DIA }))
  const porId = new Map(produtos.map((p) => [p.id, p]))
  const rotulo = (p: Produto, k: string) => (p.cores.length > 1 ? k.replace('|', ' · ') : k.split('|')[0])

  // estado do estoque andando para trás no tempo, a partir do estoque de hoje
  const atras = new Map(produtos.map((p) => [p.id, { ...p.estoque }]))
  const movs: Movimentacao[] = []
  const historico: RegistroHistorico[] = []
  const pessoas = equipe.map((e) => e.nome)
  const vendaveis = specs.filter((s) => (s.peso ?? 0) > 0)
  const sorteiaPeca = () => {
    const soma = vendaveis.reduce((s, x) => s + (x.peso ?? 0), 0)
    let x = r() * soma
    for (const s of vendaveis) { x -= s.peso ?? 0; if (x <= 0) return porId.get(s.id)! }
    return porId.get(vendaveis[0].id)!
  }
  const canalSorteado = (): Canal => { const x = r(); return x < 0.46 ? 'loja' : x < 0.71 ? 'instagram' : x < 0.9 ? 'whatsapp' : x < 0.97 ? 'shopee' : 'tiktok' }
  const pagamentoSorteado = (): Pagamento => { const x = r(); return x < 0.55 ? 'pix' : x < 0.9 ? 'cartao' : 'dinheiro' }

  const registrarMov = (m: Omit<Movimentacao, 'id' | 'atualizadoEm'>) => {
    const p = porId.get(m.produtoId)!
    const estado = atras.get(p.id)!
    const mudancas = m.itens.map((i) => {
      const depois = estado[i.chave] ?? 0
      const delta = m.tipo === 'venda' ? -i.qtd : i.qtd
      const antes = depois - delta
      estado[i.chave] = antes
      return { campo: `estoque ${rotulo(p, i.chave)}`, de: antes, para: depois }
    })
    const id = `m${String(movs.length + 1).padStart(3, '0')}`
    movs.push({ ...m, id, atualizadoEm: m.criadoEm })
    const pecas = m.itens.reduce((s, i) => s + Math.abs(i.qtd), 0)
    const resumo = m.tipo === 'venda' ? `Venda de ${pecas} ${pecas === 1 ? 'peça' : 'peças'}`
      : m.tipo === 'entrada' ? `Entrada de ${pecas} ${pecas === 1 ? 'peça' : 'peças'}`
      : m.tipo === 'devolucao' ? `Devolução de ${pecas} ${pecas === 1 ? 'peça' : 'peças'}` : 'Ajuste de contagem'
    historico.push({
      id: `h-${id}`, quando: m.criadoEm, colecao: 'produtos', itemId: p.id, tipo: m.tipo, resumo: `${resumo} · ${p.nome}`,
      mudancas, pessoa: m.pessoa, canal: m.canal, valor: m.valor,
      qtd: m.itens.reduce((s, i) => s + (m.tipo === 'venda' ? -i.qtd : i.qtd), 0),
    })
    if (p.atualizadoEm < m.criadoEm) p.atualizadoEm = m.criadoEm
  }

  const inicioHoje = new Date(agora); inicioHoje.setHours(0, 0, 0, 0)
  const hoje0 = inicioHoje.getTime()

  // vendas de hoje: sempre antes de "agora"
  for (const minutosAtras of [12, 74, 158, 215]) {
    const p = sorteiaPeca()
    const k = um(Object.keys(atras.get(p.id)!))
    const q = r() < 0.8 ? 1 : 2
    registrarMov({ tipo: 'venda', produtoId: p.id, produtoNome: p.nome, itens: [{ chave: k, qtd: q }], canal: canalSorteado(), pagamento: pagamentoSorteado(), valor: q * p.preco, pessoa: um(pessoas), obs: '', criadoEm: agora - minutosAtras * 60_000 })
  }

  // dias anteriores: vendas, entradas, ajustes e devoluções
  const diasEntrada: Record<number, string> = { 2: 'f-bomretiro', 6: 'f-toritama', 13: 'f-serra', 20: 'f-linho', 27: 'f-franca' }
  for (let d = 1; d <= 34; d++) {
    const dia0 = hoje0 - d * DIA
    const domingo = new Date(dia0).getDay() === 0
    const nVendas = domingo ? 0 : entre(2, 7)
    const horarios = Array.from({ length: nVendas }, () => dia0 + 9.5 * HORA + r() * 10 * HORA).sort((a, b) => b - a)
    for (const t of horarios) {
      const p = sorteiaPeca()
      const k = um(Object.keys(atras.get(p.id)!))
      const q = r() < 0.82 ? 1 : 2
      registrarMov({ tipo: 'venda', produtoId: p.id, produtoNome: p.nome, itens: [{ chave: k, qtd: q }], canal: canalSorteado(), pagamento: pagamentoSorteado(), valor: q * p.preco, pessoa: um(pessoas), obs: '', criadoEm: t })
    }
    if (diasEntrada[d]) {
      const forn = diasEntrada[d]
      for (const p of produtos.filter((x) => x.fornecedorId === forn && x.status === 'ativo').slice(0, 3)) {
        const estado = atras.get(p.id)!
        const itens = Object.entries(estado).filter(([, n]) => n >= 3).slice(0, 4).map(([k, n]) => ({ chave: k, qtd: Math.max(1, Math.floor(n * 0.6)) }))
        if (!itens.length) continue
        const pecas = itens.reduce((s, i) => s + i.qtd, 0)
        registrarMov({ tipo: 'entrada', produtoId: p.id, produtoNome: p.nome, itens, valor: pecas * p.custo, pessoa: pessoas[0], obs: `Nota da ${fornecedores.find((f) => f.id === forn)!.nome}`, criadoEm: dia0 + 10 * HORA + r() * HORA })
      }
    }
    if (d === 4) registrarMov({ tipo: 'ajuste', produtoId: 'p05', produtoNome: porId.get('p05')!.nome, itens: [{ chave: 'G|Branco', qtd: -1 }], valor: 0, pessoa: pessoas[2], obs: 'Peça com mancha de maquiagem, separada para conserto.', criadoEm: dia0 + 18 * HORA })
    if (d === 11) registrarMov({ tipo: 'ajuste', produtoId: 'p14', produtoNome: porId.get('p14')!.nome, itens: [{ chave: 'GG|Cinza mescla', qtd: 1 }], valor: 0, pessoa: pessoas[0], obs: 'Achada no depósito na contagem do mês.', criadoEm: dia0 + 19 * HORA })
    if (d === 3) registrarMov({ tipo: 'devolucao', produtoId: 'p11', produtoNome: porId.get('p11')!.nome, itens: [{ chave: '40|Preto', qtd: 1 }], canal: 'whatsapp', valor: porId.get('p11')!.preco, pessoa: pessoas[1], obs: 'Cliente trocou pelo 42.', criadoEm: dia0 + 15 * HORA })
  }

  // edições e lixeira, para o histórico já mostrar como fica
  const ed = (quando: number, itemId: string, tipo: RegistroHistorico['tipo'], resumo: string, mudancas: RegistroHistorico['mudancas'] = [], pessoa = pessoas[0]) =>
    historico.push({ id: `h-ed-${historico.length}`, quando, colecao: 'produtos', itemId, tipo, resumo, mudancas, pessoa })
  ed(hoje0 - 5 * DIA + 11 * HORA, 'p01', 'editou', 'Editou Vestido Midi Linho Alça Fina', [{ campo: 'preco', de: 'R$ 239,90', para: 'R$ 249,90' }])
  ed(hoje0 - 8 * DIA + 17 * HORA, 'p07', 'editou', 'Editou Regata Canelada Básica', [{ campo: 'minimo', de: 1, para: 2 }])
  ed(hoje0 - 2 * DIA + 9.8 * HORA, 'p30', 'criou', 'Criou Blusa Manga Bufante Laise')
  ed(hoje0 - 2 * DIA + 9.9 * HORA, 'p31', 'criou', 'Criou Calça Cargo Sarja')
  ed(hoje0 - 3 * DIA + 18.5 * HORA, 'p90', 'lixeira', 'Mandou Vestido Ciganinha Bordado para a lixeira', [], pessoas[1])
  ed(hoje0 - 9 * DIA + 12 * HORA, 'p91', 'lixeira', 'Mandou Saia Envelope Couro Eco para a lixeira')

  historico.sort((a, b) => b.quando - a.quando)
  movs.sort((a, b) => b.criadoEm - a.criadoEm)

  const loja: Loja = { ...lojaPadrao, criadoEm: agora - 200 * DIA, atualizadoEm: agora - 200 * DIA, lidasAte: agora - 3 * HORA }

  return {
    colecoes: { produtos: [...produtos, ...lixeira], movimentacoes: movs, fornecedores, loja: [loja] },
    historico,
  }
}
