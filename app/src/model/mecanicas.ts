// Mecânicas de arremesso como funções de fase t ∈ [0,1) → pose. A animação e as pranchas saem do mesmo modelo.
// ponytail: cinemática esquemática (chaves interpoladas + articulações por geometria), não biomecânica.
// Cada mecânica gira num plano: vertical (vista natural 'lado') ou horizontal (vista natural 'cima').
// As chaves são 2D no plano; pose() ergue para 3D: x = para o alvo, y = para cima, z = direita do arremessador.

export type Vista = 'lado' | 'cima'
export type P = [number, number]
export type V3 = [number, number, number]
export type IdMecanica = 'underhand' | 'overhand' | 'oito' | 'lateral' | 'helicoptero' | 'balear'

/** [t, ângulo do braço (graus), ângulo da funda (graus, sem módulo: conta as voltas), alcance projetado 0–1 (vista de cima)] */
type Chave = [number, number, number, number?]

export type Mecanica = {
  id: IdMecanica
  vista: Vista
  /** comprimento do braço visto nessa vista, cm */
  braco: number
  /** da mão à bolsa, cm */
  funda: number
  /** raio do pequeno círculo que a mão faz puxando a funda, cm */
  giro: number
  soltura: number
  /** t dos quadros: preparação, giro, soltura, acompanhamento */
  fases: [number, number, number, number]
  chaves: Chave[]
  /** figura 8: a bolsa troca de lado do corpo a cada volta */
  oito?: boolean
  /** plano horizontal: altura da mão, cm */
  altura?: number
  /** plano horizontal: graus que o círculo inclina, mais baixo por fora e mais alto do lado do corpo */
  inclina?: number
}

// ombro direito; no plano: vista de lado (x, y) e vista de cima (x, −z)
const OMBRO: Record<Vista, P> = { lado: [0, 145], cima: [0, -20] }
export const OMBRO3: V3 = [0, 145, 20]

// giro anti-horário (ângulo crescente) = na vista de lado, a bolsa passa por baixo indo para a frente
const RASTEIRO: Chave[] = [
  [0, -80, -95],
  [0.12, -78, -85],
  [0.32, -68, 150],
  [0.48, -64, 420],
  [0.62, -40, 670],
  [0.74, -30, 900],
  [0.88, -70, 990],
  [1, -80, 985],
]

export const MECANICAS: Mecanica[] = [
  { id: 'underhand', vista: 'lado', braco: 56, funda: 65, giro: 6, soltura: 0.62, fases: [0.06, 0.4, 0.62, 0.8], chaves: RASTEIRO },
  {
    id: 'overhand',
    vista: 'lado',
    braco: 56,
    funda: 65,
    giro: 6,
    soltura: 0.64,
    fases: [0.06, 0.42, 0.64, 0.8],
    // horário: a bolsa sobe por trás e passa por cima, solta atrás-acima indo para a frente
    chaves: [
      [0, -80, -90],
      [0.12, -80, -90],
      [0.25, 110, -170],
      [0.32, 110, -220],
      [0.5, 112, -400],
      [0.6, 120, -530],
      [0.64, 70, -580],
      [0.76, -20, -760],
      [0.88, -60, -810],
      [1, -80, -810],
    ],
  },
  { id: 'oito', vista: 'lado', braco: 48, funda: 65, giro: 8, soltura: 0.62, fases: [0.06, 0.4, 0.62, 0.8], // 4 voltas (não 3) para a bolsa voltar ao lado de cá e o ciclo fechar
    chaves: [...RASTEIRO.slice(0, 5).map(([t, b, f]): Chave => [t, b + 37, f]), [0.76, 7, 960], [0.9, -33, 1260], [1, -43, 1345]],
    oito: true },
  {
    id: 'lateral',
    vista: 'cima',
    altura: 144,
    // a corda alcança o tronco: só inclinado o círculo passa por cima do ombro sem atravessar o corpo
    inclina: 30,
    braco: 54,
    funda: 65,
    giro: 6,
    soltura: 0.62,
    fases: [0.06, 0.4, 0.62, 0.8],
    // anti-horário visto de cima: a bolsa passa pela direita indo para a frente (−90°)
    // depois da soltura a funda passa à frente e volta por fora, sem dar outra volta em torno do corpo
    chaves: [
      [0, -80, -180, 0.3],
      [0.12, -80, -180, 0.3],
      [0.22, -90, -20, 1],
      [0.4, -90, 220, 1],
      [0.52, -90, 430, 1],
      [0.62, -80, 630, 1],
      [0.74, -40, 735, 1],
      [0.9, -60, 560, 0.4],
      [1, -80, 540, 0.3],
    ],
  },
  {
    id: 'helicoptero',
    vista: 'cima',
    altura: 203,
    braco: 16,
    funda: 70,
    giro: 8,
    soltura: 0.7,
    fases: [0.05, 0.45, 0.7, 0.82],
    chaves: [
      [0, 60, -180, 0.4],
      [0.1, 60, -180, 0.4],
      [0.22, 60, 0, 1],
      [0.36, 60, 270, 1],
      [0.48, 60, 540, 1],
      [0.6, 60, 780, 1],
      [0.7, 60, 990, 1],
      [0.8, 60, 1170, 1],
      [0.9, 60, 1260, 0.5],
      [1, 60, 1260, 0.4],
    ],
  },
  {
    id: 'balear',
    vista: 'lado',
    braco: 56,
    funda: 65,
    giro: 4,
    soltura: 0.55,
    fases: [0.08, 0.38, 0.55, 0.7],
    // uma volta só (horário) e o braço inteiro lança, como quem arremessa uma bola
    chaves: [
      [0, -100, -100],
      [0.15, -100, -100],
      [0.3, 120, -260],
      [0.45, 140, -420],
      [0.55, 70, -580],
      [0.68, -30, -760],
      [0.8, -70, -820],
      [1, -100, -820],
    ],
  },
]

