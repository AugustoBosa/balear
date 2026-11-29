import { tr } from '../i18n'

// Física de projéteis: unidades de entrada como o usuário pensa (g, m/s, mm); cálculo em SI.
export type Projetil = {
  id: string
  nome: string
  grupo: 'funda' | 'arco' | 'arma' | 'referencia'
  massaG: number
  velocidade: number
  diametroMm: number
  /** coeficiente de arrasto (esfera ≈ 0,47; projétil de arma ≈ 0,3; flecha com penas ≈ 1,5 sobre a área da haste) */
  cd: number
}

export const G = 9.81
export const RHO_AR = 1.2

export const energia = (p: Pick<Projetil, 'massaG' | 'velocidade'>) => 0.5 * (p.massaG / 1000) * p.velocidade ** 2
export const momento = (p: Pick<Projetil, 'massaG' | 'velocidade'>) => (p.massaG / 1000) * p.velocidade
/** J por cm² da seção frontal */
export const energiaPorArea = (p: Pick<Projetil, 'massaG' | 'velocidade' | 'diametroMm'>) => energia(p) / (Math.PI * (p.diametroMm / 20) ** 2)

/** velocidade da ponta de uma funda girando: v = 2π·r·f */
export const velocidadeFunda = (raioM: number, voltasPorSegundo: number) => 2 * Math.PI * raioM * voltasPorSegundo

// ponytail: valores típicos publicados, arredondados; a página diz que são aproximados e editáveis.
export const PRESETS: Projetil[] = [
  { id: 'pedra', nome: tr('Pedra de funda', 'Sling stone'), grupo: 'funda', massaG: 60, velocidade: 35, diametroMm: 35, cd: 0.47 },
  { id: 'glande', nome: tr('Glande de chumbo', 'Lead sling bullet'), grupo: 'funda', massaG: 30, velocidade: 50, diametroMm: 15, cd: 0.4 },
  { id: 'arco-longo', nome: tr('Flecha de arco longo', 'Longbow arrow'), grupo: 'arco', massaG: 60, velocidade: 50, diametroMm: 11, cd: 1.5 },
  { id: 'composto', nome: tr('Flecha de arco composto', 'Compound bow arrow'), grupo: 'arco', massaG: 25, velocidade: 90, diametroMm: 8, cd: 1.5 },
  { id: 'besta', nome: tr('Virote de besta medieval', 'Medieval crossbow bolt'), grupo: 'arco', massaG: 80, velocidade: 45, diametroMm: 12, cd: 1.2 },
  { id: 'beisebol', nome: tr('Bola de beisebol arremessada', 'Pitched baseball'), grupo: 'referencia', massaG: 145, velocidade: 40, diametroMm: 74, cd: 0.35 },
  { id: '22lr', nome: '.22 LR', grupo: 'arma', massaG: 2.6, velocidade: 330, diametroMm: 5.7, cd: 0.3 },
  { id: '9mm', nome: '9 mm Luger', grupo: 'arma', massaG: 8, velocidade: 360, diametroMm: 9, cd: 0.3 },
  { id: '556', nome: '5,56 × 45 mm', grupo: 'arma', massaG: 4, velocidade: 940, diametroMm: 5.7, cd: 0.25 },
  { id: '762', nome: '7,62 × 39 mm', grupo: 'arma', massaG: 8, velocidade: 715, diametroMm: 7.9, cd: 0.28 },
  { id: '308', nome: '.308 Winchester', grupo: 'arma', massaG: 9.7, velocidade: 850, diametroMm: 7.8, cd: 0.25 },
]

export type Ponto = { x: number; y: number; t: number }

/**
 * Trajetória de (0, altura) com ângulo em graus. Sem arrasto: fórmula fechada amostrada.
 * Com arrasto: arrasto quadrático F = ½ρCdAv², Euler semi-implícito com passo dt.
 * Termina quando toca o chão (y = 0).
 */
export function trajetoria(p: Projetil, anguloGraus: number, alturaM = 1.5, comAr = true, dt = 0.001): Ponto[] {
  const m = p.massaG / 1000
  const a = (anguloGraus * Math.PI) / 180
  const k = comAr ? (0.5 * RHO_AR * p.cd * Math.PI * (p.diametroMm / 2000) ** 2) / m : 0
  let vx = p.velocidade * Math.cos(a)
  let vy = p.velocidade * Math.sin(a)
  let x = 0
  let y = alturaM
  let t = 0
  const pts: Ponto[] = [{ x, y, t }]
  let passo = 0
  while (y >= 0 && t < 120) {
    const v = Math.hypot(vx, vy)
    vx -= k * v * vx * dt
    vy -= (G + k * v * vy) * dt
    x += vx * dt
    y += vy * dt
    t += dt
    if (++passo % 10 === 0 || y < 0) pts.push({ x, y: Math.max(0, y), t })
  }
  return pts
}

export const alcance = (pts: Ponto[]) => pts[pts.length - 1].x
export const alturaMax = (pts: Ponto[]) => Math.max(...pts.map((q) => q.y))

/** tempo para cruzar `distancia` metros em linha reta, com ou sem arrasto */
export function tempoAte(p: Projetil, distancia: number, comAr = true): number {
  const pts = trajetoria(p, 0, 1e6, comAr) // altura enorme: voo reto, sem tocar o chão
  const i = pts.findIndex((q) => q.x >= distancia)
  return i < 0 ? Infinity : pts[i].t
}
