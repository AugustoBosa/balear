import { expect, test } from 'vitest'

test('detecta idioma: salvo > navegador (só prefixo) > inglês com destaque', async () => {
  const { detectar } = await import('./i18n')
  expect(detectar('en', ['pt-BR'])).toEqual({ idioma: 'en', naoSuportado: false })
  expect(detectar('xx', ['pt-PT', 'en'])).toEqual({ idioma: 'pt', naoSuportado: false })
  expect(detectar(null, ['ja', 'en-GB'])).toEqual({ idioma: 'en', naoSuportado: false })
  expect(detectar(null, ['ja'])).toEqual({ idioma: 'en', naoSuportado: true })
})

test('toda frase tr() tem pt e en; catálogos (quando existirem) cobrem tudo e mantêm os marcadores', async () => {
  const { CATALOGOS, IDIOMAS } = await import('./i18n')
  // @ts-expect-error script .mjs sem tipos
  const { pares } = await import('../scripts/tr-scan.mjs')
  const dir = new URL('.', import.meta.url).pathname.replace(/^\/(\w:)/, '$1')
  const achados = pares(dir) as { pt: string; en: string }[]
  expect(achados.length).toBeGreaterThan(200)
  const marcadores = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join()
  for (const a of achados) {
    expect(a.pt.trim(), a.en).not.toBe('')
    expect(marcadores(a.pt), a.en).toBe(marcadores(a.en))
  }
  const todas = achados.map((a) => a.en)
  for (const { codigo } of IDIOMAS.filter((i) => i.codigo !== 'pt' && i.codigo !== 'en')) {
    const cat = (CATALOGOS as Record<string, Record<string, string>>)[codigo]
    expect(todas.filter((k) => !(k in cat)), `${codigo}: faltam`).toEqual([])
    expect(Object.keys(cat).filter((k) => !todas.includes(k)), `${codigo}: sobram`).toEqual([])
    for (const [k, v] of Object.entries(cat)) expect(marcadores(v), `${codigo}: ${k}`).toBe(marcadores(k))
  }
})