export const mecanica = (id: IdMecanica) => MECANICAS.find((m) => m.id === id)!

const rad = (g: number) => (g * Math.PI) / 180
const dir = (g: number, r = 1): P => [r * Math.cos(rad(g)), r * Math.sin(rad(g))]
const soma = (a: P, b: P): P => [a[0] + b[0], a[1] + b[1]]
const ciclo = (t: number) => ((t % 1) + 1) % 1

/** cúbica monótona (Fritsch–Carlson): passa por todas as chaves sem trancos de velocidade e sem passar do ponto */
function suave(xs: number[], ys: number[], x: number) {
  const n = xs.length
  const inc = (i: number) => (ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i])
  // parado nas duas pontas: o ciclo emenda sem salto
  const tangente = (i: number) => {
    if (i === 0 || i === n - 1) return 0
    const a = inc(i - 1)
    const b = inc(i)
    return a * b <= 0 ? 0 : (2 * a * b) / (a + b)
  }
  let i = 0
  while (i < n - 2 && xs[i + 1] <= x) i++
  const h = xs[i + 1] - xs[i]
  const u = Math.min(1, Math.max(0, (x - xs[i]) / h))
  const u2 = u * u
  const u3 = u2 * u
  return ys[i] * (2 * u3 - 3 * u2 + 1) + h * tangente(i) * (u3 - 2 * u2 + u) + ys[i + 1] * (3 * u2 - 2 * u3) + h * tangente(i + 1) * (u3 - u2)
}

/** articulação do meio (cotovelo, joelho) entre a e b, com ossos de comprimento l, dobrando para o lado de `para` */
function dobra(a: V3, b: V3, l: number, para: V3): V3 {
  const d = b.map((v, i) => v - a[i])
  const dist = Math.hypot(...d) || 1
  const u = d.map((v) => v / dist)
  const alt = Math.sqrt(Math.max(0, l * l - (dist * dist) / 4))
  const k = para.reduce((s, v, i) => s + v * u[i], 0)
  const perp = para.map((v, i) => v - k * u[i])
  const n = Math.hypot(...perp) || 1
  return a.map((v, i) => v + d[i] / 2 + (perp[i] / n) * alt) as V3
}

export type Corpo = Record<'cabeca' | 'nariz' | 'pescoco' | 'quadril' | 'ombroE' | 'cotoveloE' | 'maoE' | 'cotoveloD' | 'quadrilE' | 'quadrilD' | 'joelhoE' | 'joelhoD' | 'peE' | 'peD' | 'pontaE' | 'pontaD', V3>
export type Pose = { ombro: V3; mao: V3; bolsa: V3; corpo: Corpo }

