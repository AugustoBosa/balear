import { afterEach, expect, test, vi } from 'vitest'
import { PADRAO, carregarChecklist, carregarEstado, salvarChecklist, salvarEstado, validarEstado } from './store'

afterEach(() => vi.unstubAllGlobals())

const memoria = () => {
  const m = new Map<string, string>()
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }
}

test('salva e carrega estado e checklist', () => {
  vi.stubGlobal('localStorage', memoria())
  const e = { ...PADRAO, altura: 160, materialId: 'nylon', tamanho: 'longa' as const }
  expect(salvarEstado(e)).toBe(true)
  expect(carregarEstado()).toEqual(e)
  salvarChecklist(['cortar', 'laco'])
  expect(carregarChecklist()).toEqual(['cortar', 'laco'])
})

test('storage quebrado: segue com o padrão, sem lançar erro', () => {
  vi.stubGlobal('localStorage', { getItem: () => { throw new Error('x') }, setItem: () => { throw new Error('x') } })
  expect(carregarEstado()).toEqual(PADRAO)
  expect(salvarEstado(PADRAO)).toBe(false)
  expect(carregarChecklist()).toEqual([])
})

test('campo inválido volta ao padrão, o resto fica', () => {
  expect(validarEstado({ altura: 999, materialId: 'ouro', tranca: 8, almas: 4 })).toEqual({ ...PADRAO, tranca: 8, almas: 4 })
  expect(validarEstado('lixo')).toEqual(PADRAO)
})
