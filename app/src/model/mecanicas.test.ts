import { expect, test } from 'vitest'
import { MECANICAS, cordaSolta, pedra, pose, velocidade, type V3 } from './mecanicas'

test('cada mecânica fecha o ciclo e solta a pedra para a frente', () => {
  for (const m of MECANICAS) {
    const a = pose(m, 0).bolsa
    const b = pose(m, 0.99999).bolsa
    expect(Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), m.id).toBeLessThan(0.5)
    const [vx, vy, vz] = velocidade(m, m.soltura)
    expect(vx, m.id).toBeGreaterThan(0)
    // reta para o alvo: desvio lateral pequeno
    expect(Math.abs(vz / vx), m.id).toBeLessThan(0.3)
    // para a frente, não para baixo: no máximo uns 20° abaixo da horizontal
    expect(vy / vx, m.id).toBeGreaterThan(-0.4)
    expect(pedra(m, m.soltura - 0.01), m.id).toBeNull()
    expect(pedra(m, m.soltura + 0.05)![0], m.id).toBeGreaterThan(pose(m, m.soltura).bolsa[0])
  }
})

test('o corpo se mexe sem saltos, com pés no chão e corda solta só depois da soltura', () => {
  for (const m of MECANICAS) {
    let antes = pose(m, 0).corpo
    for (let i = 1; i <= 500; i++) {
      const { corpo } = pose(m, i / 500)
      for (const k of Object.keys(corpo) as (keyof typeof corpo)[]) {
        const [a, b] = [antes[k], corpo[k]]
        expect(b.every(Number.isFinite), `${m.id} ${k}`).toBe(true)
        // cotovelo do braço que lança é o mais rápido; o resto anda bem menos
        expect(Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), `${m.id} ${k} t=${i / 500}`).toBeLessThan(k === 'cotoveloD' ? 14 : 3)
      }
      expect(Math.min(corpo.pontaE[1], corpo.pontaD[1]), m.id).toBeGreaterThanOrEqual(0)
      antes = corpo
    }
    expect(cordaSolta(m, m.soltura - 0.02), m.id).toEqual([])
    expect(cordaSolta(m, m.soltura + 0.08).length, m.id).toBeGreaterThan(1)
  }
})

/** menor distância entre o segmento pq (amostrado) e o segmento ab */
function distancia(p: V3, q: V3, a: V3, b: V3) {
  const d = b.map((v, k) => v - a[k])
  const l2 = d.reduce((x, v) => x + v * v, 0) || 1
  let menor = Infinity
  for (let i = 0; i <= 24; i++) {
    const s = p.map((v, k) => v + ((q[k] - v) * i) / 24)
    const u = Math.max(0, Math.min(1, d.reduce((x, v, k) => x + v * (s[k] - a[k]), 0) / l2))
    menor = Math.min(menor, Math.hypot(...s.map((v, k) => v - a[k] - u * d[k])))
  }
  return menor
}

test('a funda e o braço não atravessam o corpo, e a corda não estica', () => {
  const erros: Record<string, number> = {}
  const anota = (k: string, d: number) => (erros[k] = Math.min(erros[k] ?? Infinity, Math.round(d * 10) / 10))
  for (const m of MECANICAS) {
    for (let i = 0; i < 400; i++) {
      const t = i / 400
      const { mao, bolsa, ombro, corpo: c } = pose(m, t)
      // [parte, de, até, raio em cm]
      const partes: [string, V3, V3, number][] = [
        ['tronco', c.pescoco, c.quadril, 14],
        ['cabeça', c.cabeca, c.cabeca, 12],
        ['coxa D', c.quadrilD, c.joelhoD, 8],
        ['canela D', c.joelhoD, c.peD, 6],
        ['coxa E', c.quadrilE, c.joelhoE, 8],
        ['canela E', c.joelhoE, c.peE, 6],
        ['braço E', c.ombroE, c.cotoveloE, 5],
        ['antebraço E', c.cotoveloE, c.maoE, 4],
      ]
      const solta = cordaSolta(m, t)
      const fios: [string, V3, V3][] = [['funda', mao, bolsa], ['antebraço D', c.cotoveloD, mao], ...solta.slice(1).map((p, j): [string, V3, V3] => ['corda solta', solta[j], p])]
      for (const [fio, p, q] of fios) {
        for (const [parte, a, b, raio] of partes) {
          const d = distancia(p, q, a, b)
          if (d < raio) anota(`${m.id}: ${fio} × ${parte} (t≈${t.toFixed(1)})`, d)
        }
        if (Math.min(p[1], q[1]) < 0) anota(`${m.id}: ${fio} × chão`, Math.min(p[1], q[1]))
      }
      expect(Math.hypot(...bolsa.map((v, k) => v - mao[k])), `${m.id} corda t=${t}`).toBeLessThan(m.funda + 0.5)
      const braco = Math.hypot(...mao.map((v, k) => v - ombro[k]))
      if (braco > 64) anota(`${m.id}: braço esticado (t≈${t.toFixed(1)})`, braco)
    }
  }
  expect(Object.entries(erros).map(([k, d]) => `${k}: ${d} cm`)).toEqual([])
})
