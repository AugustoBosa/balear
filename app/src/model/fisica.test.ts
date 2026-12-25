import { expect, test } from 'vitest'
import { G, PRESETS, alcance, energia, energiaPorArea, momento, posicaoEm, tempoAte, trajetoria, velocidadeFunda, type Projetil } from './fisica'

const pedra = PRESETS.find((p) => p.id === 'pedra')!

test('energia, momento e energia por área conferem à mão', () => {
  expect(energia({ massaG: 60, velocidade: 35 })).toBeCloseTo(36.75)
  expect(momento({ massaG: 60, velocidade: 35 })).toBeCloseTo(2.1)
  // 9 mm: 518 J numa seção de 0,636 cm²
  expect(energiaPorArea({ massaG: 8, velocidade: 360, diametroMm: 9 })).toBeCloseTo(518.4 / 0.63617, 1)
})

test('sem ar e saindo do chão, o alcance bate com v²·sen(2θ)/g', () => {
  for (const ang of [15, 30, 45, 60]) {
    const esperado = (pedra.velocidade ** 2 * Math.sin((2 * ang * Math.PI) / 180)) / G
    expect(alcance(trajetoria(pedra, ang, 0, false))).toBeCloseTo(esperado, 0)
  }
})

test('o ar encurta o alcance; projétil leve e largo perde mais', () => {
  const semAr = alcance(trajetoria(pedra, 45, 0, false))
  const comAr = alcance(trajetoria(pedra, 45, 0, true))
  expect(comAr).toBeLessThan(semAr)
  const bola: Projetil = { ...pedra, massaG: 10, diametroMm: 60 }
  expect(alcance(trajetoria(bola, 45, 0, true)) / alcance(trajetoria(bola, 45, 0, false))).toBeLessThan(comAr / semAr)
})

test('v = 2πrf e tempo de voo em linha reta', () => {
  expect(velocidadeFunda(1, 1)).toBeCloseTo(2 * Math.PI)
  expect(tempoAte({ ...pedra, velocidade: 50 }, 50, false)).toBeCloseTo(1, 3)
})

test('posição no tempo começa na saída, termina na queda e desacelera com o ar', () => {
  const pts = trajetoria(pedra, 35, 1.7, true)
  const fim = pts[pts.length - 1]
  expect(posicaoEm(pts, 0)).toMatchObject({ x: 0, y: 1.7 })
  expect(posicaoEm(pts, fim.t + 1)).toBe(fim)
  expect(posicaoEm(pts, fim.t / 2).x).toBeGreaterThan(fim.x / 2)
})

test('casos extremos da tabela: projétil muito leve não volta para trás; voo longo vai até a queda', () => {
  const pena = trajetoria({ ...pedra, massaG: 0.1, velocidade: 50, diametroMm: 100, cd: 1 }, 45, 1.7)
  expect(alcance(pena)).toBeGreaterThan(0)
  expect(alcance(pena)).toBeLessThan(1)
  const fuzil = { ...pedra, velocidade: 900 }
  expect(alcance(trajetoria(fuzil, 45, 0, false)) / (900 ** 2 / G)).toBeCloseTo(1, 5)
  expect(trajetoria({ ...pedra, massaG: 100000, velocidade: 5000, diametroMm: 0.5, cd: 0.01 }, 89, 0).at(-1)!.y).toBe(0)
})
