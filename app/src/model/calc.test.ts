import { expect, test } from 'vitest'
import { PADRAO } from '../store'
import { calc, espessura, sugerirCamadas, tiraBolsa } from './calc'

test('padrão (1,75 m, rami, média, 4×2, 2 almas) cabe no rolo de 30 m', () => {
  const c = calc(PADRAO)
  expect(c.ret).toBe(77)
  expect(c.rel).toBe(85)
  expect(c.L).toBe(275)
  expect(c.pontas).toBe(8)
  expect(c.totalCm).toBe(8 * 275 + 4 * 22 + 60)
  expect(c.alertas.filter((a) => a.grave)).toEqual([])
})

test('3 tamanhos: curta < média < longa, soltura sempre +8 cm', () => {
  for (const altura of [150, 175, 200]) {
    const [cur, med, lon] = (['curta', 'media', 'longa'] as const).map((tamanho) => calc({ ...PADRAO, altura, tamanho }))
    expect(cur.ret).toBeLessThan(med.ret)
    expect(med.ret).toBeLessThan(lon.ret)
    for (const c of [cur, med, lon]) expect(c.rel - c.ret).toBe(8)
  }
})

test('rolo curto ou bolsa que não divide geram alerta grave', () => {
  expect(calc({ ...PADRAO, tranca: 8, camadas: 2 }).alertas.some((a) => a.grave)).toBe(true)
  expect(calc({ ...PADRAO, tranca: 3, camadas: 1 }).alertas.some((a) => a.grave && a.texto.includes('bolsa'))).toBe(true)
  expect(calc({ ...PADRAO, roloM: 300, tranca: 8, camadas: 2 }).alertas.some((a) => a.texto.startsWith('Passa do rolo'))).toBe(false)
})

test('material muda a espessura; personalizado usa o diâmetro digitado', () => {
  expect(calc({ ...PADRAO, materialId: 'paracord', tranca: 4, camadas: 1 }).mm).toBeCloseTo(espessura(4, 4))
  expect(calc({ ...PADRAO, materialId: 'personalizado', diametroMm: 2 }).d).toBe(2)
})

test('bolsa: tiras de 2, 3 ou 4; sugestão cabe no rolo, divide a bolsa e mira ~4 mm', () => {
  expect(tiraBolsa(6)).toEqual({ fios: 3, porFio: 1 })
  expect(tiraBolsa(8)).toEqual({ fios: 4, porFio: 1 })
  expect(tiraBolsa(4)).toEqual({ fios: 2, porFio: 1 })
  expect(tiraBolsa(3)).toBeNull()
  expect(sugerirCamadas(PADRAO)).toBe(2) // 4×3 passaria dos 30 m
  expect(sugerirCamadas({ ...PADRAO, materialId: 'paracord', roloM: 30 })).toBe(1)
  expect(sugerirCamadas({ ...PADRAO, tranca: 8 })).toBe(1)
  expect(sugerirCamadas({ ...PADRAO, tranca: 3 })).toBe(2) // 3×1 e 3×3 não dividem a bolsa
  expect(sugerirCamadas({ ...PADRAO, materialId: 'nylon', roloM: 100 })).toBe(2) // 4×1 daria 3,4 mm (fina)
})
