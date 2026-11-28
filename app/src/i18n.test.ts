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
  const { arquivos, varrer } = await import('../scripts/tr-scan.mjs')
  const { readFileSync } = await import('node:fs')
  const dir = new URL('.', import.meta.url).pathname.replace(/^\/(\w:)/, '$1')
  const achados = (arquivos(dir) as string[]).flatMap((f) => varrer(readFileSync(f, 'utf8')) as { pt: { bruto: string }; en: { bruto: string } }[])
  expect(achados.length).toBeGreaterThan(50)
  const marcadores = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join()
  for (const a of achados) {
    expect(a.pt.bruto.trim(), a.en.bruto).not.toBe('')
    expect(marcadores(a.pt.bruto), a.en.bruto).toBe(marcadores(a.en.bruto))
  }
  const todas = achados.map((a) => a.en.bruto)
  for (const { codigo } of IDIOMAS.filter((i) => i.codigo !== 'pt' && i.codigo !== 'en')) {
    const cat = CATALOGOS[codigo]!
    expect(todas.filter((k) => !(k in cat)), `${codigo}: faltam`).toEqual([])
    for (const [k, v] of Object.entries(cat)) expect(marcadores(v), `${codigo}: ${k}`).toBe(marcadores(k))
  }
})
