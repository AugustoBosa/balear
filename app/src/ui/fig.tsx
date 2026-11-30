import type { ReactNode } from 'react'

// Peças de desenho reaproveitadas pelas figuras (SVG inline, cores dos tokens do tema).

export function Corda({ d, w }: { d: string; w: number }) {
  return (
    <>
      <path d={d} stroke="var(--rami)" strokeWidth={w} strokeLinecap="round" fill="none" />
      <path d={d} stroke="var(--rami-d)" strokeWidth={w} strokeDasharray="4 6" opacity={0.6} fill="none" />
    </>
  )
}
/** corda reta: horizontal de x1 a x2 na altura y, ou vertical (v) de y1=x1 a y2=x2 na coluna y */
export const Reta = ({ x1, x2, y, w, v }: { x1: number; x2: number; y: number; w: number; v?: boolean }) => (
  <Corda d={v ? `M${y} ${x1}V${x2}` : `M${x1} ${y}H${x2}`} w={w} />
)

export const Alma = ({ d, cheia }: { d: string; cheia?: boolean }) => (
  <path d={d} stroke="var(--mark)" strokeWidth={4} fill="none" strokeLinecap="round" strokeDasharray={cheia ? undefined : '7 4'} />
)

export function T({ x, y, children, cor = 'var(--muted)', a = 'middle', s = 12 }: { x: number; y: number; children: ReactNode; cor?: string; a?: 'start' | 'middle' | 'end'; s?: number }) {
  return (
    <text x={x} y={y} textAnchor={a} fill={cor} fontSize={s}>
      {children}
    </text>
  )
}

export function Cota({ x1, x2, y, children, s = 13 }: { x1: number; x2: number; y: number; children?: ReactNode; s?: number }) {
  return (
    <>
      <path d={`M${x1} ${y - 5}V${y + 5}M${x1} ${y}H${x2}M${x2} ${y - 5}V${y + 5}`} stroke="var(--mark)" strokeWidth={2} fill="none" />
      {children != null && (
        <T x={(x1 + x2) / 2} y={y + 17 + (s - 13)} cor="var(--mark)" s={s}>
          {children}
        </T>
      )}
    </>
  )
}

export const Tesoura = ({ x, y }: { x: number; y: number }) => (
  <g stroke="var(--warn)" strokeWidth={2} fill="none">
    <circle cx={x - 6} cy={y + 14} r={4} />
    <circle cx={x + 6} cy={y + 14} r={4} />
    <path d={`M${x - 4} ${y + 10}L${x + 5} ${y - 10}M${x + 4} ${y + 10}L${x - 5} ${y - 10}`} />
  </g>
)

/** desenhos crescem no máximo 1,4× o tamanho do viewBox: acima disso o texto e os traços ficam gigantes em tela larga */
export const ESCALA_MAX = 1.4
export const larguraMax = (vb: string) => Math.round(Number(vb.split(/[\s,]+/)[2]) * ESCALA_MAX)

export function Painel({ vb, rotulo, legenda, children, max, className }: { vb: string; rotulo: string; legenda?: ReactNode; children: ReactNode; max?: number; className?: string }) {
  return (
    <figure className={`fig${className ? ' ' + className : ''}`}>
      <svg viewBox={vb} role="img" aria-label={rotulo} style={{ maxWidth: max ?? larguraMax(vb) }}>
        {children}
      </svg>
      {legenda && <figcaption>{legenda}</figcaption>}
    </figure>
  )
}
