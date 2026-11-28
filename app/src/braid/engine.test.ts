import { expect, test } from 'vitest'
import { FIOS, LADO_INICIAL, aplicar, gerar, passo, type TipoTranca } from './engine'

test('todo passo é uma permutação dos fios', () => {
  for (const tipo of ['3', '4', '8', 'f4'] as TipoTranca[]) {
    const n = FIOS[tipo]
    let ordem = [...Array(n).keys()]
    let lado = LADO_INICIAL[tipo]
    for (let i = 0; i < 20; i++) {
      ordem = aplicar(ordem, passo(tipo, lado))
      expect([...ordem].sort()).toEqual([...Array(n).keys()])
      lado = lado === 'R' ? 'L' : 'R'
    }
  }
})

test('trança de 3 volta à ordem inicial em 6 passos', () => {
  let ordem = [0, 1, 2]
  let lado: 'R' | 'L' = 'R'
  for (let i = 0; i < 6; i++) {
    ordem = aplicar(ordem, passo('3', lado))
    lado = lado === 'R' ? 'L' : 'R'
  }
  expect(ordem).toEqual([0, 1, 2])
})

test('gerar: uma linha por passo, fios passivos + pedaços do fio ativo', () => {
  const l = gerar('4', 5)
  expect(l).toHaveLength(5)
  expect(l[0].segs.filter((s) => s.camada === 'm')).toHaveLength(3)
  expect(l[0].segs.some((s) => s.camada === 'b')).toBe(true)
})
