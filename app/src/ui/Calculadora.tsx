import { num, tr } from '../i18n'
import { ALMA_CM, AMARRACAO, BOLSA, PONTA, sugerirCamadas, type Calculo } from '../model/calc'
import { MATERIAIS, PERSONALIZADO, materialPorId } from '../model/materiais'
import { TAMANHOS } from '../model/tamanhos'
import type { Estado } from '../store'

type Props = { e: Estado; set: (e: Estado) => void }

function Seg<V extends string | number>({ rotulo, valor, opcoes, onChange }: { rotulo: string; valor: V; opcoes: { v: V; txt: React.ReactNode }[]; onChange: (v: V) => void }) {
  return (
    <div className="seg" role="group" aria-label={rotulo}>
      {opcoes.map((o) => (
        <button key={String(o.v)} type="button" aria-pressed={o.v === valor} onClick={() => onChange(o.v)}>
          {o.txt}
        </button>
      ))}
    </div>
  )
}

export function Calculadora({ e, set }: Props) {
  const mat = materialPorId(e.materialId)
  const sugerida = sugerirCamadas(e)
  // trocar corda ou trança reaplica a sugestão de barbantes por fio; o usuário pode mudar depois
  const comSugestao = (n: Estado) => set({ ...n, camadas: sugerirCamadas(n) })

  return (
    <div className="panel">
      <div className="calc-grid">
        <label className="f">
          {tr('Sua altura (cm)', 'Your height (cm)')}
          <input
            type="number"
            min={120}
            max={215}
            inputMode="numeric"
            defaultValue={e.altura}
            onBlur={(ev) => (ev.target.value = String(e.altura))}
            onChange={(ev) => {
              const v = +ev.target.value
              if (v >= 120 && v <= 215) set({ ...e, altura: v })
            }}
          />
          <span>{tr('Braço = altura × 0,44 (ombro até a ponta dos dedos)', 'Arm = height × 0.44 (shoulder to fingertips)')}</span>
        </label>

        <label className="f">
          {tr('Tipo de corda', 'Cord type')}
          <select
            value={e.materialId}
            onChange={(ev) => {
              const m = materialPorId(ev.target.value)
              comSugestao({ ...e, materialId: ev.target.value, roloM: m?.roloM ?? e.roloM })
            }}
          >
            {MATERIAIS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.nome} · {num(m.diametroMm, 1)} mm
              </option>
            ))}
            <option value={PERSONALIZADO}>{tr('Personalizado (medir)', 'Custom (measure it)')}</option>
          </select>
          <span>{mat ? mat.nota : tr('Meça o diâmetro: enrole 10 voltas num lápis, meça a largura e divida por 10.', 'Measure the diameter: wrap 10 turns around a pencil, measure the width and divide by 10.')}</span>
        </label>

        {!mat && (
          <label className="f">
            {tr('Diâmetro do barbante (mm)', 'String diameter (mm)')}
            <input
              type="number"
              min={0.3}
              max={8}
              step={0.1}
              inputMode="decimal"
              defaultValue={e.diametroMm}
              onBlur={(ev) => (ev.target.value = String(e.diametroMm))}
              onChange={(ev) => {
                const v = +ev.target.value
                if (v >= 0.3 && v <= 8) comSugestao({ ...e, diametroMm: v })
              }}
            />
          </label>
        )}

        <label className="f">
          {tr('Metros no rolo', 'Meters on the roll')}
          <input
            key={e.materialId}
            type="number"
            min={1}
            max={1000}
            inputMode="numeric"
            defaultValue={e.roloM}
            onBlur={(ev) => (ev.target.value = String(e.roloM))}
            onChange={(ev) => {
              const v = +ev.target.value
              if (v >= 1 && v <= 1000) set({ ...e, roloM: v })
            }}
          />
        </label>

        <div className="f">
          <b>{tr('Tamanho da funda', 'Sling size')}</b>
          <Seg
            rotulo={tr('Tamanho da funda', 'Sling size')}
            valor={e.tamanho}
            onChange={(tamanho) => set({ ...e, tamanho })}
            opcoes={TAMANHOS.map((t) => ({ v: t.id, txt: <>{t.nome}<span className="sug">{t.uso}</span></> }))}
          />
        </div>

        <div className="f">
          <b>{tr('Tipo de trança', 'Braid type')}</b>
          <Seg
            rotulo={tr('Tipo de trança', 'Braid type')}
            valor={e.tranca}
            onChange={(tranca) => comSugestao({ ...e, tranca })}
            opcoes={[
              { v: 3, txt: tr('3 fios', '3 strands') },
              { v: 4, txt: tr('4 redonda', '4 round') },
              { v: 8, txt: tr('8 redonda', '8 round') },
            ]}
          />
        </div>

        <div className="f">
          <b>{tr('Barbantes por fio', 'Strings per strand')}</b>
          <Seg
            rotulo={tr('Barbantes por fio', 'Strings per strand')}
            valor={e.camadas}
            onChange={(camadas) => set({ ...e, camadas })}
            opcoes={([1, 2, 3] as const).map((v) => ({ v, txt: <>{v}{v === sugerida && <span className="sug">{tr('sugerido', 'suggested')}</span>}</> }))}
          />
          <span className="muted" style={{ fontSize: 14 }}>{tr('Cada fio da trança pode ser 1, 2 ou 3 barbantes lado a lado.', 'Each braid strand can be 1, 2 or 3 strings side by side.')}</span>
        </div>

        <div className="f">
          <b>{tr('Alma extra (engrossar)', 'Extra core (thicken)')}</b>
          <Seg
            rotulo={tr('Alma extra (engrossar)', 'Extra core (thicken)')}
            valor={e.almas}
            onChange={(almas) => set({ ...e, almas })}
            opcoes={[
              { v: 0, txt: tr('nenhuma', 'none') },
              { v: 2, txt: tr('2 fios', '2 strings') },
              { v: 4, txt: tr('4 fios', '4 strings') },
            ]}
          />
          <span className="muted" style={{ fontSize: 14 }}>{tr('Fios escondidos no centro, só perto da bolsa.', 'Strings hidden in the center, only near the pouch.')}</span>
        </div>
      </div>
    </div>
  )
}

