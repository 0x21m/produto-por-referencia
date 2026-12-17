/**
 * Gaveta padrão do produto (o estilo de gaveta é fixo; o resto do visual é livre).
 * Celular: folha colada na borda de baixo, cantos de cima arredondados, alça, arrastar para
 * fechar, fundo levemente escurecido e o movimento de mola da vaul.
 * Computador: a mesma gaveta abre pela lateral direita, com o mesmo movimento.
 * Monta a folha aqui, e não pelo DrawerContent do shadcn, porque cada tema (preset) desenha a
 * gaveta de um jeito (alguns como cartão flutuante com fundo preto forte).
 */
import type { ReactNode } from 'react'
import { X } from 'lucide-react'
import { Drawer as Vaul } from 'vaul'
import { cn } from '@/lib/utils'
import { confirmar, useLargura } from '@/lib/estado'
import { Button } from '@/components/ui/button'

// Tocar no aviso (Desfazer) não fecha a gaveta aberta.
const ehAviso = (e: { target: EventTarget | null; preventDefault: () => void }) => {
  if ((e.target as HTMLElement | null)?.closest?.('[data-sonner-toaster]')) e.preventDefault()
}

export function Gaveta({ aberta, aoFechar, titulo, descricao, topo, rodape, sujo = false, lateral = true, className, children }: {
  aberta: boolean
  aoFechar: () => void
  titulo: string
  descricao?: string
  /** Fica fixo abaixo do título (abas, busca, resumo). */
  topo?: ReactNode
  /** Fica fixo embaixo (ação principal). */
  rodape?: ReactNode
  /** Há algo preenchido e não salvo: arrastar não fecha, e fechar pergunta antes. */
  sujo?: boolean
  /** No computador, abre pela lateral (padrão) ou também de baixo. */
  lateral?: boolean
  className?: string
  children: ReactNode
}) {
  const computador = useLargura(1024)
  const peloLado = computador && lateral
  async function fechar() {
    if (sujo && !(await confirmar({ titulo: 'Descartar o que você preencheu?', descricao: 'As mudanças não foram salvas e vão se perder.', acao: 'Descartar', destrutiva: true }))) return
    aoFechar()
  }
  return (
    <Vaul.Root open={aberta} onOpenChange={(v) => void (!v && fechar())} direction={peloLado ? 'right' : 'bottom'} repositionInputs={false} dismissible={!sujo}>
      <Vaul.Portal>
        <Vaul.Overlay className="fixed inset-0 z-50 bg-black/10 supports-backdrop-filter:backdrop-blur-xs" />
        <Vaul.Content
          onPointerDownOutside={ehAviso}
          onInteractOutside={ehAviso}
          className={cn(
            'fixed z-50 flex flex-col bg-popover text-sm text-popover-foreground outline-none',
            peloLado
              ? 'inset-y-0 right-0 w-[min(480px,100vw)] border-l'
              : 'inset-x-0 bottom-0 mx-auto mt-24 max-h-[94dvh] w-full max-w-xl rounded-t-[24px] border-t',
            className,
          )}
        >
          {!peloLado && <div aria-hidden className="mx-auto mt-3 h-1 w-[100px] shrink-0 rounded-full bg-muted" />}
          <div className={cn('relative flex flex-col gap-3 px-5 pb-3', peloLado ? 'pt-5' : 'pt-3')}>
            <Vaul.Title className={cn('pr-10 text-[17px] font-semibold', !peloLado && 'pl-10 text-center')}>{titulo}</Vaul.Title>
            <Vaul.Description className={descricao ? cn('-mt-2 text-muted-foreground', !peloLado && 'text-center') : 'sr-only'}>{descricao ?? titulo}</Vaul.Description>
            <Button variant="ghost" size="icon" className={cn('absolute right-3 size-10 rounded-full', peloLado ? 'top-3' : 'top-1')} onClick={() => void fechar()} aria-label="Fechar">
              <X />
            </Button>
            {topo}
          </div>
          <div className="rolagem-contida min-h-0 flex-1 overflow-y-auto px-5 pb-4">{children}</div>
          {rodape && <div className="pb-seguro flex flex-col gap-2 border-t px-5 pt-3">{rodape}</div>}
        </Vaul.Content>
      </Vaul.Portal>
    </Vaul.Root>
  )
}
