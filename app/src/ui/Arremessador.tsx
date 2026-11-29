import { useState, type ReactNode } from 'react'
import { tr } from '../i18n'
import { OMBRO3, pedra, pose, velocidade, type Mecanica, type V3 } from '../model/mecanicas'

// Boneco 3D projetado por uma câmera ortográfica. Lado, frente e cima são câmeras fixas; 3D gira arrastando.
export type Camera = 'lado' | 'frente' | 'cima' | '3d'
type Giro = { yaw: number; pitch: number }
export const CAMERAS: Record<Exclude<Camera, '3d'>, Giro> = { lado: { yaw: 0, pitch: 0 }, frente: { yaw: -90, pitch: 0 }, cima: { yaw: 0, pitch: 90 } }
const GIRO_3D: Giro = { yaw: -38, pitch: 22 }

export const NOME_CAMERA: Record<Camera, string> = {
  lado: tr('lado', 'side'),
  frente: tr('frente', 'front'),
  cima: tr('cima', 'top'),
  '3d': '3D',
}

/** yaw em torno de y, depois pitch em torno de x. yaw 0, pitch 0 = vista da direita do arremessador, alvo à direita. */
function projetar([x, y, z]: V3, { yaw, pitch }: Giro): V3 {
  const a = (yaw * Math.PI) / 180
  const b = (pitch * Math.PI) / 180
  const x1 = x * Math.cos(a) + z * Math.sin(a)
  const z1 = -x * Math.sin(a) + z * Math.cos(a)
  return [x1, y * Math.cos(b) - z1 * Math.sin(b), y * Math.sin(b) + z1 * Math.cos(b)]
}

// corpo de frente para +x; pé esquerdo à frente
const J = {
  cabeca: [3, 162, 0], nariz: [15, 160, 0], pescoco: [0, 147, 0], ombroE: [0, 145, -20],
  quadril: [0, 95, 0], quadrilE: [0, 95, -10], quadrilD: [0, 95, 10], joelhoE: [20, 50, -12], joelhoD: [-16, 50, 12],
  peE: [30, 0, -13], peD: [-26, 0, 14], cotoveloE: [16, 115, -24], maoE: [34, 106, -20],
} satisfies Record<string, V3>
const CORPO: [V3, V3][] = [
  [J.pescoco, J.quadril], [J.ombroE, OMBRO3], [J.quadrilE, J.quadrilD], [J.quadrilE, J.joelhoE], [J.joelhoE, J.peE],
  [J.quadrilD, J.joelhoD], [J.joelhoD, J.peD], [J.ombroE, J.cotoveloE], [J.cotoveloE, J.maoE],
]
const CHAO: V3[] = [[-140, 0, -150], [280, 0, -150], [280, 0, 150], [-140, 0, 150]]
const amostras = (de: number, ate: number, n: number) => Array.from({ length: n + 1 }, (_, i) => de + ((ate - de) * i) / n)

