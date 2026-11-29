import { useId } from 'react'

// Faixa (band): padrão de trança andina em degraus, gerado de uma grade de células.
// Cada célula é um "ponto" da trança (losango); a cor vem de anéis |dx|+|dy| em volta do centro do motivo.
export type Motivo = 'losango' | 'zigue' | 'olho'

export const TINTAS = {
  cochinilla: 'var(--cochinilla)',
  qolle: 'var(--qolle)',
  chilca: 'var(--chilca)',
  anil: 'var(--anil)',
  lana: 'var(--lana-fixa)',
  alpaca: 'var(--alpaca-fixa)',
  pardo: 'var(--pardo)',
}
export type Tinta = keyof typeof TINTAS

export const CORES_PADRAO: Tinta[] = ['alpaca', 'cochinilla', 'lana', 'qolle', 'chilca', 'lana']

/** índice de cor de cada célula (col, lin) de um motivo de `n` linhas */
export function corCelula(motivo: Motivo, col: number, lin: number, n: number, nCores: number): number {
  const meio = (n - 1) / 2
  const dy = Math.abs(lin - meio)
  if (motivo === 'zigue') {
    const p = n * 2 - 2
    const x = col % p
    return Math.abs(Math.min(x, p - x) - lin) % nCores
  }
  const p = n + 1
  const dx = Math.abs((col % p) - meio - 0.5)
  const d = Math.round(dx + dy)
  if (motivo === 'olho') return d === 0 ? 0 : d === 1 ? 1 : (d % (nCores - 1)) + 1
  return d % nCores
}

/** <pattern> de um período do motivo; use dentro de <defs>. Célula = `celula` px. */
export function PadraoTranca({ id, linhas = 7, motivo = 'losango', cores = CORES_PADRAO, celula = 4, y = 0 }: { id: string; linhas?: number; motivo?: Motivo; cores?: Tinta[]; celula?: number; y?: number }) {
  const c = 10
  const periodo = motivo === 'zigue' ? linhas * 2 - 2 : linhas + 1
  const porCor: string[] = cores.map(() => '')
  for (let col = 0; col < periodo; col++)
    for (let lin = 0; lin < linhas; lin++) {
      const i = corCelula(motivo, col, lin, linhas, cores.length)
      const x = col * c
      const yy = lin * c
      // ponto de trança: losango, como a malha real
      porCor[i] += `M${x} ${yy + c / 2}L${x + c / 2} ${yy}L${x + c} ${yy + c / 2}L${x + c / 2} ${yy + c}Z`
    }
  const s = celula / c
  return (
    <pattern id={id} width={periodo * c} height={linhas * c} patternUnits="userSpaceOnUse" patternTransform={`translate(0 ${y}) scale(${s})`}>
      <rect width={periodo * c} height={linhas * c} fill={TINTAS[cores[0]]} />
      {porCor.map((d, i) => i > 0 && d && <path key={i} d={d} fill={TINTAS[cores[i]]} />)}
    </pattern>
  )
}

/** Faixa horizontal que ocupa a largura toda: costura entre seções, tira do menu. */
export function Faixa({ linhas = 7, motivo = 'losango', cores = CORES_PADRAO, celula = 4, className }: { linhas?: number; motivo?: Motivo; cores?: Tinta[]; celula?: number; className?: string }) {
  const id = 'f' + useId().replace(/:/g, '')
  return (
    <svg className={className} style={{ display: 'block', width: '100%', height: linhas * celula }} aria-hidden="true">
      <defs>
        <PadraoTranca id={id} linhas={linhas} motivo={motivo} cores={cores} celula={celula} />
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}
