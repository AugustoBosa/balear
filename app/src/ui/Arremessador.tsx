import { tr } from '../i18n'
import { pedra, pose, velocidade, type Mecanica, type P } from '../model/mecanicas'

// Boneco de traço + funda numa pose do modelo. Mundo em cm (y para cima) → SVG.
const W = 440
const H = 320
const ORIGEM = { lado: [170, 300], cima: [190, 160] } as const
const amostras = (de: number, ate: number, n = 60) => Array.from({ length: n + 1 }, (_, i) => de + ((ate - de) * i) / n)

export function Arremessador({ m, t, rastro = 0.14, orbita = true, rotulo }: { m: Mecanica; t: number; rastro?: number; orbita?: boolean; rotulo: string }) {
  const [ox, oy] = ORIGEM[m.vista]
  const s = ([x, y]: P) => `${(ox + x).toFixed(1)} ${(oy - y).toFixed(1)}`
  const linha = (pts: P[]) => 'M' + pts.map(s).join('L')
  const p = pose(m, t)
  const solta = pedra(m, t)
  const largou = t % 1 >= m.soltura
  const rel = pose(m, m.soltura).bolsa
  const [vx, vy] = velocidade(m, m.soltura)
  const k = 70 / Math.hypot(vx, vy)
  const atras = p.z < 0

  const funda = (
    <g opacity={atras ? 0.4 : 1}>
      <path d={`M${s(p.mao)}L${s(p.bolsa)}`} stroke="var(--rami-d)" strokeWidth={2} />
      <ellipse cx={ox + p.bolsa[0]} cy={oy - p.bolsa[1]} rx={7} ry={5} fill="none" stroke="var(--rami-d)" strokeWidth={2} />
      {!largou && <circle cx={ox + p.bolsa[0]} cy={oy - p.bolsa[1]} r={6} fill="var(--tinta)" />}
    </g>
  )

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={rotulo}>
      {orbita && <path d={linha(amostras(0, 1, 200).map((u) => pose(m, u).bolsa))} stroke="var(--fio)" strokeWidth={1.2} fill="none" />}
      {rastro > 0 && <path d={linha(amostras(t - rastro, t, 24).map((u) => pose(m, u).bolsa))} stroke="var(--bronze)" strokeWidth={2.5} strokeDasharray="5 4" fill="none" />}
      {/* ponto e direção da soltura */}
      <circle cx={ox + rel[0]} cy={oy - rel[1]} r={5} fill="none" stroke="var(--bronze)" strokeWidth={2} />
      <path d={`M${s(rel)}L${s([rel[0] + vx * k, rel[1] + vy * k])}`} stroke="var(--bronze)" strokeWidth={1.5} strokeDasharray="3 3" markerEnd="url(#seta)" />
      <defs>
        <marker id="seta" viewBox="0 0 10 10" refX={9} refY={5} markerWidth={7} markerHeight={7} orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill="var(--bronze)" />
        </marker>
      </defs>

      {atras && funda}
      <g stroke="var(--tinta)" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" fill="none">
        {m.vista === 'lado' ? (
          <>
            <path d={`M${s([30, 0])}L${s([22, 48])}L${s([0, 95])}L${s([-18, 48])}L${s([-26, 0])}`} />
            <path d={`M${s([0, 95])}L${s([0, 145])}`} />
            <path d={`M${s([0, 143])}L${s([18, 112])}L${s([34, 104])}`} opacity={0.5} />
            <circle cx={ox + 3} cy={oy - 162} r={11} />
          </>
        ) : (
          <>
            <path d={`M${s([0, 22])}L${s([0, -22])}`} />
            <path d={`M${s([0, 20])}L${s([28, 30])}`} opacity={0.5} />
            <circle cx={ox} cy={oy} r={11} fill="var(--placa)" />
            <path d={`M${s([11, 4])}L${s([18, 0])}L${s([11, -4])}`} strokeWidth={2} />
          </>
        )}
        <path d={`M${s(p.ombro)}L${s(p.mao)}`} />
      </g>
      {!atras && funda}

      {solta && <circle cx={ox + solta[0]} cy={oy - solta[1]} r={6} fill="var(--tinta)" />}
      {m.vista === 'lado' && <path d={`M0 ${oy}H${W}`} stroke="var(--fio)" strokeWidth={1.5} />}
      <text x={W - 12} y={m.vista === 'lado' ? oy - 8 : 24} textAnchor="end" fontSize={13} fill="var(--tinta-2)">
        {tr('alvo →', 'target →')}
      </text>
      <text x={12} y={24} fontSize={13} fill="var(--tinta-2)">
        {m.vista === 'lado' ? tr('vista de lado', 'side view') : tr('vista de cima', 'top view')}
      </text>
      {m.oito && (
        <g transform={`translate(${W - 70} 70)`}>
          <text y={-44} textAnchor="middle" fontSize={11} fill="var(--tinta-2)">{tr('de frente', 'front')}</text>
          <path d={'M' + amostras(0, 1, 120).map((u) => { const q = pose(m, u); return `${(q.z * 28).toFixed(1)} ${(-(q.bolsa[1] - 100) / 4).toFixed(1)}` }).join('L')} stroke="var(--fio)" fill="none" />
          <circle cx={p.z * 28} cy={-(p.bolsa[1] - 100) / 4} r={4} fill="var(--bronze)" />
        </g>
      )}
    </svg>
  )
}
