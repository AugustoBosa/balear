// Persistência sem backend: tudo no localStorage do navegador.
import { MATERIAIS, PERSONALIZADO } from './model/materiais'
import type { TamanhoId } from './model/tamanhos'
import { PRESETS, type Projetil } from './model/fisica'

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

const ESTADO = 'balear.estado'
const CHECK = 'balear.checklist'
const TEMA = 'balear.tema'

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

// ---------- física: tabela editável de projéteis ----------

export type EstadoFisica = { projeteis: Projetil[]; trajetoria: string[]; angulo: number; altura: number; comAr: boolean }
const FISICA = 'balear.fisica.v2' // v2: lista padrão reduzida
export const FISICA_PADRAO: EstadoFisica = {
  projeteis: PRESETS,
  trajetoria: ['pedra', 'glande', 'arco-longo', 'beisebol'],
  angulo: 35,
  altura: 1.7,
  comAr: true,
}

function validarProjetil(x: unknown): Projetil | null {
  const o = (x && typeof x === 'object' ? x : {}) as Record<string, unknown>
  if (typeof o.id !== 'string' || typeof o.nome !== 'string') return null
  // nome vazio = projétil padrão não renomeado: usa o nome no idioma atual
  const preset = PRESETS.find((p) => p.id === o.id)
  if (!o.nome && !preset) return null
  if (!entre(o.massaG, 0.1, 100000) || !entre(o.velocidade, 0.1, 5000) || !entre(o.diametroMm, 0.5, 1000) || !entre(o.cd, 0.01, 5)) return null
  const grupo = um(o.grupo, ['funda', 'arco', 'arma', 'referencia'] as const) ? (o.grupo as Projetil['grupo']) : 'referencia'
  return { id: o.id, nome: o.nome ? o.nome.slice(0, 60) : preset!.nome, grupo, massaG: o.massaG as number, velocidade: o.velocidade as number, diametroMm: o.diametroMm as number, cd: o.cd as number }
}

export function validarFisica(x: unknown): EstadoFisica {
  const o = (x && typeof x === 'object' ? x : {}) as Record<string, unknown>
  const projeteis = Array.isArray(o.projeteis) ? o.projeteis.map(validarProjetil).filter((p): p is Projetil => !!p) : []
  return {
    projeteis: projeteis.length ? projeteis : FISICA_PADRAO.projeteis,
    trajetoria: Array.isArray(o.trajetoria) ? o.trajetoria.filter((s): s is string => typeof s === 'string') : FISICA_PADRAO.trajetoria,
    angulo: entre(o.angulo, 0, 89) ? (o.angulo as number) : FISICA_PADRAO.angulo,
    altura: entre(o.altura, 0, 10) ? (o.altura as number) : FISICA_PADRAO.altura,
    comAr: typeof o.comAr === 'boolean' ? o.comAr : true,
  }
}
export const carregarFisica = () => validarFisica(ler(FISICA))
export const salvarFisica = (f: EstadoFisica) =>
  gravar(FISICA, { ...f, projeteis: f.projeteis.map((p) => (PRESETS.some((q) => q.id === p.id && q.nome === p.nome) ? { ...p, nome: '' } : p)) })