export function Arremessador({ m, t, camera, rastro = 0.14, orbita = true, rotulo }: { m: Mecanica; t: number; camera: Camera; rastro?: number; orbita?: boolean; rotulo: string }) {
  const [giro, setGiro] = useState(GIRO_3D)
  const [arrasto, setArrasto] = useState<{ x: number; y: number; g: Giro } | null>(null)
  const g = camera === '3d' ? giro : CAMERAS[camera]
  const pr = (p: V3) => projetar(p, g)
  const s = (p: V3) => {
    const [x, y] = pr(p)
    return `${x.toFixed(1)} ${(-y).toFixed(1)}`
  }
  const linha = (pts: V3[]) => 'M' + pts.map(s).join('L')

  const caminho = amostras(0, 1, 160).map((u) => pose(m, u).bolsa)
  const rel = pose(m, m.soltura).bolsa
  const v = velocidade(m, m.soltura)
  const k = 70 / Math.hypot(...v)
  const ponta: V3 = [rel[0] + v[0] * k, rel[1] + v[1] * k, rel[2] + v[2] * k]

  // enquadramento: caixa fixa por mecânica e câmera (no 3D, uma esfera, para não "respirar" ao girar)
  const pts = [...caminho, ...CORPO.flat(), J.cabeca, ponta]
  let caixa: [number, number, number, number]
  if (camera === '3d') {
    const c = [0, 1, 2].map((i) => pts.reduce((a, p) => a + p[i], 0) / pts.length) as V3
    const r = Math.max(...pts.map((p) => Math.hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2]))) + 20
    const [cx, cy] = pr(c)
    caixa = [cx - r, -cy - r, cx + r, -cy + r]
  } else {
    const xy = pts.map(pr)
    caixa = [Math.min(...xy.map((p) => p[0])) - 24, Math.min(...xy.map((p) => -p[1])) - 24, Math.max(...xy.map((p) => p[0])) + 24, Math.max(...xy.map((p) => -p[1])) + 24]
  }
  // proporção 4:3 para as vistas ficarem do mesmo tamanho lado a lado
  let [x0, y0, x1, y1] = caixa
  const w = Math.max(x1 - x0, ((y1 - y0) * 4) / 3)
  const h = (w * 3) / 4
  x0 = (x0 + x1) / 2 - w / 2
  y0 = (y0 + y1) / 2 - h / 2

  const p = pose(m, t)
  const largou = t % 1 >= m.soltura
  const voo = pedra(m, t)
  const traco = { stroke: 'var(--tinta)', strokeWidth: 3, strokeLinecap: 'round' as const, vectorEffect: 'non-scaling-stroke' as const }

  // pintor: o mais longe primeiro
  const pecas: { z: number; el: ReactNode }[] = [
    ...CORPO.map(([a, b], i) => ({ z: (pr(a)[2] + pr(b)[2]) / 2, el: <path key={'c' + i} d={linha([a, b])} {...traco} opacity={i > 6 ? 0.5 : 1} /> })),
    { z: pr(J.cabeca)[2], el: <circle key="cab" cx={pr(J.cabeca)[0]} cy={-pr(J.cabeca)[1]} r={11} fill="var(--placa)" {...traco} /> },
    { z: pr(J.nariz)[2] + 1, el: <path key="nar" d={linha([J.cabeca, J.nariz])} {...traco} strokeWidth={2} /> },
    { z: (pr(p.ombro)[2] + pr(p.mao)[2]) / 2, el: <path key="braco" d={linha([p.ombro, p.mao])} {...traco} /> },
    {
      z: (pr(p.mao)[2] + pr(p.bolsa)[2]) / 2,
      el: (
        <g key="funda">
          <path d={linha([p.mao, p.bolsa])} stroke="var(--rami-d)" strokeWidth={2} vectorEffect="non-scaling-stroke" />
          <circle cx={pr(p.bolsa)[0]} cy={-pr(p.bolsa)[1]} r={7} fill="none" stroke="var(--rami-d)" strokeWidth={2} vectorEffect="non-scaling-stroke" />
          {!largou && <circle cx={pr(p.bolsa)[0]} cy={-pr(p.bolsa)[1]} r={5} fill="var(--tinta)" />}
        </g>
      ),
    },
    ...(voo ? [{ z: pr(voo)[2], el: <circle key="pedra" cx={pr(voo)[0]} cy={-pr(voo)[1]} r={5} fill="var(--tinta)" /> }] : []),
  ].sort((a, b) => a.z - b.z)

  const fino = { fill: 'none', vectorEffect: 'non-scaling-stroke' as const }
  const arrastar = camera === '3d' && {
    onPointerDown: (ev: React.PointerEvent<SVGSVGElement>) => {
      ev.currentTarget.setPointerCapture(ev.pointerId)
      setArrasto({ x: ev.clientX, y: ev.clientY, g: giro })
    },
    onPointerMove: (ev: React.PointerEvent) => {
      const a = arrasto
      if (a) setGiro({ yaw: a.g.yaw - (ev.clientX - a.x) * 0.5, pitch: Math.max(-10, Math.min(90, a.g.pitch + (ev.clientY - a.y) * 0.5)) })
    },
    onPointerUp: () => setArrasto(null),
    onDoubleClick: () => setGiro(GIRO_3D),
  }

  return (
    <svg viewBox={`${x0.toFixed(1)} ${y0.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`} role="img" aria-label={rotulo} className={camera === '3d' ? 'giravel' : undefined} {...(arrastar || {})}>
      <path d={linha(CHAO) + 'Z'} fill="var(--fio)" opacity={0.35} stroke="var(--fio)" vectorEffect="non-scaling-stroke" />
      <path d={linha([[60, 0, 0], [180, 0, 0]])} stroke="var(--tinta-2)" strokeWidth={1.5} strokeDasharray="6 5" {...fino} />
      {orbita && <path d={linha(caminho)} stroke="var(--fio)" strokeWidth={1.2} {...fino} />}
      {rastro > 0 && <path d={linha(amostras(t - rastro, t, 24).map((u) => pose(m, u).bolsa))} stroke="var(--bronze)" strokeWidth={2.5} strokeDasharray="5 4" {...fino} />}
      {pecas.map((x) => x.el)}
      <circle cx={pr(rel)[0]} cy={-pr(rel)[1]} r={5} stroke="var(--bronze)" strokeWidth={2} {...fino} />
      <path d={linha([rel, ponta])} stroke="var(--bronze)" strokeWidth={1.5} strokeDasharray="3 3" {...fino} />
    </svg>
  )
}
