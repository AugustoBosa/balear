import { num, tr } from '../i18n'
import { AFINA, BOLSA, PONTA, type Calculo } from '../model/calc'
import { CORES } from '../braid/engine'
import { Corda, Cota, T, larguraMax } from './fig'

/** A funda inteira, em escala, com cotas. */
export function Anatomia({ c, almas }: { c: Calculo; almas: number }) {
  const partes = [5, c.ret, BOLSA, c.rel, PONTA]
  const total = partes.reduce((a, b) => a + b)
  const k = 900 / total
  const x0 = 40
  const y = 100
  let x = x0
  const [xl, xr, xp, xs, xe] = partes.map((p) => (x += p * k))
  const grossa = almas ? 11 : 8
  const xAlma = xr - 15 * k
  const xAlma2 = xp + (almas ? 10 + 5 * almas : 0) * k
  const xT = xs - AFINA * k
  const xm = xs + (xe - xs) / 2
  return (
    <svg viewBox="0 0 1000 250" role="img" aria-label={tr('Desenho da funda com medidas', 'Sling drawing with measurements')}>
      <Corda d={`M${xl} ${y} C${x0 - 30} ${y - 40} ${x0 - 30} ${y + 40} ${xl} ${y}`} w={7} />
      <Corda d={`M${xl} ${y}H${almas ? xAlma : xr}`} w={8} />
      {almas > 0 && <Corda d={`M${xAlma} ${y}H${xr}`} w={grossa} />}
      <Corda d={`M${xr} ${y}C${xr + 20} ${y - 50} ${xp - 20} ${y - 50} ${xp} ${y}`} w={6} />
      <Corda d={`M${xr} ${y}C${xr + 20} ${y + 50} ${xp - 20} ${y + 50} ${xp} ${y}`} w={6} />
      <ellipse cx={(xr + xp) / 2} cy={y} rx={Math.min(20, (xp - xr) / 3)} ry={16} fill="var(--muted)" />
      {almas > 0 && <Corda d={`M${xp} ${y}H${xAlma2}`} w={grossa} />}
      <Corda d={`M${xAlma2} ${y}H${xT}`} w={8} />
      {[0, 1, 2, 3, 4].map((i) => (
        <Corda key={i} d={`M${xT + ((xs - xT) * i) / 5} ${y}H${xT + ((xs - xT) * (i + 1)) / 5}`} w={8 - i * 1.1} />
      ))}
      <circle cx={xs} cy={y} r={9} fill="var(--rami-d)" />
      <Corda d={`M${xs + 9} ${y}H${xm}`} w={3} />
      {[-10, -5, 0, 5, 10].map((dy) => (
        <path key={dy} d={`M${xm} ${y}L${xe} ${y + dy}`} stroke="var(--rami)" strokeWidth={1.5} fill="none" />
      ))}
      <T x={x0} y={y - 48} a="start" s={13}>{tr('laço', 'loop')}</T>
      <T x={(xl + xr) / 2} y={y - 22} s={13}>{tr('corda de retenção', 'retention cord')}</T>
      <T x={(xr + xp) / 2} y={y - 52} s={13}>{tr('bolsa', 'pouch')}</T>
      <T x={(xp + xs) / 2} y={y - 22} s={13}>{tr('corda de soltura', 'release cord')}</T>
      <T x={xs} y={y - 44} s={13}>{tr('nó', 'knot')}</T>
      <T x={xe} y={y - 22} a="end" s={13}>{tr('chicote', 'cracker')}</T>
      {almas > 0 && (
        <>
          <path d={`M${xAlma} ${y + 56}V${y + 48}H${xAlma2}V${y + 56}`} stroke="var(--ok)" strokeWidth={2} fill="none" />
          <T x={(xAlma + xAlma2) / 2} y={y + 72} cor="var(--ok)" s={13}>{tr('+ alma (mais grossa)', '+ core (thicker)')}</T>
        </>
      )}
      <path d={`M${xT} ${y + 56}V${y + 48}H${xs}V${y + 56}`} stroke="var(--ok)" strokeWidth={2} fill="none" />
      <T x={(xT + xs) / 2} y={y + 72} cor="var(--ok)" s={13}>{tr('afina 25', 'tapers 25')}</T>
      <Cota x1={xl} x2={xr} y={190} s={14}>{c.ret} cm</Cota>
      <Cota x1={xr} x2={xp} y={190} s={14}>{BOLSA}</Cota>
      <Cota x1={xp} x2={xs} y={190} s={14}>{c.rel} cm</Cota>
      <Cota x1={xs} x2={xe} y={190} s={14}>{PONTA}</Cota>
      <T x={500} y={242} s={13}>
        {tr('total do laço à ponta ≈ {t} cm · espessura ≈ {mm} mm', 'loop to tip ≈ {t} cm · thickness ≈ {mm} mm', { t: total, mm: num(c.mm, 1) })}
      </T>
    </svg>
  )
}

