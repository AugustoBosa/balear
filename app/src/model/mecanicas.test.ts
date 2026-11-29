import { expect, test } from 'vitest'
import { MECANICAS, pedra, pose, velocidade } from './mecanicas'

test('cada mecânica fecha o ciclo e solta a pedra para a frente', () => {
  for (const m of MECANICAS) {
    const a = pose(m, 0).bolsa
    const b = pose(m, 0.99999).bolsa
    expect(Math.hypot(a[0] - b[0], a[1] - b[1]), m.id).toBeLessThan(0.5)
    const [vx, vy] = velocidade(m, m.soltura)
    expect(vx, m.id).toBeGreaterThan(0)
    // para a frente, não para baixo: no máximo uns 20° abaixo da horizontal
    expect(vy / vx, m.id).toBeGreaterThan(-0.4)
    expect(pedra(m, m.soltura - 0.01), m.id).toBeNull()
    expect(pedra(m, m.soltura + 0.05)![0], m.id).toBeGreaterThan(pose(m, m.soltura).bolsa[0])
  }
})
