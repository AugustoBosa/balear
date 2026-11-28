// Persistência sem backend: tudo no localStorage do navegador.
import { MATERIAIS, PERSONALIZADO } from './model/materiais'
import type { TamanhoId } from './model/tamanhos'

export type Tranca = 3 | 4 | 8
export type Estado = {
  altura: number
  materialId: string
  /** só usado no material personalizado */
  diametroMm: number
  roloM: number
  tamanho: TamanhoId
  tranca: Tranca
  camadas: 1 | 2 | 3
  almas: 0 | 2 | 4
}

export const PADRAO: Estado = { altura: 175, materialId: 'rami', diametroMm: 1.1, roloM: 30, tamanho: 'media', tranca: 4, camadas: 2, almas: 2 }

const ESTADO = 'sling.estado'
const CHECK = 'sling.checklist'
const TEMA = 'sling.tema'

// localStorage pode falhar (aba anônima, cota cheia): o app segue funcionando sem salvar.
function ler(k: string): unknown {
  try {
    const s = localStorage.getItem(k)
    return s ? JSON.parse(s) : undefined
  } catch {
    return undefined
  }
}
function gravar(k: string, v: unknown): boolean {
  try {
    localStorage.setItem(k, JSON.stringify(v))
    return true
  } catch {
    return false
  }
}

const entre = (v: unknown, min: number, max: number) => typeof v === 'number' && Number.isFinite(v) && v >= min && v <= max
const um = <T,>(v: unknown, ok: readonly T[]) => ok.includes(v as T)

/** Aceita dado salvo por versão antiga ou corrompido: campo inválido volta ao padrão. */
export function validarEstado(x: unknown): Estado {
  const o = (x && typeof x === 'object' ? x : {}) as Record<string, unknown>
  const materialOk = um(o.materialId, [...MATERIAIS.map((m) => m.id), PERSONALIZADO])
  return {
    altura: entre(o.altura, 120, 215) ? (o.altura as number) : PADRAO.altura,
    materialId: materialOk ? (o.materialId as string) : PADRAO.materialId,
    diametroMm: entre(o.diametroMm, 0.3, 8) ? (o.diametroMm as number) : PADRAO.diametroMm,
    roloM: entre(o.roloM, 1, 1000) ? (o.roloM as number) : PADRAO.roloM,
    tamanho: um(o.tamanho, ['curta', 'media', 'longa'] as const) ? (o.tamanho as TamanhoId) : PADRAO.tamanho,
    tranca: um(o.tranca, [3, 4, 8] as const) ? (o.tranca as Tranca) : PADRAO.tranca,
    camadas: um(o.camadas, [1, 2, 3] as const) ? (o.camadas as Estado['camadas']) : PADRAO.camadas,
    almas: um(o.almas, [0, 2, 4] as const) ? (o.almas as Estado['almas']) : PADRAO.almas,
  }
}

export const carregarEstado = () => validarEstado(ler(ESTADO))
export const salvarEstado = (e: Estado) => gravar(ESTADO, e)

export function carregarChecklist(): string[] {
  const v = ler(CHECK)
  return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []
}
export const salvarChecklist = (ids: string[]) => gravar(CHECK, ids)

export function carregarTema(): 'claro' | 'escuro' | undefined {
  const v = ler(TEMA)
  return v === 'claro' || v === 'escuro' ? v : undefined
}
export const salvarTema = (t: 'claro' | 'escuro') => gravar(TEMA, t)
