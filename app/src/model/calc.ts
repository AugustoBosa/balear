import { num, tr } from '../i18n'
import type { Estado, Tranca } from '../store'
import { materialPorId } from './materiais'
import { tamanhoPorId } from './tamanhos'

/** quanto barbante a trança consome por cm de corda pronta */
const CONSUMO: Record<Tranca, number> = { 3: 1.25, 4: 1.35, 8: 1.45 }
export const BOLSA = 12
const RABO = 8
const LACO_TRANCA = 10
export const PONTA = 10
const AFINA = 25
export const ALMA_CM = 22
export const AMARRACAO = 60
const EXTRA_SOLTURA = 8
/** espessura de corda boa para funda, em mm */
const ALVO_MM: [number, number] = [3.5, 5]

/** espessura de uma corda com n barbantes de diâmetro d (empacotamento ~78%) */
export const espessura = (d: number, n: number) => d * Math.sqrt(n / 0.78)

/** tiras da bolsa fendida: cada metade das pontas vira trança chata de 3 ou de 4, ou 2 fios torcidos */
export function tiraBolsa(pontas: number): { fios: 2 | 3 | 4; porFio: number } | null {
  if (pontas % 2) return null
  const n = pontas / 2
  if (n % 3 === 0) return { fios: 3, porFio: n / 3 }
  if (n % 4 === 0) return { fios: 4, porFio: n / 4 }
  if (n === 2) return { fios: 2, porFio: 1 }
  return null
}

const diametroDe = (e: Estado) => materialPorId(e.materialId)?.diametroMm ?? e.diametroMm

type Alerta = { grave: boolean; texto: string }

export function calc(e: Estado) {
  const d = diametroDe(e)
  const braco = Math.round(e.altura * 0.44)
  const ret = Math.round(braco * tamanhoPorId(e.tamanho).fator)
  const rel = ret + EXTRA_SOLTURA
  const L = Math.ceil((RABO + LACO_TRANCA * 1.2 + (ret + BOLSA + rel) * CONSUMO[e.tranca] + PONTA + 10) / 5) * 5
  const pontas = e.tranca * e.camadas
  const pedacosAlma = e.almas * 2
  const totalCm = pontas * L + pedacosAlma * ALMA_CM + AMARRACAO
  const roloCm = e.roloM * 100
  const pontasFinal = e.tranca === 3 ? 3 : 4
  const retiradas = Math.max(0, pontas - pontasFinal)
  const tira = tiraBolsa(pontas)
  const mm = espessura(d, pontas)
  const mmAlma = espessura(d, pontas + e.almas)

  const alertas: Alerta[] = []
  if (totalCm > roloCm)
    alertas.push({
      grave: true,
      texto: tr('Passa do rolo: precisa de {m} m e o rolo tem {r} m. Use menos barbantes por fio, menos alma ou um rolo maior.', 'More than the roll: needs {m} m and the roll has {r} m. Use fewer strings per strand, less core or a bigger roll.', {
        m: num(totalCm / 100, 1),
        r: num(e.roloM),
      }),
    })
  if (!tira)
    alertas.push({
      grave: true,
      texto: tr('A bolsa fendida precisa de um número par de pontas que divida em tiras de 3 ou 4 (agora são {n}). Mude os barbantes por fio.', 'The split pouch needs an even number of ends that splits into bands of 3 or 4 (now {n}). Change the strings per strand.', { n: pontas }),
    })
  if (pontas > 16) alertas.push({ grave: false, texto: tr('Mais de 16 pontas fica difícil de trançar.', 'More than 16 ends is hard to braid.') })
  if (mm < ALVO_MM[0])
    alertas.push({ grave: false, texto: tr('Corda fina ({mm} mm): corta o dedo e gasta rápido. Some barbantes por fio ou use alma.', 'Thin cord ({mm} mm): cuts the finger and wears fast. Add strings per strand or use a core.', { mm: num(mm, 1) }) })
  if (mm > 6) alertas.push({ grave: false, texto: tr('Corda grossa ({mm} mm): pesada e solta mal. Use menos barbantes por fio.', 'Thick cord ({mm} mm): heavy and releases poorly. Use fewer strings per strand.', { mm: num(mm, 1) }) })

  return {
    d,
    ret,
    rel,
    L,
    pontas,
    pedacosAlma,
    totalCm,
    sobraCm: roloCm - totalCm,
    uso: totalCm / roloCm,
    mm,
    mmAlma,
    pontasFinal,
    retiradas,
    passoRetirada: AFINA / (retiradas + 1),
    tira,
    marcaBolsa: 5 + ret,
    alertas,
  }
}

export type Calculo = ReturnType<typeof calc>

/** barbantes por fio sugeridos: sem alerta grave (cabe no rolo, divide a bolsa), com menos avisos e espessura mais perto de 4 mm */
export function sugerirCamadas(e: Estado): 1 | 2 | 3 {
  const opcoes = ([1, 2, 3] as const).map((camadas) => {
    const c = calc({ ...e, camadas })
    return { camadas, grave: c.alertas.some((a) => a.grave), avisos: c.alertas.length, erro: Math.abs(c.mm - 4) }
  })
  return opcoes.sort((a, b) => Number(a.grave) - Number(b.grave) || a.avisos - b.avisos || a.erro - b.erro)[0].camadas
}

/** trocar corda ou trança reaplica a sugestão de barbantes por fio; o usuário pode mudar depois */
export const comSugestao = (e: Estado): Estado => ({ ...e, camadas: sugerirCamadas(e) })
export const comMaterial = (e: Estado, materialId: string) => comSugestao({ ...e, materialId, roloM: materialPorId(materialId)?.roloM ?? e.roloM })
