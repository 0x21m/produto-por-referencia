/**
 * Ilustrações dos estados vazios e das boas-vindas. Feitas em SVG no traço das miniaturas,
 * nas cores da marca. Troque aqui para usar outras artes.
 */
import { Peca } from './pecas'

/** Arara de roupas com três peças: boas-vindas e "tudo abastecido". */
export function ArteArara({ className = 'w-40' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 130" className={className} aria-hidden="true">
      <ellipse cx="100" cy="122" rx="78" ry="5" fill="currentColor" opacity=".08" />
      <g stroke="#2747C9" strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M30 120V18M170 120V18M24 18h152" />
        <path d="M20 120h20M160 120h20" />
      </g>
      <circle cx="170" cy="18" r="5" fill="#F6C343" />
      <svg x="38" y="16" width="44" height="84"><Peca modelo="vestido" cor="#C0603F" /></svg>
      <svg x="78" y="16" width="44" height="76"><Peca modelo="camisa" cor="#EFE8DA" /></svg>
      <svg x="118" y="16" width="44" height="78"><Peca modelo="jaqueta" cor="#8FA9C9" /></svg>
    </svg>
  )
}

/** Arara vazia, só com cabides: lixeira vazia, nenhuma peça. */
export function ArteAraraVazia({ className = 'w-36' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 130" className={className} aria-hidden="true">
      <ellipse cx="100" cy="122" rx="78" ry="5" fill="currentColor" opacity=".08" />
      <g stroke="currentColor" strokeOpacity=".35" strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M30 120V18M170 120V18M24 18h152M20 120h20M160 120h20" />
      </g>
      <g fill="none" stroke="#2747C9" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {[62, 100, 138].map((x, i) => (
          <g key={x} transform={`rotate(${[-6, 3, 8][i]} ${x} 22)`}>
            <path d={`M${x} 34v-4a5 5 0 1 0-5-5`} />
            <path d={`M${x} 34 ${x - 20} 46h40Z`} />
          </g>
        ))}
      </g>
    </svg>
  )
}

/** Lupa sobre uma etiqueta: busca sem resultado. */
export function ArteBusca({ className = 'w-32' }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
      <g transform="rotate(-12 64 60)">
        <path d="M30 30h56l20 30-20 30H30Z" fill="#EFE8DA" stroke="currentColor" strokeOpacity=".3" strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="90" cy="60" r="5" fill="none" stroke="currentColor" strokeOpacity=".3" strokeWidth="2.5" />
        <path d="M42 52h30M42 64h22" stroke="currentColor" strokeOpacity=".25" strokeWidth="4" strokeLinecap="round" />
      </g>
      <circle cx="104" cy="66" r="20" fill="#fff" fillOpacity=".6" stroke="#2747C9" strokeWidth="5" />
      <path d="m119 81 16 16" stroke="#2747C9" strokeWidth="7" strokeLinecap="round" />
      <circle cx="140" cy="24" r="5" fill="#F6C343" />
    </svg>
  )
}

/** Relógio com setas: histórico vazio. */
export function ArteHistorico({ className = 'w-28' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <circle cx="60" cy="60" r="38" fill="#fff" fillOpacity=".5" stroke="#2747C9" strokeWidth="5" />
      <path d="M60 38v24l14 9" fill="none" stroke="currentColor" strokeOpacity=".45" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M22 40 16 24l17 2" fill="none" stroke="#2747C9" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="96" cy="22" r="6" fill="#F6C343" />
    </svg>
  )
}
