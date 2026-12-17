/**
 * Desenhos das peças (miniaturas e arte grande do produto), em SVG, na cor de cada peça.
 * Fazem o papel das fotos até a loja ter as suas. Para usar foto, troque <Peca> por <img>
 * em components/Miniatura.tsx.
 */
import type { Modelo } from '@/lib/tipos'

type Desenho = { corpo: string; detalhes: string; cabide: boolean }

const botoes = (x: number, ys: number[]) => ys.map((y) => `M${x + 0.9} ${y}a.9.9 0 1 1-1.8 0a.9.9 0 1 1 1.8 0`).join('')

export const desenhos: Record<Modelo, Desenho> = {
  vestido: {
    cabide: true,
    corpo: 'M24 28Q32 31 40 28L41.5 35 51 58Q32 61.5 13 58L22.5 35Z',
    detalhes: 'M25.5 28 26.5 20M38.5 28 37.5 20M22.5 35Q32 37.5 41.5 35M28 38 25 58.5M36 38 39 58.5',
  },
  blusa: {
    cabide: true,
    corpo: 'M25 20Q32 25 39 20L45 21 52 27 48.5 35 44 32.5V54Q32 56 20 54V32.5L15.5 35 12 27 19 21Z',
    detalhes: 'M44 32.5V25M20 32.5V25M25 20Q32 25 39 20M20 50Q32 52 44 50',
  },
  camisa: {
    cabide: true,
    corpo: 'M26 19.5 32 24 38 19.5 45 21.5 52 28 55 52 49 53 46 33V56H18V33L15 53 9 52 12 28 19 21.5Z',
    detalhes: `M32 24V56M26 19.5 29 27 32 24 35 27 38 19.5M18 33V28M46 33V28${botoes(32, [31, 38, 45, 52])}`,
  },
  regata: {
    cabide: true,
    corpo: 'M25.5 19.5Q27 27 32 27T38.5 19.5L41 20Q41 27 45 30V56Q32 58 19 56V30Q23 27 23 20Z',
    detalhes: 'M26 33V55M32 31V56M38 33V55',
  },
  top: {
    cabide: true,
    corpo: 'M25 20Q32 24 39 20L45 21.5 50 29 46 32 44 30V42Q32 44 20 42V30L18 32 14 29 19 21.5Z',
    detalhes: 'M30 42 26 51M34 42 38 51M29.5 42Q32 39.5 34.5 42M25 20Q32 24 39 20',
  },
  body: {
    cabide: true,
    corpo: 'M25 19.5 32 29 39 19.5 45 21 52 27 55 50 49.5 51 46 32V46Q40 52 35.5 58H28.5Q24 52 18 46V32L14.5 51 9 50 12 27 19 21Z',
    detalhes: 'M25 19.5 32 29 39 19.5M18 46Q32 44 46 46',
  },
  calca: {
    cabide: false,
    corpo: 'M19 9H45L48.5 58H35.5L32 26 28.5 58H15.5Z',
    detalhes: 'M19 14.5H45M32 14.5V26M24 14.5 23.4 20M40 14.5 40.6 20',
  },
  saia: {
    cabide: false,
    corpo: 'M21 11H43L52 56Q32 59 12 56Z',
    detalhes: 'M21 16.5H43M27 16.5 21.5 57M32 16.5V58M37 16.5 42.5 57',
  },
  short: {
    cabide: false,
    corpo: 'M16 15H48L51 45H36L32 30 28 45H13Z',
    detalhes: 'M16 20.5H48M32 20.5V30M13.6 40H28.5M35.5 40H50.4',
  },
  jaqueta: {
    cabide: true,
    corpo: 'M24 19.5 32 23 40 19.5 47 21.5 54 29 56 53 50 54 47 35V57H17V35L14 54 8 53 10 29 17 21.5Z',
    detalhes: 'M24 19.5 28 34 32 40 36 34 40 19.5M32 40V57M20.5 45H28M36 45H43.5M17 35V29M47 35V29',
  },
  cardigan: {
    cabide: true,
    corpo: 'M25 19.5Q32 22 39 19.5L46 21.5 53 29 55.5 53 49.5 54 46.5 35V57H17.5V35L14.5 54 8.5 53 11 29 18 21.5Z',
    detalhes: `M27 21 32 34 37 21M32 34V57M17.5 53H46.5M8.8 50 14.8 51M55.2 50 49.2 51${botoes(32, [40, 46, 52])}`,
  },
  macacao: {
    cabide: true,
    corpo: 'M24 30Q32 32 40 30L42 37 47 58H35.5L32 42 28.5 58H17L22 37Z',
    detalhes: 'M25.5 30 26.5 20M38.5 30 37.5 20M22 37Q32 39 42 37M32 39V42',
  },
  bolsa: {
    cabide: false,
    corpo: 'M12 31Q12 27 16 27H48Q52 27 52 31L50.5 49Q50 53 46 53H18Q14 53 13.5 49Z',
    detalhes: 'M20 27Q20 12 32 12T44 27M12.3 32Q32 41 51.7 32M33.6 37.5a1.6 1.6 0 1 1-3.2 0 1.6 1.6 0 1 1 3.2 0',
  },
  cinto: {
    cabide: false,
    corpo: 'M5 28.5H59V36H5Z',
    detalhes: 'M19 24.5H30V40H19ZM24.5 32.25H33M40 32.25h.01M45 32.25h.01M50 32.25h.01',
  },
  lenco: {
    cabide: false,
    corpo: 'M32 9 55 32 32 55 9 32Z',
    detalhes: 'M32 17 47 32 32 47 17 32ZM32 25 39 32 32 39 25 32ZM9 32Q5 40 7.5 47M9 32Q3 36 4 43',
  },
}

/** Luminância aproximada, para decidir se os detalhes vão claros ou escuros. */
export function eEscura(hex: string) {
  const n = parseInt(hex.replace('#', ''), 16)
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 110
}
const eMuitoClara = (hex: string) => {
  const n = parseInt(hex.replace('#', ''), 16)
  return 0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255) > 225
}

export function fundoDaPeca(hex: string) {
  return eMuitoClara(hex) ? '#E9E6DF' : `color-mix(in oklch, ${hex} 16%, #F7F5F0)`
}

export function Peca({ modelo, cor, className = 'size-full' }: { modelo: Modelo; cor: string; className?: string }) {
  const d = desenhos[modelo] ?? desenhos.blusa
  const contorno = eEscura(cor) ? `color-mix(in oklch, ${cor} 80%, black)` : `color-mix(in oklch, ${cor} 62%, black)`
  const linhas = eEscura(cor) ? 'rgba(255,255,255,.32)' : `color-mix(in oklch, ${cor} 55%, black)`
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      {d.cabide ? (
        <g fill="none" stroke="#8E8A82" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M32 14.5v-2a3 3 0 1 0-3-3" />
          <path d="M32 14.5 19.5 20.2H44.5Z" />
        </g>
      ) : null}
      <path d={d.corpo} fill={cor} stroke={contorno} strokeWidth="1.1" strokeLinejoin="round" />
      <path d={d.detalhes} fill="none" stroke={linhas} strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity={eEscura(cor) ? 1 : 0.55} />
    </svg>
  )
}
