/**
 * Logo do Arara: um cabide branco sobre o quadrado azul-arara, com o ponto amarelo
 * do olho da arara-azul. Troque aqui (e os ícones em public/icones/) para usar outra marca.
 */
export function Simbolo({ className = 'size-8', titulo }: { className?: string; titulo?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} role={titulo ? 'img' : undefined} aria-hidden={titulo ? undefined : true}>
      {titulo ? <title>{titulo}</title> : null}
      <rect width="64" height="64" rx="16" fill="#2747C9" />
      <path d="M32 21v-2.2a4.6 4.6 0 1 0-4.6-4.6" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M32 21 12.5 35.6c-1.7 1.3-.8 3.9 1.3 3.9h36.4c2.1 0 3-2.6 1.3-3.9L32 21Z" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinejoin="round" />
      <circle cx="40.5" cy="48.5" r="4.5" fill="#F6C343" />
    </svg>
  )
}

export function Logo({ className = '', claro = false }: { className?: string; claro?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <Simbolo className="size-7" />
      <span className={`text-[19px] font-semibold tracking-[-0.03em] ${claro ? 'text-white' : 'text-foreground'}`}>arara</span>
    </span>
  )
}