/** Um fio esticado, com as marcas de caneta (fora de escala: o trecho longo vai interrompido). */
export function FioMarcado({ c }: { c: Calculo }) {
  const y = 50
  return (
    <svg viewBox="0 0 440 112" role="img" aria-label={tr('Marcações no fio', 'Marks on the strand')} style={{ maxWidth: larguraMax('0 0 440 112') }}>
      <path d={`M20 ${y}H300M316 ${y}H420`} stroke="var(--rami)" strokeWidth={5} strokeLinecap="round" />
      <path d={`M298 ${y + 10}l8 -20M310 ${y + 10}l8 -20`} stroke="var(--muted)" strokeWidth={1.5} />
      {([[20, '0'], [110, tr('8 rabo', '8 tail')], [220, tr('18 laço', '18 loop')]] as const).map(([x, txt]) => (
        <g key={x}>
          <path d={`M${x} ${y - 12}V${y + 12}`} stroke="var(--mark)" strokeWidth={2} />
          <T x={x} y={y - 20} a={x > 20 ? 'middle' : 'start'} cor="var(--mark)" s={15}>{txt}</T>
        </g>
      ))}
      <T x={420} y={y - 20} a="end" cor="var(--mark)" s={15}>{c.L} cm</T>
      <Cota x1={220} x2={420} y={78} s={15} />
      <T x={420} y={102} a="end" cor="var(--mark)" s={15}>
        {tr('{n} cm vão para trança + ponta', '{n} cm go into braid + tip', { n: c.L - 18 })}
      </T>
    </svg>
  )
}

/** Escada do afinamento: quantas pontas em cada trecho dos últimos 25 cm. */
export function Escada({ c }: { c: Calculo }) {
  const degraus = c.retiradas + 1
  const x0 = 10
  const x1 = 370
  const w = (x1 - x0) / degraus
  const s = Math.min(17, w * 0.75)
  return (
    <svg viewBox="0 0 440 190" role="img" aria-label={tr('Escada de afinamento', 'Taper staircase')} style={{ maxWidth: larguraMax('0 0 440 190') }}>
      {Array.from({ length: degraus }, (_, i) => {
        const n = c.pontas - i
        const h = 12 + n * 4
        return (
          <g key={i}>
            <rect x={x0 + i * w} y={64 - h / 2} width={w + 0.5} height={h} fill="var(--rami)" opacity={0.95 - (i * 0.4) / degraus} />
            <T x={x0 + i * w + w / 2} y={64 + h / 2 + 18} cor="var(--ink)" s={s}>{n}</T>
          </g>
        )
      })}
      <circle cx={x1 + 9} cy={64} r={9} fill="var(--rami-d)" />
      <T x={x1 + 12} y={92} s={15}>{tr('nó', 'knot')}</T>
      {[-8, -3, 2, 7].map((dy) => (
        <path key={dy} d={`M${x1 + 18} 64L432 ${64 + dy}`} stroke="var(--rami)" strokeWidth={1.5} />
      ))}
      <Cota x1={x0} x2={x1} y={150} />
      <T x={x0} y={176} a="start" cor="var(--mark)" s={15}>{tr('25 cm · número = pontas naquele trecho', '25 cm · number = ends in that stretch')}</T>
    </svg>
  )
}

/** Corte da corda: fios em volta, alma parada no centro (CSS gira os fios). */
export function CorteTransversal({ pontas }: { pontas: number }) {
  const n = Math.min(pontas, 16)
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label={tr('Corte da corda com alma no centro', 'Cord cross-section with core in the center')} style={{ maxWidth: 260, margin: '0 auto' }}>
      <circle cx={100} cy={100} r={70} fill="none" stroke="var(--line)" strokeDasharray="4 4" />
      <g className="spin">
        {Array.from({ length: n }, (_, i) => {
          const a = (i / n) * Math.PI * 2
          // amarelo fica para a alma; o fio amarelo vira creme aqui
          return <circle key={i} cx={100 + Math.cos(a) * 34} cy={100 + Math.sin(a) * 34} r={Math.max(7, 22 - n)} fill={i % 8 === 2 ? '#E8E2D0' : CORES[i % 8]} stroke="rgba(0,0,0,.35)" />
        })}
      </g>
      <g className="coreIn">
        <circle cx={100} cy={100} r={11} fill="var(--alma)" stroke="#1b1407" strokeWidth={1.5} />
      </g>
      <T x={100} y={192} s={11}>{tr('fios em volta, alma no meio', 'strands around, core inside')}</T>
    </svg>
  )
}
