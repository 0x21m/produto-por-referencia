/** Ajustes: loja, preferências, equipe, fornecedores, integrações, backup e recomeçar (ficha F9). */
import { useEffect, useRef, useState } from 'react'
import type React from 'react'
import { ChevronRight, ClipboardCopy, Download, ExternalLink, FileUp, Info, Trash2, TriangleAlert } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'
import { QuantityStepper } from '@/components/ui/quantity-stepper'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Tela } from '@/components/Tela'
import { Avatar, Cartao, Selo } from '@/components/pecinhas'
import { useAgora, useArara } from '@/lib/app'
import * as dados from '@/lib/dados'
import { chave, linkWhatsApp, total } from '@/lib/estoque'
import { relativo } from '@/lib/formato'
import { ir } from '@/lib/rota'
import { cn } from '@/lib/utils'
import type { Produto } from '@/lib/tipos'
import { logos } from '@/marca/logos'
import { Simbolo } from '@/marca/Logo'
import { app, equipe } from '@/conteudo'

function baixar(nome: string, conteudo: string, tipo: string) {
  const url = URL.createObjectURL(new Blob([conteudo], { type: tipo }))
  const a = Object.assign(document.createElement('a'), { href: url, download: nome })
  document.body.append(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

async function copiar(texto: string, aviso: string) {
  try { await navigator.clipboard.writeText(texto); toast.success(aviso) } catch { toast.error('Não deu para copiar', { description: 'O navegador bloqueou. Use "Baixar arquivo".' }) }
}

/** Planilha para Excel/Google Planilhas: uma linha por tamanho e cor; ";" e BOM para abrir certo em português. */
export function planilha(produtos: Produto[]) {
  const cab = ['Código', 'Peça', 'Categoria', 'Tamanho', 'Cor', 'Quantidade', 'Preço', 'Custo', 'Situação']
  const linhas = produtos.flatMap((p) => p.cores.flatMap((c) => p.tamanhos.map((t) => [
    p.sku, p.nome, p.categoria, t, c.nome, String(p.estoque[chave(t, c.nome)] ?? 0),
    p.preco.toFixed(2).replace('.', ','), p.custo.toFixed(2).replace('.', ','), p.status === 'ativo' ? 'Ativa' : 'Rascunho',
  ])))
  const esc = (v: string) => (/[;"\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v)
  return '﻿' + [cab, ...linhas].map((l) => l.map(esc).join(';')).join('\r\n')
}

export function Ajustes() {
  const { loja, salvarLoja, fornecedores, produtos, lixeira, confirmar } = useArara()
  const agora = useAgora()
  const [form, setForm] = useState({ nome: loja.nome, cidade: loja.cidade, dona: loja.dona, instagram: loja.instagram })
  useEffect(() => setForm({ nome: loja.nome, cidade: loja.cidade, dona: loja.dona, instagram: loja.instagram }), [loja.nome, loja.cidade, loja.dona, loja.instagram])
  const sujo = form.nome !== loja.nome || form.cidade !== loja.cidade || form.dona !== loja.dona || form.instagram !== loja.instagram
  const [colar, setColar] = useState(false)
  const [textoColado, setTextoColado] = useState('')
  const [erroImport, setErroImport] = useState('')
  const arquivo = useRef<HTMLInputElement>(null)
  const ultimo = Number(localStorage.getItem('arara:ultimo-backup') ?? 0)

  const marcarBackup = () => localStorage.setItem('arara:ultimo-backup', String(Date.now()))
  const exportarArquivo = async () => {
    baixar(`arara-backup-${new Date().toISOString().slice(0, 10)}.json`, await dados.exportar(), 'application/json')
    marcarBackup(); toast.success('Backup baixado', { description: 'Guarde o arquivo no Drive ou mande para você no WhatsApp.' })
  }
  const exportarCopia = async () => { await copiar(await dados.exportar(), 'Backup copiado. Cole numa conversa sua do WhatsApp ou num e-mail.'); marcarBackup() }

  const importarTexto = async (texto: string) => {
    setErroImport('')
    const ok = await confirmar({ titulo: 'Juntar este backup aos seus dados?', texto: 'Peças novas entram; peças iguais ficam com a versão mais recente. Nada é apagado.', acao: 'Juntar backup' })
    if (!ok) return
    try {
      const r = await dados.importar(texto)
      toast.success('Backup importado', { description: `${r.novos} novos, ${r.atualizados} atualizados, ${r.mantidos} já estavam iguais ou mais novos.` })
      setColar(false); setTextoColado('')
    } catch (e) {
      setErroImport(e instanceof Error ? e.message : String(e))
      toast.error('Não deu para importar', { description: e instanceof Error ? e.message : String(e) })
    }
  }

  const recomecar = async () => {
    const ok = await confirmar({
      titulo: 'Apagar todos os dados de exemplo?',
      texto: `As ${produtos.length} peças, o histórico e as vendas de exemplo serão apagados de vez, e não dá para desfazer. Os dados da loja continuam. Se quiser, faça um backup antes.`,
      acao: 'Apagar e começar do zero', destrutivo: true,
    })
    if (!ok) return
    await dados.recomecar()
    toast.success('Pronto: o Arara está vazio para você cadastrar suas peças.')
    ir({ tela: 'produtos' })
  }

  return (
    <Tela titulo="Ajustes">
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          <Grupo titulo="Loja" rotulo="Perfil">
            <div className="flex flex-col gap-3 p-4">
              <CampoTexto rotulo="Nome da loja" valor={form.nome} aoMudar={(v) => setForm({ ...form, nome: v })} />
              <div className="grid grid-cols-2 gap-3">
                <CampoTexto rotulo="Cidade" valor={form.cidade} aoMudar={(v) => setForm({ ...form, cidade: v })} />
                <CampoTexto rotulo="Instagram" valor={form.instagram} aoMudar={(v) => setForm({ ...form, instagram: v })} />
              </div>
              <CampoTexto rotulo="Responsável" valor={form.dona} aoMudar={(v) => setForm({ ...form, dona: v })} ajuda="Aparece na saudação do Início." />
              {sujo ? (
                <div className="flex justify-end gap-2">
                  <Button variant="ghost" onClick={() => setForm({ nome: loja.nome, cidade: loja.cidade, dona: loja.dona, instagram: loja.instagram })}>Descartar</Button>
                  <Button disabled={form.nome.trim().length < 2} onClick={() => void salvarLoja({ ...form, nome: form.nome.trim() }, { aviso: 'Dados da loja salvos' })}>Salvar dados da loja</Button>
                </div>
              ) : null}
            </div>
          </Grupo>

          <Grupo titulo="Preferências" rotulo="Como o app funciona">
            <Linha titulo="Tema escuro" detalhe="Mais confortável à noite e com pouca luz.">
              <Switch checked={loja.tema === 'escuro'} onCheckedChange={(v) => void salvarLoja({ tema: v ? 'escuro' : 'claro' }, { silencioso: true })} aria-label="Tema escuro" />
            </Linha>
            <Linha titulo="Mínimo padrão por tamanho" detalhe="Vale para as peças novas. Cada peça pode ter o seu.">
              <QuantityStepper value={loja.minimoPadrao} onValueChange={(v) => void salvarLoja({ minimoPadrao: v }, { silencioso: true })} min={0} max={20} size="sm" label="Mínimo padrão" />
            </Linha>
            <Linha titulo="Mostrar boas-vindas de novo" detalhe="O cartão de primeiros passos volta para o Início.">
              <Button variant="outline" size="sm" disabled={!loja.boasVindasFechada} onClick={() => { void salvarLoja({ boasVindasFechada: false }, { silencioso: true }); ir({ tela: 'inicio' }) }}>Mostrar</Button>
            </Linha>
          </Grupo>

          <Grupo titulo="Equipe" rotulo={`${equipe.length} pessoas`}>
            {equipe.map((e) => (
              <Linha key={e.nome} titulo={e.nome} detalhe={e.papel} icone={<Avatar nome={e.nome} className="ring-0" />} />
            ))}
            <p className="flex items-start gap-2 px-4 py-3 text-xs text-muted-foreground"><Info className="mt-0.5 size-3.5 shrink-0" /> Cada pessoa com o seu login chega quando o app for publicado com o banco na nuvem.</p>
          </Grupo>

          <Grupo titulo="Fornecedores" rotulo={`${fornecedores.length} cadastrados`}>
            {fornecedores.map((f) => (
              <Linha key={f.id} titulo={f.nome} detalhe={`${f.cidade} · ${produtos.filter((p) => p.fornecedorId === f.id).length} peças`}>
                <a href={linkWhatsApp(`Olá! Aqui é da ${loja.nome}.`, f.whatsapp)} target="_blank" rel="noopener noreferrer" aria-label={`Falar com ${f.nome} no WhatsApp`}
                  className="flex size-11 items-center justify-center rounded-full hover:bg-accent"><img src={logos.whatsapp} alt="" className="size-5" /></a>
              </Linha>
            ))}
          </Grupo>
        </div>

        <div className="flex flex-col gap-5">
          <Grupo titulo="Integrações" rotulo="Conectado" selo={<Selo tom="marca">Novo</Selo>}>
            <Linha titulo="WhatsApp" detalhe="Pedidos de reposição e peças para clientes com a mensagem pronta." icone={<LogoIcone src={logos.whatsapp} />}>
              <Selo tom="ok">Ativo</Selo>
            </Linha>
            <Linha titulo="Instagram" detalhe={`Abra o perfil ${loja.instagram} e marque as vendas que vêm de lá.`} icone={<LogoIcone src={logos.instagram} />}>
              <Button variant="outline" size="sm" asChild><a href={`https://instagram.com/${loja.instagram.replace('@', '')}`} target="_blank" rel="noopener noreferrer">Abrir <ExternalLink /></a></Button>
            </Linha>
            <Linha titulo="Google Planilhas e Excel" detalhe="Estoque completo, uma linha por tamanho e cor." icone={<LogoIcone src={logos.googlePlanilhas} />}>
              <div className="flex gap-1">
                <Button variant="outline" size="sm" onClick={() => { baixar(`estoque-${new Date().toISOString().slice(0, 10)}.csv`, planilha(produtos), 'text/csv;charset=utf-8'); toast.success('Planilha baixada', { description: 'Abra no Google Planilhas ou no Excel.' }) }}><Download /> Baixar</Button>
                <Button variant="ghost" size="icon-sm" aria-label="Copiar planilha" onClick={() => void copiar(planilha(produtos).replace('﻿', ''), 'Planilha copiada. Cole na célula A1 do Google Planilhas.')}><ClipboardCopy /></Button>
              </div>
            </Linha>
            <Linha titulo="Pix" detalhe="Marque a forma de pagamento em cada venda." icone={<LogoIcone src={logos.pix} />}>
              <Selo tom="ok">Ativo</Selo>
            </Linha>
          </Grupo>

          <Grupo titulo="Seus dados" rotulo="Backup" id="backup">
            <div className="flex flex-col gap-3 p-4">
              <p className="text-sm text-muted-foreground">
                Os dados ficam guardados neste aparelho. Faça um backup de vez em quando e guarde o arquivo fora do celular.
                <span className="mt-1 block text-xs">{ultimo ? `Último backup: ${relativo(ultimo, agora)}.` : 'Você ainda não fez nenhum backup.'}</span>
              </p>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" onClick={() => void exportarArquivo()}><Download /> Baixar arquivo</Button>
                <Button variant="outline" onClick={() => void exportarCopia()}><ClipboardCopy /> Copiar backup</Button>
                <Button variant="outline" onClick={() => arquivo.current?.click()}><FileUp /> Importar arquivo</Button>
                <Button variant="outline" onClick={() => setColar(true)}><ClipboardCopy /> Colar backup</Button>
              </div>
              <input ref={arquivo} type="file" accept=".json,application/json,text/plain" className="sr-only" tabIndex={-1} aria-hidden="true"
                onChange={async (e) => { const f = e.target.files?.[0]; e.target.value = ''; if (f) await importarTexto(await f.text()) }} />
              {erroImport ? <p role="alert" className="flex items-start gap-2 rounded-xl bg-esgotado-suave p-3 text-sm text-esgotado"><TriangleAlert className="mt-0.5 size-4 shrink-0" />{erroImport}</p> : null}
              <p className="text-xs text-muted-foreground">Importar junta o backup ao que já existe. Nunca apaga nada.</p>
            </div>
            <button onClick={() => ir({ tela: 'lixeira' })} className="flex min-h-14 w-full items-center gap-3 border-t px-4 text-left hover:bg-accent/50">
              <span className="flex size-9 items-center justify-center rounded-lg bg-muted"><Trash2 className="size-4" /></span>
              <span className="flex-1"><span className="block text-sm font-medium">Lixeira</span><span className="text-xs text-muted-foreground">Peças apagadas, para restaurar</span></span>
              <span className="numeros text-sm text-muted-foreground">{lixeira.length}</span>
              <ChevronRight className="size-4 text-muted-foreground" />
            </button>
          </Grupo>

          <Grupo titulo="Começar de verdade" rotulo="Cuidado">
            <div className="flex flex-col gap-3 p-4">
              <p className="text-sm text-muted-foreground">O app veio com uma loja de exemplo ({produtos.length} peças, {produtos.reduce((s, p) => s + total(p), 0)} no estoque). Quando quiser cadastrar as suas, apague tudo.</p>
              <Button variant="destructive" onClick={() => void recomecar()}><Trash2 /> Apagar dados de exemplo</Button>
            </div>
          </Grupo>

          <div className="flex items-center gap-3 px-1 text-xs text-muted-foreground">
            <Simbolo className="size-8" />
            <p><b className="text-foreground">{app.nome} 1.0</b> · {app.slogan}<br />Seus dados ficam neste aparelho até a publicação com banco na nuvem.</p>
          </div>
        </div>
      </div>

      <Dialog open={colar} onOpenChange={setColar}>
        <DialogContent className="rounded-2xl sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Colar backup</DialogTitle>
            <DialogDescription>Cole aqui o texto que você copiou em “Copiar backup”.</DialogDescription>
          </DialogHeader>
          <Textarea value={textoColado} onChange={(e) => setTextoColado(e.target.value)} rows={6} className="font-mono text-xs" placeholder='{"formato": "arara-backup", …}' aria-label="Texto do backup" />
          <DialogFooter>
            <Button variant="ghost" onClick={() => setColar(false)}>Cancelar</Button>
            <Button disabled={!textoColado.trim()} onClick={() => void importarTexto(textoColado)}>Juntar backup</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Tela>
  )
}

function Grupo({ titulo, rotulo, selo, id, children }: { titulo: string; rotulo?: string; selo?: React.ReactNode; id?: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-label={titulo} className="scroll-mt-4">
      <div className="mb-2 flex items-end gap-2 px-1">
        <div>
          {rotulo ? <p className="rotulo">{rotulo}</p> : null}
          <h2 className="text-[17px] font-semibold">{titulo}</h2>
        </div>
        {selo ? <span className="mb-0.5">{selo}</span> : null}
      </div>
      <Cartao className="divide-y overflow-hidden">{children}</Cartao>
    </section>
  )
}

function Linha({ titulo, detalhe, icone, children }: { titulo: string; detalhe?: string; icone?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="flex min-h-14 items-center gap-3 px-4 py-2.5">
      {icone}
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium">{titulo}</p>
        {detalhe ? <p className="text-xs text-pretty text-muted-foreground">{detalhe}</p> : null}
      </div>
      {children}
    </div>
  )
}

const LogoIcone = ({ src }: { src: string }) => (
  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white ring-1 ring-black/8"><img src={src} alt="" className="size-5" /></span>
)

let n = 0
function CampoTexto({ rotulo, valor, aoMudar, ajuda }: { rotulo: string; valor: string; aoMudar: (v: string) => void; ajuda?: string }) {
  const [id] = useState(() => `aj-${++n}`)
  return (
    <div className={cn('flex flex-col gap-1.5')}>
      <label htmlFor={id} className="text-sm font-medium">{rotulo}</label>
      <Input id={id} value={valor} onChange={(e) => aoMudar(e.target.value)} className="bg-background" />
      {ajuda ? <p className="text-xs text-muted-foreground">{ajuda}</p> : null}
    </div>
  )
}
