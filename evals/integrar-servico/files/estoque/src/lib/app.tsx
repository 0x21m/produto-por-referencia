/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import type React from 'react'
import { toast } from 'sonner'
import * as dados from './dados'
import { aplicar, pecasMovidas, valorDe } from './estoque'
import { brl, plural } from './formato'
import type { Canal, Fornecedor, ItemMov, Loja, Movimentacao, Pagamento, Produto, RegistroHistorico, TipoMov } from './tipos'
import { lojaPadrao, pessoaAtual, tiposMov } from '@/conteudo'

type Estado = {
  carregando: boolean
  erro: string | null
  produtos: Produto[]
  lixeira: Produto[]
  movimentacoes: Movimentacao[]
  fornecedores: Fornecedor[]
  loja: Loja
  historico: RegistroHistorico[]
  salvamento: dados.EstadoSalvamento
}

type Gaveta =
  | { tipo: 'movimentar'; produtoId?: string; mov: TipoMov }
  | { tipo: 'produto'; produto?: Produto }
  | null

type Confirmacao = { titulo: string; texto: string; acao: string; destrutivo?: boolean; resolver: (ok: boolean) => void } | null

const lojaInicial: Loja = { ...lojaPadrao, criadoEm: 0, atualizadoEm: 0 }

function useAraraInterno() {
  const [estado, setEstado] = useState<Estado>({
    carregando: true, erro: null, produtos: [], lixeira: [], movimentacoes: [], fornecedores: [],
    loja: lojaInicial, historico: [], salvamento: dados.estadoSalvamento(),
  })
  const [gaveta, setGaveta] = useState<Gaveta>(null)
  const [buscaAberta, setBuscaAberta] = useState(false)
  const [confirmacao, setConfirmacao] = useState<Confirmacao>(null)

  const recarregar = useCallback(async () => {
    try {
      const [produtos, lixeira, movimentacoes, fornecedores, lojas, historico] = await Promise.all([
        dados.listar('produtos'), dados.listarLixeira('produtos'), dados.listar('movimentacoes'),
        dados.listar('fornecedores'), dados.listar('loja'), dados.historico(),
      ])
      setEstado({
        carregando: false, erro: null, produtos, lixeira, movimentacoes, fornecedores,
        loja: lojas[0] ?? lojaInicial, historico, salvamento: dados.estadoSalvamento(),
      })
    } catch (e) {
      setEstado((s) => ({ ...s, carregando: false, erro: e instanceof Error ? e.message : String(e) }))
    }
  }, [])

  useEffect(() => {
    void recarregar()
    return dados.assinar(() => void recarregar())
  }, [recarregar])

  // tema claro/escuro
  useEffect(() => {
    document.documentElement.classList.toggle('dark', estado.loja.tema === 'escuro')
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', estado.loja.tema === 'escuro' ? '#0d0e13' : '#14161f')
  }, [estado.loja.tema])

  const confirmar = useCallback((c: Omit<NonNullable<Confirmacao>, 'resolver'>) =>
    new Promise<boolean>((resolver) => setConfirmacao({ ...c, resolver })), [])

  const desfeito = (texto: string) => toast(texto, { duration: 3000 })

  // ---------- ações ----------

  const movimentar = useCallback(async (
    produto: Produto, tipo: TipoMov, itens: ItemMov[],
    extra: { canal?: Canal; pagamento?: Pagamento; obs?: string } = {},
  ) => {
    const validos = itens.filter((i) => i.qtd !== 0)
    if (!validos.length) throw new Error('Escolha pelo menos uma peça.')
    const novo = aplicar(produto, tipo, validos)
    const pecas = pecasMovidas(validos)
    const valor = valorDe(produto, tipo, validos)
    const resumoTipo = tipo === 'ajuste' ? 'Ajuste de contagem' : `${tiposMov[tipo].nome} de ${plural(pecas, 'peça', 'peças')}`
    await dados.salvar('produtos', novo, {
      tipo, resumo: `${resumoTipo} · ${produto.nome}`, pessoa: pessoaAtual, canal: extra.canal, valor,
      qtd: validos.reduce((s, i) => s + (tipo === 'venda' ? -i.qtd : i.qtd), 0),
    })
    const mov = await dados.salvar('movimentacoes', {
      id: dados.novoId('m'), criadoEm: Date.now(), atualizadoEm: Date.now(), tipo, produtoId: produto.id, produtoNome: produto.nome,
      itens: validos, canal: extra.canal, pagamento: extra.pagamento, valor, pessoa: pessoaAtual, obs: extra.obs ?? '',
    }, { silencioso: true })
    const titulo = tipo === 'venda' ? `Venda registrada: ${plural(pecas, 'peça', 'peças')} · ${brl(valor)}`
      : tipo === 'entrada' ? `Entrada registrada: ${plural(pecas, 'peça', 'peças')}`
        : tipo === 'devolucao' ? `Devolução registrada: ${plural(pecas, 'peça', 'peças')}` : 'Contagem salva'
    toast.success(titulo, {
      description: produto.nome,
      duration: 6000,
      action: {
        label: 'Desfazer',
        onClick: async () => {
          // desfaz com a ação inversa sobre o estoque de agora, para não apagar o que mudou nesse meio-tempo
          const atual = (await dados.obter('produtos', produto.id)) ?? novo
          const inverso: TipoMov = tipo === 'venda' ? 'entrada' : tipo === 'ajuste' ? 'ajuste' : 'venda'
          try {
            const voltou = aplicar(atual, inverso, tipo === 'ajuste' ? validos.map((i) => ({ ...i, qtd: -i.qtd })) : validos)
            await dados.salvar('produtos', voltou, { tipo: 'desfez', resumo: `Desfez: ${resumoTipo.toLowerCase()} · ${produto.nome}`, pessoa: pessoaAtual })
            await dados.apagarDeVez('movimentacoes', mov.id, { silencioso: true })
            desfeito('Pronto, voltou como estava.')
          } catch (e) {
            toast.error('Não deu para desfazer', { description: e instanceof Error ? e.message : String(e) })
          }
        },
      },
    })
  }, [])

  const salvarProduto = useCallback(async (p: Produto, anterior?: Produto) => {
    const salvo = await dados.salvar('produtos', p, { pessoa: pessoaAtual })
    toast.success(anterior ? 'Alterações salvas' : 'Produto criado', {
      description: p.nome,
      duration: 6000,
      action: {
        label: 'Desfazer',
        onClick: async () => {
          if (anterior) await dados.salvar('produtos', anterior, { tipo: 'desfez', resumo: `Desfez a edição de ${anterior.nome}`, pessoa: pessoaAtual })
          else await dados.apagarDeVez('produtos', p.id, { tipo: 'desfez', resumo: `Desfez a criação de ${p.nome}`, pessoa: pessoaAtual })
          desfeito('Pronto, voltou como estava.')
        },
      },
    })
    return salvo
  }, [])

  const paraLixeira = useCallback(async (lista: Produto[]) => {
    for (const p of lista) await dados.apagar('produtos', p.id, { pessoa: pessoaAtual })
    toast.success(lista.length === 1 ? `${lista[0].nome} foi para a lixeira` : `${lista.length} peças foram para a lixeira`, {
      duration: 6000,
      action: {
        label: 'Desfazer',
        onClick: async () => {
          for (const p of lista) await dados.restaurar('produtos', p.id, { tipo: 'desfez', resumo: `Desfez: ${p.nome} voltou da lixeira`, pessoa: pessoaAtual })
          desfeito('Pronto, as peças voltaram.')
        },
      },
    })
  }, [])

  const restaurar = useCallback(async (p: Produto) => {
    await dados.restaurar('produtos', p.id, { pessoa: pessoaAtual })
    toast.success(`${p.nome} voltou para Produtos`, {
      duration: 6000,
      action: { label: 'Desfazer', onClick: async () => { await dados.apagar('produtos', p.id, { tipo: 'desfez', resumo: `Desfez: ${p.nome} voltou para a lixeira`, pessoa: pessoaAtual }); desfeito('Pronto, voltou para a lixeira.') } },
    })
  }, [])

  const apagarDeVez = useCallback(async (lista: Produto[]) => {
    for (const p of lista) await dados.apagarDeVez('produtos', p.id, { pessoa: pessoaAtual })
    toast.success(lista.length === 1 ? `${lista[0].nome} foi apagada de vez` : `${lista.length} peças foram apagadas de vez`)
  }, [])

  const mudarCategoria = useCallback(async (lista: Produto[], categoria: string) => {
    const antes = lista.map((p) => ({ ...p }))
    for (const p of lista) await dados.salvar('produtos', { ...p, categoria }, { pessoa: pessoaAtual, resumo: `Mudou ${p.nome} para ${categoria}` })
    toast.success(`${plural(lista.length, 'peça movida', 'peças movidas')} para ${categoria}`, {
      duration: 6000,
      action: { label: 'Desfazer', onClick: async () => { for (const p of antes) await dados.salvar('produtos', p, { tipo: 'desfez', resumo: `Desfez a mudança de categoria de ${p.nome}`, pessoa: pessoaAtual }); desfeito('Pronto, voltou como estava.') } },
    })
  }, [])

  const salvarLoja = useCallback(async (patch: Partial<Loja>, op: { silencioso?: boolean; aviso?: string } = {}) => {
    const atual = (await dados.listar('loja'))[0] ?? lojaInicial
    await dados.salvar('loja', { ...atual, ...patch }, { silencioso: op.silencioso, resumo: 'Editou os dados da loja', pessoa: pessoaAtual })
    if (op.aviso) toast.success(op.aviso)
  }, [])

  return {
    ...estado, recarregar, gaveta, setGaveta, buscaAberta, setBuscaAberta, confirmacao, setConfirmacao, confirmar,
    movimentar, salvarProduto, paraLixeira, restaurar, apagarDeVez, mudarCategoria, salvarLoja,
    abrirMovimentar: (mov: TipoMov = 'venda', produtoId?: string) => setGaveta({ tipo: 'movimentar', mov, produtoId }),
    abrirFormProduto: (produto?: Produto) => setGaveta({ tipo: 'produto', produto }),
  }
}

type Arara = ReturnType<typeof useAraraInterno>
const Contexto = createContext<Arara | null>(null)

export function AraraProvider({ children }: { children: React.ReactNode }) {
  const valor = useAraraInterno()
  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>
}

export function useArara() {
  const c = useContext(Contexto)
  if (!c) throw new Error('useArara fora do AraraProvider')
  return c
}

/** Mapa id → produto (inclusive os da lixeira), para o histórico achar nomes e cores. */
export function useProdutosPorId() {
  const { produtos, lixeira } = useArara()
  return useMemo(() => new Map([...produtos, ...lixeira].map((p) => [p.id, p])), [produtos, lixeira])
}

/** Relógio que atualiza a cada minuto, para "há 5 min" andar sozinho. */
export function useAgora(intervalo = 60_000) {
  const [agora, setAgora] = useState(() => Date.now())
  const ref = useRef<number | undefined>(undefined)
  useEffect(() => {
    ref.current = window.setInterval(() => setAgora(Date.now()), intervalo)
    return () => window.clearInterval(ref.current)
  }, [intervalo])
  return agora
}
