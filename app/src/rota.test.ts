import { expect, test } from 'vitest'
import { lerHash, link } from './rota'

test('lê rotas e âncoras do hash; rota desconhecida vai ao início', () => {
  expect(lerHash('')).toEqual({ rota: '', ancora: undefined })
  expect(lerHash('#/fisica')).toEqual({ rota: 'fisica', ancora: undefined })
  expect(lerHash('#/guia#calc')).toEqual({ rota: 'guia', ancora: 'calc' })
  expect(lerHash('#/xyz')).toEqual({ rota: '', ancora: undefined })
  expect(lerHash('#/arremesso#overhand')).toEqual({ rota: 'arremesso', ancora: 'overhand' })
  expect(link('guia', 'calc')).toBe('#/guia#calc')
})
