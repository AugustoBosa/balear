import { memo, useMemo, useState, type ReactNode } from 'react'
import { tr } from '../i18n'
import { cordaSolta, pedra, pose, velocidade, type Mecanica, type Pose, type V3 } from '../model/mecanicas'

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

const ossos = ({ corpo: c, ombro, mao }: Pose): [V3, V3, longe?: boolean][] => [
  [c.pescoco, c.quadril], [c.ombroE, ombro], [c.quadrilE, c.quadrilD],
  [c.quadrilE, c.joelhoE], [c.joelhoE, c.peE], [c.peE, c.pontaE],
  [c.quadrilD, c.joelhoD], [c.joelhoD, c.peD], [c.peD, c.pontaD],
  [c.ombroE, c.cotoveloE, true], [c.cotoveloE, c.maoE, true],
  [ombro, c.cotoveloD], [c.cotoveloD, mao],
]
const CHAO: V3[] = [[-140, 0, -150], [280, 0, -150], [280, 0, 150], [-140, 0, 150]]
const amostras = (de: number, ate: number, n: number) => Array.from({ length: n + 1 }, (_, i) => de + ((ate - de) * i) / n)
const TRECHOS = 12 // o rastro é cortado em trechos para ir sumindo

type Props = { m: Mecanica; t: number; camera: Camera; rastro?: number; orbita?: boolean; /** largura ÷ altura do desenho */ proporcao?: number; rotulo: string }

