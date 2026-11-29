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

test('física: tabela inválida volta ao padrão; projétil quebrado é descartado', async () => {
  const { validarFisica, FISICA_PADRAO } = await import('./store')
  expect(validarFisica(null)).toEqual(FISICA_PADRAO)
  const f = validarFisica({ projeteis: [{ id: 'x', nome: 'X', grupo: 'arma', massaG: 10, velocidade: 300, diametroMm: 9, cd: 0.3 }, { id: 'ruim', nome: 'R', massaG: -1 }], angulo: 200 })
  expect(f.projeteis.map((p) => p.id)).toEqual(['x'])
  expect(f.angulo).toBe(FISICA_PADRAO.angulo)
})

test('física: nome de projétil padrão não renomeado segue o idioma', async () => {
  const { validarFisica } = await import('./store')
  const f = validarFisica({ projeteis: [{ id: 'pedra', nome: '', grupo: 'funda', massaG: 60, velocidade: 35, diametroMm: 35, cd: 0.47 }] })
  expect(f.projeteis[0].nome).toBe('Pedra de funda')
})