export function pose(m: Mecanica, tBruto: number): Pose {
  const t = ciclo(tBruto)
  const ts = m.chaves.map((c) => c[0])
  const braco = suave(ts, m.chaves.map((c) => c[1]), t)
  const funda = suave(ts, m.chaves.map((c) => c[2]), t)
  const alcance = suave(ts, m.chaves.map((c) => c[3] ?? 1), t)

  // o corpo todo participa: carrega para trás no giro (−1), descarrega para a frente na soltura (+1) e volta
  const [f0, f1, f2, f3] = m.fases
  const p = suave([0, f0, f1, f2, f3, 1], [0, 0, -1, 0.6, 1, 0], t)
  const passada = suave([0, f0, f1, (f1 + f2) / 2, f3, 1], [0, 0, 0, 1, 1, 0], t)
  const yaw = rad(32 * p)
  const bacia = rad(14 * p)
  const qx = 7 * p
  const qy = 93 - 3 * Math.abs(p)
  const px = 13 * p // ombros à frente do quadril: o tronco inclina
  const py = 145 - 4 * Math.abs(p)

  const ombro: V3 = [px + 20 * Math.sin(yaw), py, 20 * Math.cos(yaw)]
  const [dx, dy] = [ombro[0] - OMBRO3[0], ombro[1] - OMBRO3[1]]
  const mao = soma(soma(OMBRO[m.vista], dir(braco, m.braco)), dir(funda, m.giro))
  const b = soma(mao, dir(funda, m.funda * alcance))
  let mao3: V3
  let bolsa3: V3
  if (m.vista === 'cima') {
    const h = (m.altura ?? 145) + dy
    // alcance < 1: a funda gira inclinada, a bolsa pende abaixo da mão
    const queda = m.funda * Math.sqrt(Math.max(0, 1 - alcance * alcance))
    const inc = rad(m.inclina ?? 0)
    const lado = b[1] - mao[1] // > 0: para o lado do corpo
    mao3 = [mao[0] + dx, h, -mao[1]]
    const corda = [b[0] - mao[0], lado * Math.sin(inc) - queda, -lado * Math.cos(inc)]
    const k = m.funda / Math.hypot(...corda)
    bolsa3 = mao3.map((v, i) => v + corda[i] * k) as V3
  } else {
    // figura 8: a cada volta mão e bolsa passam para o outro lado do corpo, cruzando depressa à frente dele
    const lado = m.oito ? Math.tanh(2.2 * Math.cos(rad((funda + 120) / 2))) : 1
    const zm = m.oito ? 14 + 18 * lado : 28
    const zb = m.oito ? 60 * lado : 34
    // a corda não estica: o que ela anda de lado, perde no plano do giro
    const k = Math.sqrt(m.funda ** 2 - (zb - zm) ** 2) / m.funda
    mao3 = [mao[0] + dx, mao[1] + dy, zm]
    bolsa3 = [mao3[0] + (b[0] - mao[0]) * k, mao3[1] + (b[1] - mao[1]) * k, zb]
  }

  const ombroE: V3 = [px - 20 * Math.sin(yaw), py, -20 * Math.cos(yaw)]
  // braço livre: aponta o alvo enquanto carrega e recolhe quando o outro lança
  // (na figura 8 ele fica para trás, junto ao quadril, fora do caminho da funda)
  const maoE: V3 = m.oito ? [px - 10, py - 46, -20] : [ombroE[0] + 34 - 22 * p, py - 28 - 16 * p, ombroE[2] - 6]
  const quadrilE: V3 = [qx - 10 * Math.sin(bacia), qy, -10 * Math.cos(bacia)]
  const quadrilD: V3 = [qx + 10 * Math.sin(bacia), qy, 10 * Math.cos(bacia)]
  const peE: V3 = [18 + 16 * passada, 5 + 20 * passada * (1 - passada), -13]
  const peD: V3 = [-26 + 3 * Math.max(0, p), 5 + 7 * Math.max(0, p), 14]
  const corpo: Corpo = {
    cabeca: [px + 3, py + 20, 0],
    nariz: [px + 15, py + 18, 0],
    pescoco: [px, py + 2, 0],
    quadril: [qx, qy, 0],
    ombroE,
    cotoveloE: dobra(ombroE, maoE, 28, m.oito ? [-1, 0, 0] : [0, -1, -0.4]),
    maoE,
    cotoveloD: dobra(ombro, mao3, 31, m.vista === 'cima' || m.oito ? [0.3, -0.3, 1] : [-1, -0.3, 0.3]),
    quadrilE,
    quadrilD,
    joelhoE: dobra(quadrilE, peE, 48, [1, 0, 0]),
    joelhoD: dobra(quadrilD, peD, 48, [1, 0, 0]),
    peE,
    peD,
    pontaE: [peE[0] + 15, peE[1] - 5, -14],
    pontaD: [peD[0] + 14, 0, 16],
  }
  return { ombro, mao: mao3, bolsa: bolsa3, corpo }
}

/** depois da soltura a corda solta voa atrás da bolsa, pelo caminho por onde ela passou; vazio enquanto a mão a segura */
export function cordaSolta(m: Mecanica, tBruto: number): V3[] {
  const t = ciclo(tBruto)
  const abre = suave([0, m.soltura, m.soltura + 0.05, 0.93, 1], [0, 0, 1, 1, 0], t)
  let resta = m.funda * abre
  let a = pose(m, t).bolsa
  const pts: V3[] = [a]
  for (let u = t - 0.004; resta > 0 && u >= m.soltura - 0.1; u -= 0.004) {
    const b = pose(m, u).bolsa
    const d = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2])
    const k = d > resta ? resta / d : 1
    pts.push(a.map((v, i) => v + (b[i] - v) * k) as V3)
    resta -= d
    a = b
  }
  return pts.length > 1 ? pts : []
}

/** velocidade da bolsa em cm por unidade de t (derivada numérica) */
export function velocidade(m: Mecanica, t: number): V3 {
  const h = 0.002
  const a = pose(m, t - h).bolsa
  const b = pose(m, t + h).bolsa
  return [0, 1, 2].map((i) => (b[i] - a[i]) / (2 * h)) as V3
}

const G = 4000 // gravidade de mentira, só para a pedra fazer arco na tela
/** pedra depois da soltura: tangente mais queda; null antes da soltura ou já longe */
export function pedra(m: Mecanica, tBruto: number): V3 | null {
  const dt = ciclo(tBruto) - m.soltura
  if (dt < 0 || dt > 0.3) return null
  const [x, y, z] = pose(m, m.soltura).bolsa
  const [vx, vy, vz] = velocidade(m, m.soltura)
  return [x + vx * dt, y + vy * dt - (G * dt * dt) / 2, z + vz * dt]
}
