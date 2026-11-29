import { expect, test } from 'vitest'
import { G, PRESETS, alcance, energia, energiaPorArea, momento, tempoAte, trajetoria, velocidadeFunda, type Projetil } from './fisica'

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
  expect(tempoAte({ ...pedra, velocidade: 50 }, 50, false)).toBeCloseTo(1, 1) // amostras a cada 10 ms
})
