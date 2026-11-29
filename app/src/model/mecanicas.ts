// Mecânicas de arremesso como funções de fase t ∈ [0,1) → pose. A animação e as pranchas saem do mesmo modelo.
// ponytail: cinemática 2D esquemática (braço reto, chaves com interpolação linear), não biomecânica.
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
  { id: 'oito', vista: 'lado', braco: 50, funda: 65, giro: 8, soltura: 0.62, fases: [0.06, 0.4, 0.62, 0.8], // 4 voltas (não 3) para a bolsa voltar ao lado de cá e o ciclo fechar
    chaves: [...RASTEIRO.slice(0, 5).map(([t, b, f]): Chave => [t, b + 25, f]), [0.76, -5, 960], [0.9, -45, 1260], [1, -55, 1345]],
    oito: true },
  {
    id: 'lateral',
    vista: 'cima',
    altura: 125,
    braco: 52,
    funda: 65,
    giro: 6,
    soltura: 0.62,
    fases: [0.06, 0.4, 0.62, 0.8],
    // anti-horário visto de cima: a bolsa passa pela direita indo para a frente (−90°)
    chaves: [
      [0, -80, -180, 0.3],
      [0.12, -80, -180, 0.3],
      [0.25, -65, -20, 0.9],
      [0.4, -60, 220, 1],
      [0.52, -60, 430, 1],
      [0.62, -50, 630, 1],
      [0.74, -20, 820, 1],
      [0.88, -60, 900, 0.4],
      [1, -80, 900, 0.3],
    ],
  },
  {
    id: 'helicoptero',
    vista: 'cima',
    altura: 205,
    braco: 18,
    funda: 70,
    giro: 8,
    soltura: 0.7,
    fases: [0.05, 0.45, 0.7, 0.82],
    chaves: [
      [0, 60, -180, 0.3],
      [0.1, 60, -180, 0.3],
      [0.22, 60, 0, 1],
      [0.36, 60, 270, 1],
      [0.48, 60, 540, 1],
      [0.6, 60, 780, 1],
      [0.7, 60, 990, 1],
      [0.8, 60, 1170, 1],
      [0.9, 60, 1260, 0.4],
      [1, 60, 1260, 0.3],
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

function interpolar(chaves: Chave[], t: number) {
  let i = 0
  while (i < chaves.length - 2 && chaves[i + 1][0] <= t) i++
  const [t0, b0, f0, a0 = 1] = chaves[i]
  const [t1, b1, f1, a1 = 1] = chaves[i + 1]
  const u = t1 > t0 ? Math.min(1, Math.max(0, (t - t0) / (t1 - t0))) : 0
  return { braco: b0 + (b1 - b0) * u, funda: f0 + (f1 - f0) * u, alcance: a0 + (a1 - a0) * u }
}

export type Pose = { ombro: V3; mao: V3; bolsa: V3 }

export function pose(m: Mecanica, tBruto: number): Pose {
  const { braco, funda, alcance } = interpolar(m.chaves, ciclo(tBruto))
  const mao = soma(soma(OMBRO[m.vista], dir(braco, m.braco)), dir(funda, m.giro))
  const b = soma(mao, dir(funda, m.funda * alcance))
  if (m.vista === 'cima') {
    const h = m.altura ?? 145
    // alcance < 1: a funda gira inclinada, a bolsa pende abaixo da mão
    const queda = m.funda * Math.sqrt(Math.max(0, 1 - alcance * alcance))
    return { ombro: OMBRO3, mao: [mao[0], h, -mao[1]], bolsa: [b[0], h - queda, -b[1]] }
  }
  // figura 8: a cada volta a bolsa passa para o outro lado do corpo
  const lado = m.oito ? Math.cos(rad((funda + 95) / 2)) : 1
  return { ombro: OMBRO3, mao: [mao[0], mao[1], m.oito ? 6 + 8 * lado : 22], bolsa: [b[0], b[1], m.oito ? 32 * lado : 24] }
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