// memo: os quadros parados não redesenham enquanto a animação principal roda
export const Arremessador = memo(function Arremessador({ m, t, camera, rastro = 0.14, orbita = true, proporcao = 4 / 3, rotulo }: Props) {
  const [giro, setGiro] = useState(GIRO_3D)
  const [arrasto, setArrasto] = useState<{ x: number; y: number; g: Giro } | null>(null)
  const g = camera === '3d' ? giro : CAMERAS[camera]
  const pr = (p: V3) => projetar(p, g)
  const s = (p: V3) => {
    const [x, y] = pr(p)
    return `${x.toFixed(1)} ${(-y).toFixed(1)}`
  }
  const linha = (pts: V3[]) => 'M' + pts.map(s).join('L')

  // o que não muda com t: caminho da bolsa, soltura e enquadramento
  const { caminho, rel, ponta, pts } = useMemo(() => {
    const caminho = amostras(0, 1, 200).map((u) => pose(m, u).bolsa)
    const rel = pose(m, m.soltura).bolsa
    const v = velocidade(m, m.soltura)
    const k = 95 / Math.hypot(...v)
    const ponta: V3 = [rel[0] + v[0] * k, rel[1] + v[1] * k, rel[2] + v[2] * k]
    const corpos = amostras(0, 1, 12).flatMap((u) => Object.values(pose(m, u).corpo))
    return { caminho, rel, ponta, pts: [...caminho, ...corpos, ponta] }
  }, [m])

  // enquadramento: caixa fixa por mecânica e câmera (no 3D, uma esfera, para não "respirar" ao girar)
  let caixa: [number, number, number, number]
  if (camera === '3d') {
    const c = [0, 1, 2].map((i) => (Math.min(...pts.map((p) => p[i])) + Math.max(...pts.map((p) => p[i]))) / 2) as V3
    const r = Math.max(...pts.map((p) => Math.hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2]))) + 8
    const [cx, cy] = pr(c)
    caixa = [cx - r, -cy - r, cx + r, -cy + r]
  } else {
    const xy = pts.map(pr)
    const xs = xy.map((p) => p[0])
    const ys = xy.map((p) => -p[1])
    caixa = [Math.min(...xs) - 20, Math.min(...ys) - 20, Math.max(...xs) + 20, Math.max(...ys) + 20]
  }
  // proporção fixa para as vistas ficarem do mesmo tamanho lado a lado
  let [x0, y0, x1, y1] = caixa
  const w = Math.max(x1 - x0, (y1 - y0) * proporcao)
  const h = w / proporcao
  x0 = (x0 + x1) / 2 - w / 2
  y0 = (y0 + y1) / 2 - h / 2

  const p = pose(m, t)
  const c = p.corpo
  const desde = (t % 1) - m.soltura
  const largou = desde >= 0
  const voo = pedra(m, t)
  // rastro da pedra: o trecho mais recente do voo
  const cauda = voo ? amostras(Math.max(0, desde - 0.05), desde, 8).flatMap((d) => pedra(m, m.soltura + d) ?? []) : []
  const caudaPts = Array.from({ length: cauda.length / 3 }, (_, i) => cauda.slice(i * 3, i * 3 + 3) as V3)
  const solta = cordaSolta(m, t)
  const traco = { stroke: 'var(--tinta)', strokeWidth: 3, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, vectorEffect: 'non-scaling-stroke' as const }
  const fio = { fill: 'none', stroke: 'var(--rami-d)', strokeWidth: 2, strokeLinecap: 'round' as const, vectorEffect: 'non-scaling-stroke' as const }

  const fino = { fill: 'none', vectorEffect: 'non-scaling-stroke' as const }

  // corda em pedaços, cada um na sua profundidade; o contorno na cor do fundo mostra o que passa na frente do quê
  const cordao = (nome: string, pts: V3[], partes: number, largura: number) =>
    pts.slice(1).flatMap((b, i) =>
      Array.from({ length: partes }, (_, j) => {
        const em = (u: number) => pts[i].map((v, k) => v + (b[k] - v) * u) as V3
        const d = linha([em(j / partes), em((j + 1) / partes)])
        return {
          z: pr(em((j + 0.5) / partes))[2],
          el: (
            <g key={`${nome}${i}-${j}`}>
              {nome === 'funda' && <path d={d} {...fio} stroke="var(--placa)" strokeWidth={largura + 5} strokeLinecap="butt" />}
              <path d={d} {...fio} strokeWidth={largura} />
            </g>
          ),
        }
      }),
    )
  const rastros =
    rastro > 0
      ? Array.from({ length: TRECHOS }, (_, i) => {
          const de = t - rastro + (rastro * i) / TRECHOS
          const pts = amostras(de, de + rastro / TRECHOS, 4).map((u) => pose(m, u).bolsa)
          return { z: pr(pts[2])[2], el: <path key={'r' + i} d={linha(pts)} stroke="var(--bronze)" strokeWidth={1 + (2.5 * i) / TRECHOS} opacity={(i + 1) / TRECHOS} {...fino} /> }
        })
      : []

  // pintor: o mais longe primeiro
  const pecas: { z: number; el: ReactNode }[] = [
    ...ossos(p).map(([a, b, longe], i) => ({ z: (pr(a)[2] + pr(b)[2]) / 2, el: <path key={'c' + i} d={linha([a, b])} {...traco} opacity={longe ? 0.5 : 1} /> })),
    { z: pr(c.cabeca)[2], el: <circle key="cab" cx={pr(c.cabeca)[0]} cy={-pr(c.cabeca)[1]} r={11} fill="var(--placa)" {...traco} /> },
    { z: pr(c.nariz)[2] + 1, el: <path key="nar" d={linha([c.cabeca, c.nariz])} {...traco} strokeWidth={2} /> },
    ...cordao('funda', [p.mao, p.bolsa], 6, 2),
    ...cordao('solta', solta, 1, 1.5),
    ...rastros,
    {
      // logo acima da ponta da corda, para o contorno dela não cortar a bolsa
      z: Math.max(pr(p.bolsa)[2], pr(p.bolsa)[2] + (pr(p.mao)[2] - pr(p.bolsa)[2]) / 6),
      el: (
        <g key="bolsa">
          <circle cx={pr(p.bolsa)[0]} cy={-pr(p.bolsa)[1]} r={largou ? 4 : 7} {...fio} />
          {!largou && <circle cx={pr(p.bolsa)[0]} cy={-pr(p.bolsa)[1]} r={5} fill="var(--tinta)" />}
        </g>
      ),
    },
    ...(voo ? [{ z: pr(voo)[2], el: <circle key="pedra" cx={pr(voo)[0]} cy={-pr(voo)[1]} r={5} fill="var(--tinta)" /> }] : []),
  ].sort((a, b) => a.z - b.z)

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
    // o toque virou rolagem da página: desfaz o pouco que girou
    onPointerCancel: () => {
      if (arrasto) setGiro(arrasto.g)
      setArrasto(null)
    },
    tabIndex: 0,
    onKeyDown: (ev: React.KeyboardEvent) => {
      const d = { ArrowLeft: [8, 0], ArrowRight: [-8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] }[ev.key]
      if (!d) return
      ev.preventDefault()
      setGiro({ yaw: giro.yaw + d[0], pitch: Math.max(-10, Math.min(90, giro.pitch + d[1])) })
    },
    onDoubleClick: () => setGiro(GIRO_3D),
  }

  return (
    <svg viewBox={`${x0.toFixed(1)} ${y0.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`} role="img" aria-label={rotulo} className={camera === '3d' ? 'giravel' : undefined} {...(arrastar || {})}>
      <path d={linha(CHAO) + 'Z'} fill="var(--chao, var(--fio))" opacity={0.35} stroke="var(--fio)" vectorEffect="non-scaling-stroke" />
      <path d={linha([[60, 0, 0], [180, 0, 0]])} stroke="var(--tinta-2)" strokeWidth={1.5} strokeDasharray="6 5" {...fino} />
      {orbita && <path d={linha(caminho)} stroke="var(--fio)" strokeWidth={1.2} {...fino} />}
      {caudaPts.length > 1 && <path d={linha(caudaPts)} stroke="var(--tinta)" strokeWidth={2} opacity={0.35} {...fino} />}
      {largou && desde < 0.1 && <circle cx={pr(rel)[0]} cy={-pr(rel)[1]} r={5 + desde * 260} stroke="var(--bronze)" strokeWidth={2} opacity={1 - desde * 10} {...fino} />}
      {pecas.map((x) => x.el)}
      <circle cx={pr(rel)[0]} cy={-pr(rel)[1]} r={5} stroke="var(--bronze)" strokeWidth={2} {...fino} />
      <path d={linha([rel, ponta])} stroke="var(--bronze)" strokeWidth={1.5} strokeDasharray="3 3" {...fino} />
    </svg>
  )
})
