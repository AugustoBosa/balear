import { num, tr } from '../i18n'
import { BOLSA, PONTA, type Calculo } from '../model/calc'
import { larguraMax } from './fig'

/**
 * Prancha 1: a funda do usuário como peça de acervo.
 * a · vista geral em escala (cotas em bronze), b · bolsa ampliada, c · corte da corda, barra de escala.
 * Todo traço tem pathLength=1 para a animação de desenho (.desenha).
 */
export function PranchaFunda({ c, almas, numero = 1 }: { c: Calculo; almas: number; numero?: number }) {
  const partes = [5, c.ret, BOLSA, c.rel, PONTA]
  const total = partes.reduce((a, b) => a + b)
  const x0 = 40
  const k = 680 / total
  let x = x0
  const [xl, xr, xp, xs, xe] = partes.map((p) => (x += p * k))
  const y = 120
  const pontas = Math.min(c.pontas, 16)
  const raioFio = pontas > 8 ? 10 : 14
  const anel = pontas > 8 ? 34 : 26
  const P = { pathLength: 1 }
  return (
    <figure className="prancha">
      <span className="prancha-num mono">{tr('Prancha {n}', 'Plate {n}', { n: numero })}</span>
      <svg className="desenha" viewBox="0 0 760 440" style={{ maxWidth: larguraMax('0 0 760 440') }} role="img" aria-label={tr('Desenho técnico da sua funda: vista geral com medidas, bolsa e corte da corda', 'Technical drawing of your sling: general view with measurements, pouch and cord cross-section')}>
        <text x={40} y={40} fontSize={17} fill="var(--tinta-2)">{tr('a · vista geral', 'a · general view')}</text>
        <g fill="none" stroke="var(--tinta)" strokeWidth={1.4}>
          <ellipse {...P} cx={x0 + (xl - x0) / 2} cy={y} rx={Math.max(10, (xl - x0) / 2)} ry={9} />
          <path {...P} d={`M${xl} ${y}H${xr}M${xl} ${y + 3}H${xr}`} />
          <path {...P} d={`M${xr} ${y}C${xr + 8} ${y - 22} ${xp - 8} ${y - 22} ${xp} ${y}C${xp - 8} ${y + 22} ${xr + 8} ${y + 22} ${xr} ${y}Z`} />
          <path {...P} d={`M${xp} ${y}H${xs}M${xp} ${y + 3}H${xs - 60}`} />
          <circle {...P} cx={xs} cy={y + 1} r={4} fill="var(--tinta)" />
          <path {...P} d={`M${xs + 4} ${y}l${xe - xs - 4} -6M${xs + 4} ${y}l${xe - xs - 2} 0M${xs + 4} ${y}l${xe - xs - 4} 6`} strokeWidth={0.8} />
        </g>
        <g stroke="var(--bronze)" strokeWidth={1} fill="none">
          <path {...P} d={`M${xl} 160V172M${xl} 166H${xr}M${xr} 160V172M${xp} 160V172M${xp} 166H${xs}M${xs} 160V172M${xs} 166H${xe}M${xe} 160V172`} />
        </g>
        <g fontSize={17} fill="var(--bronze)" textAnchor="middle">
          <text x={(xl + xr) / 2} y={190}>{c.ret} cm</text>
          <text x={(xr + xp) / 2} y={150}>{BOLSA}</text>
          <text x={(xp + xs) / 2} y={190}>{c.rel} cm</text>
          <text x={(xs + xe) / 2} y={190}>{PONTA}</text>
        </g>

        <text x={40} y={258} fontSize={17} fill="var(--tinta-2)">{tr('b · bolsa fendida (ampliada)', 'b · split pouch (enlarged)')}</text>
        <g transform="translate(40 290)" fill="none" stroke="var(--tinta)" strokeWidth={1.4}>
          <path {...P} d="M0 60 C60 0 220 0 280 60 C220 120 60 120 0 60Z" />
          <path {...P} d="M0 60 C60 24 220 24 280 60M0 60 C60 96 220 96 280 60" strokeWidth={0.7} />
          <circle {...P} cx={140} cy={60} r={30} fill="var(--bronze-claro)" />
        </g>

        <text x={430} y={258} fontSize={17} fill="var(--tinta-2)">
          {almas
            ? tr('c · corte: {n} pontas + {a} de alma', 'c · section: {n} ends + {a} core', { n: c.pontas, a: almas })
            : tr('c · corte: {n} pontas', 'c · section: {n} ends', { n: c.pontas })}
        </text>
        <g transform="translate(560 355)" stroke="var(--tinta)" strokeWidth={1.2}>
          <circle {...P} r={anel + raioFio + 8} fill="none" strokeDasharray="3 4" />
          {Array.from({ length: pontas }, (_, i) => {
            const a = (i / pontas) * Math.PI * 2
            return <circle key={i} {...P} cx={Math.cos(a) * anel} cy={Math.sin(a) * anel} r={raioFio} fill="var(--fundo)" />
          })}
          {almas > 0 && <circle {...P} r={anel - raioFio - 2} fill="var(--bronze)" />}
        </g>

        <g transform={`translate(${720 - 10 * k} 425)`} stroke="var(--tinta)">
          <path {...P} d={`M0 0H${10 * k}M0 -4V4M${5 * k} -3V3M${10 * k} -4V4`} fill="none" />
          <text x={5 * k} y={-9} fontSize={15} textAnchor="middle" stroke="none" fill="var(--tinta-2)">
            10 cm (a)
          </text>
        </g>
      </svg>
      <figcaption className="mono">
        <span>{tr('Total do laço à ponta {t} cm · espessura {mm} mm', 'Loop to tip {t} cm · thickness {mm} mm', { t: total, mm: num(c.mm, 1) })}</span>
        <span>{tr('b e c sem escala', 'b and c not to scale')}</span>
      </figcaption>
    </figure>
  )
}
