import { num, tr } from '../i18n'
import { BOLSA, PONTA, type Calculo } from '../model/calc'

/**
 * Prancha 1: a funda do usuário como peça de acervo.
 * a · vista geral em escala (cotas em bronze), b · bolsa ampliada, c · corte da corda, barra de escala.
 * Todo traço tem pathLength=1 para a animação de desenho (.desenha).
 */
export function PranchaFunda({ c, almas, numero = 1 }: { c: Calculo; almas: number; numero?: number }) {
  const partes = [5, c.ret, BOLSA, c.rel, PONTA]
  const total = partes.reduce((a, b) => a + b)
  const x0 = 14
  const k = 412 / total
  let x = x0
  const [xl, xr, xp, xs, xe] = partes.map((p) => (x += p * k))
  const y = 34
  const pontas = Math.min(c.pontas, 16)
  const raioFio = pontas > 8 ? 10 : 14
  const anel = pontas > 8 ? 34 : 26
  const raio = anel + raioFio + 8
  const P = { pathLength: 1 }
  return (
    <figure className="prancha prancha-funda">
      <span className="prancha-num mono">{tr('Prancha {n}', 'Plate {n}', { n: numero })}</span>
      <div>
        <p className="mono muted">{tr('a · vista geral', 'a · general view')}</p>
        <svg className="desenha" viewBox="0 0 440 118" style={{ width: '100%', maxWidth: 820 }} role="img" aria-label={tr('Desenho técnico da sua funda: vista geral com medidas, bolsa e corte da corda', 'Technical drawing of your sling: general view with measurements, pouch and cord cross-section')}>
          <g fill="none" stroke="var(--tinta)" strokeWidth={1}>
            <ellipse {...P} cx={x0 + (xl - x0) / 2} cy={y} rx={(xl - x0) / 2} ry={5} />
            <path {...P} d={`M${xl} ${y - 1}H${xr}M${xl} ${y + 1}H${xr}`} />
            <path {...P} d={`M${xr} ${y}C${xr + 5} ${y - 14} ${xp - 5} ${y - 14} ${xp} ${y}C${xp - 5} ${y + 14} ${xr + 5} ${y + 14} ${xr} ${y}Z`} />
            <path {...P} d={`M${xp} ${y - 1}H${xs}M${xp} ${y + 1}H${xs - 25 * k}`} />
            <circle {...P} cx={xs} cy={y} r={2.5} fill="var(--tinta)" />
            <path {...P} d={`M${xs + 2} ${y}L${xe} ${y - 4}M${xs + 2} ${y}H${xe}M${xs + 2} ${y}L${xe} ${y + 4}`} strokeWidth={0.6} />
          </g>
          <path {...P} stroke="var(--bronze)" strokeWidth={0.8} fill="none" d={`M${xl} 56V64M${xl} 60H${xr}M${xr} 56V64M${xr} 60H${xp}M${xp} 56V64M${xp} 60H${xs}M${xs} 56V64M${xs} 60H${xe}M${xe} 56V64`} />
          <g fontSize={13} fill="var(--bronze)" textAnchor="middle">
            <text x={(xl + xr) / 2} y={78}>{c.ret} cm</text>
            <text x={(xr + xp) / 2} y={78}>{BOLSA}</text>
            <text x={(xp + xs) / 2} y={78}>{c.rel} cm</text>
            <text x={(xs + xe) / 2} y={78}>{PONTA}</text>
          </g>
          <path {...P} d={`M${x0} 104H${x0 + 10 * k}M${x0} 100V108M${x0 + 10 * k} 100V108`} stroke="var(--tinta)" strokeWidth={0.8} fill="none" />
          <text x={x0 + 10 * k + 8} y={109} fontSize={13} fill="var(--tinta-2)">10 cm (a)</text>
        </svg>
      </div>
      <div className="prancha-detalhes">
        <div>
          <p className="mono muted">{tr('b · bolsa fendida (ampliada)', 'b · split pouch (enlarged)')}</p>
          <svg className="desenha" viewBox="-2 0 284 120" style={{ width: '100%', maxWidth: 460 }} aria-hidden="true">
            <g fill="none" stroke="var(--tinta)" strokeWidth={1.4}>
              <path {...P} d="M0 60 C60 0 220 0 280 60 C220 120 60 120 0 60Z" />
              <path {...P} d="M0 60 C60 24 220 24 280 60M0 60 C60 96 220 96 280 60" strokeWidth={0.7} />
              <circle {...P} cx={140} cy={60} r={30} fill="var(--bronze-claro)" />
            </g>
          </svg>
        </div>
        <div>
          <p className="mono muted">
            {almas
              ? tr('c · corte: {n} pontas + {a} de alma', 'c · section: {n} ends + {a} core', { n: c.pontas, a: almas })
              : tr('c · corte: {n} pontas', 'c · section: {n} ends', { n: c.pontas })}
          </p>
          <svg className="desenha" viewBox="-60 -60 120 120" style={{ width: '100%', maxWidth: 196 }} aria-hidden="true">
            <g stroke="var(--tinta)" strokeWidth={1.2}>
              <circle {...P} r={raio} fill="none" />
              {Array.from({ length: pontas }, (_, i) => {
                const a = (i / pontas) * Math.PI * 2
                return <circle key={i} {...P} cx={Math.cos(a) * anel} cy={Math.sin(a) * anel} r={raioFio} fill="var(--fundo)" />
              })}
              {almas > 0 && <circle {...P} r={anel - raioFio - 2} fill="var(--bronze)" />}
            </g>
          </svg>
        </div>
      </div>
      <figcaption className="mono">
        <span>{tr('Total do laço à ponta {t} cm · espessura {mm} mm', 'Loop to tip {t} cm · thickness {mm} mm', { t: total, mm: num(c.mm, 1) })}</span>
        <span>{tr('b e c sem escala', 'b and c not to scale')}</span>
      </figcaption>
    </figure>
  )
}
