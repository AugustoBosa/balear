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
const RHO_AR = 1.2

export const energia = (p: Pick<Projetil, 'massaG' | 'velocidade'>) => 0.5 * (p.massaG / 1000) * p.velocidade ** 2
export const momento = (p: Pick<Projetil, 'massaG' | 'velocidade'>) => (p.massaG / 1000) * p.velocidade
/** J por cm² da seção frontal */
export const energiaPorArea = (p: Pick<Projetil, 'massaG' | 'velocidade' | 'diametroMm'>) => energia(p) / (Math.PI * (p.diametroMm / 20) ** 2)

/** velocidade da ponta de uma funda girando: v = 2π·r·f */
export const velocidadeFunda = (raioM: number, voltasPorSegundo: number) => 2 * Math.PI * raioM * voltasPorSegundo

// ponytail: valores típicos publicados, arredondados; a página diz que são aproximados e editáveis.
// Só referências da mesma ordem de grandeza da funda; o usuário adiciona outras na tabela.
export const PRESETS: Projetil[] = [
  { id: 'pedra', nome: tr('Pedra de funda', 'Sling stone'), grupo: 'funda', massaG: 60, velocidade: 35, diametroMm: 35, cd: 0.47 },
  { id: 'glande', nome: tr('Glande de chumbo', 'Lead sling bullet'), grupo: 'funda', massaG: 30, velocidade: 50, diametroMm: 15, cd: 0.4 },
  { id: 'arco-longo', nome: tr('Flecha de arco longo', 'Longbow arrow'), grupo: 'arco', massaG: 60, velocidade: 50, diametroMm: 11, cd: 1.5 },
  { id: 'beisebol', nome: tr('Bola de beisebol arremessada', 'Pitched baseball'), grupo: 'referencia', massaG: 145, velocidade: 40, diametroMm: 74, cd: 0.35 },
  { id: '22lr', nome: '.22 LR', grupo: 'arma', massaG: 2.6, velocidade: 330, diametroMm: 5.7, cd: 0.3 },
]

export type Ponto = { x: number; y: number; t: number }

/**
 * Trajetória de (0, altura) com ângulo em graus. Sem arrasto: fórmula fechada, amostrada até a queda.
 * Com arrasto: arrasto quadrático F = ½ρCdAv², em passos de 1 ms com o arrasto implícito (estável até para projétil muito leve).
 * Termina quando toca o chão (y = 0) ou em `limite` segundos.
 */
export function trajetoria(p: Projetil, anguloGraus: number, alturaM = 1.5, comAr = true, limite = 1200): Ponto[] {
  const a = (anguloGraus * Math.PI) / 180
  let vx = p.velocidade * Math.cos(a)
  let vy = p.velocidade * Math.sin(a)
  if (!comAr) {
    const queda = (vy + Math.sqrt(vy * vy + 2 * G * alturaM)) / G
    return Array.from({ length: 401 }, (_, i) => {
      const t = (queda * i) / 400
      return { x: vx * t, y: i === 400 ? 0 : alturaM + vy * t - (G * t * t) / 2, t }
    })
  }
  const k = (0.5 * RHO_AR * p.cd * Math.PI * (p.diametroMm / 2000) ** 2) / (p.massaG / 1000)
  const dt = 0.001
  let x = 0
  let y = alturaM
  let t = 0
  const pts: Ponto[] = [{ x, y, t }]
  let passo = 0
  while (y >= 0 && t < limite) {
    const freio = 1 + k * Math.hypot(vx, vy) * dt
    vx /= freio
    vy = vy / freio - G * dt
    x += vx * dt
    y += vy * dt
    t += dt
    if (++passo % 10 === 0 || y < 0) pts.push({ x, y: Math.max(0, y), t })
  }
  // voo muito longo: menos amostras, ainda igualmente espaçadas
  const cada = Math.max(1, Math.floor(pts.length / 12000))
  return pts.filter((_, i) => i % cada === 0 || i === pts.length - 1)
}

export const alcance = (pts: Ponto[]) => pts[pts.length - 1].x
export const alturaMax = (pts: Ponto[]) => Math.max(...pts.map((q) => q.y))

/** altura enorme: voo reto, sem tocar o chão */
export const vooReto = (p: Projetil, comAr = true) => trajetoria(p, 0, 1e6, comAr, 120)

/** posição no instante t, interpolada entre as amostras (igualmente espaçadas, menos a última) */
export function posicaoEm(pts: Ponto[], t: number): Ponto {
  const fim = pts[pts.length - 1]
  if (t >= fim.t || pts.length < 2) return fim
  const i = Math.min(pts.length - 2, Math.max(0, Math.floor(t / pts[1].t)))
  const [a, b] = [pts[i], pts[i + 1]]
  const u = Math.min(1, Math.max(0, (t - a.t) / (b.t - a.t)))
  return { x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u, t }
}

/** tempo para cruzar `distancia` metros em linha reta, com ou sem arrasto */
export function tempoAte(p: Projetil, distancia: number, comAr = true): number {
  const pts = vooReto(p, comAr)
  const i = pts.findIndex((q) => q.x >= distancia)
  if (i < 0) return Infinity
  const a = pts[i - 1]
  const b = pts[i]
  return a.t + ((b.t - a.t) * (distancia - a.x)) / (b.x - a.x)
}