/** O que cortar, quanto do rolo vai e os alertas. */
export function ListaCorte({ e, c }: { e: Estado; c: Calculo }) {
  return (
    <>
      <div className="tablewrap">
        <table>
          <thead>
            <tr>
              <th>{tr('O que cortar', 'What to cut')}</th>
              <th>{tr('Qtd.', 'Qty')}</th>
              <th>{tr('Comprimento', 'Length')}</th>
              <th>{tr('Para quê', 'What for')}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{tr('Fios da trança', 'Braid strings')}</td>
              <td className="n">{tr('{n} pedaços', '{n} pieces', { n: c.pontas })}</td>
              <td className="n">{c.L} cm</td>
              <td>{tr('{N} fios × {p} barbante(s). Toda a funda, do laço à ponta.', '{N} strands × {p} string(s). The whole sling, loop to tip.', { N: e.tranca, p: e.camadas })}</td>
            </tr>
            {e.almas > 0 && (
              <tr>
                <td>{tr('Alma (engrossar)', 'Core (thicken)')}</td>
                <td className="n">{tr('{n} pedaços', '{n} pieces', { n: c.pedacosAlma })}</td>
                <td className="n">{ALMA_CM} cm</td>
                <td>{tr('Metade antes da bolsa, metade depois.', 'Half before the pouch, half after.')}</td>
              </tr>
            )}
            <tr>
              <td>{tr('Amarração do laço', 'Loop whipping')}</td>
              <td className="n">{tr('{n} pedaço', '{n} piece', { n: 1 })}</td>
              <td className="n">{AMARRACAO} cm</td>
              <td>{tr('Enrolar e travar a junta do laço do dedo.', 'Wrap and lock the finger loop joint.')}</td>
            </tr>
            <tr>
              <td>
                <b>{tr('Total usado', 'Total used')}</b>
              </td>
              <td />
              <td className="n">{num(c.totalCm / 100, 1)} m</td>
              <td>{tr('Sobra: {s} m do rolo de {r} m.', 'Left over: {s} m of the {r} m roll.', { s: num(c.sobraCm / 100, 1), r: num(e.roloM) })}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className={`meter${c.uso > 1 ? ' over' : ''}`}>
        <i style={{ width: `${Math.min(100, c.uso * 100)}%` }} />
      </div>
      <div className="muted" style={{ fontSize: 14 }}>
        {tr('Uso do rolo · espessura da corda ≈ {mm} mm', 'Roll usage · cord thickness ≈ {mm} mm', { mm: num(c.mm, 1) })}
        {e.almas > 0 && ' ' + tr('({mm} mm com alma)', '({mm} mm with core)', { mm: num(c.mmAlma, 1) })}
      </div>
      {c.alertas.length > 0 && (
        <div className="alert" role="status">
          {c.alertas.map((a) => (
            <p key={a.texto} className={a.grave ? 'warn' : undefined}>
              {a.texto}
            </p>
          ))}
        </div>
      )}
    </>
  )
}

/** Medidas de cada trecho da funda pronta. */
export function Medidas({ c }: { c: Calculo }) {
  return (
    <>
      <h3 style={{ marginTop: 22 }}>{tr('Medidas finais da funda', 'Final sling measurements')}</h3>
      <div className="tablewrap">
        <table>
          <tbody>
            <tr><td>{tr('Laço do dedo', 'Finger loop')}</td><td className="n">{tr('10 cm trançado → 5 cm dobrado', '10 cm braided → 5 cm folded')}</td></tr>
            <tr><td>{tr('Corda de retenção (laço até a bolsa)', 'Retention cord (loop to pouch)')}</td><td className="n">{c.ret} cm</td></tr>
            <tr><td>{tr('Bolsa fendida', 'Split pouch')}</td><td className="n">{BOLSA} cm</td></tr>
            <tr><td>{tr('Corda de soltura (bolsa até o nó)', 'Release cord (pouch to knot)')}</td><td className="n">{c.rel} cm</td></tr>
            <tr><td>{tr('Afinamento (dentro da soltura, no fim)', 'Taper (end of the release cord)')}</td><td className="n">{tr('últimos 25 cm', 'last 25 cm')}</td></tr>
            <tr><td>{tr('Ponta de chicote (depois do nó)', 'Cracker (after the knot)')}</td><td className="n">{PONTA} cm</td></tr>
          </tbody>
        </table>
      </div>
      <p className="muted" style={{ fontSize: 14, marginTop: 12 }}>
        {tr(
          'Três tamanhos: Diodoro Sículo conta que os fundeiros baleares levavam 3 fundas (na cabeça, na cintura e na mão) para distâncias diferentes. A fonte não dá medidas: curta = braço × 0,75, média = braço, longa = braço × 1,3 são estimativas.',
          'Three sizes: Diodorus Siculus says Balearic slingers carried 3 slings (on the head, the waist and in the hand) for different ranges. The source gives no measurements: short = arm × 0.75, medium = arm, long = arm × 1.3 are estimates.',
        )}
      </p>
    </>
  )
}
