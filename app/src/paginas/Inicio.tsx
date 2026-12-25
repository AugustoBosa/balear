import { num, tr } from '../i18n'
import { calc, sugerirCamadas } from '../model/calc'
import { PRESETS, energia, momento } from '../model/fisica'
import { MATERIAIS, PERSONALIZADO, materialPorId } from '../model/materiais'
import { TAMANHOS } from '../model/tamanhos'
import { MECANICAS, mecanica } from '../model/mecanicas'
import { link } from '../rota'
import type { Estado, Tranca } from '../store'
import { Arremessador } from '../ui/Arremessador'
import { NOMES } from '../ui/Nav'
import { PranchaFunda } from '../ui/Prancha'

const PEDRA = PRESETS.find((p) => p.id === 'pedra')!
const P22 = PRESETS.find((p) => p.id === '22lr')!

export function Inicio({ e, set, feitos, totalItens }: { e: Estado; set: (e: Estado) => void; feitos: number; totalItens: number }) {
  const c = calc(e)
  const comSugestao = (n: Estado) => set({ ...n, camadas: sugerirCamadas(n) })
  const tranca = { 3: tr('3 fios, chata', '3-strand, flat'), 4: tr('4 fios, redonda', '4-strand, round'), 8: tr('8 fios, redonda', '8-strand, round') }

  const comparar = ['pedra', 'glande', 'arco-longo', 'beisebol', '22lr'].map((id) => PRESETS.find((p) => p.id === id)!)
  const max = Math.log10(Math.max(...comparar.map(energia)))

  const marcos = [
    { data: tr('c. 1325 a.C.', 'c. 1325 BC'), txt: tr('Fundas no túmulo de Tutancâmon', "Slings in Tutankhamun's tomb") },
    { data: tr('701 a.C.', '701 BC'), txt: tr('Fundeiros no cerco de Laquis', 'Slingers at the siege of Lachish') },
    { data: tr('séc. III a.C.', '3rd c. BC'), txt: tr('Baleares lutam por Cartago e Roma', 'Balearics fight for Carthage and Rome') },
    { data: '1536', txt: tr('Exército de Manco Inca usa a funda', "Manco Inca's army uses the sling") },
  ]

  return (
    <>
      <div className="home">
        <div>
          <p className="inv mono">{tr('Inv. 001 · funda de tranças', 'Inv. 001 · braided sling')}</p>
          <h1>{tr('A funda, documentada peça por peça.', 'The sling, documented piece by piece.')}</h1>
          <p className="olho">
            {tr('Sua história entre os povos, sua física comparada a flechas e balas, e um guia para trançar a sua com medidas calculadas para você.', 'Its history across peoples, its physics compared with arrows and bullets, and a guide to braiding your own with measurements calculated for you.')}
          </p>
          <div className="acoes">
            <a className="btn primary" href={link('guia', 'funda')}>
              {tr('Fazer a minha', 'Make mine')}
            </a>
            <a className="link" href={link('historia')}>
              {tr('Ver a coleção histórica', 'See the historical collection')}
            </a>
          </div>
          <dl className="ficha" aria-label={tr('Ficha da sua funda; edite os campos', 'Data sheet of your sling; edit the fields')}>
            <div>
              <dt>
                <label htmlFor="ficha-altura">{tr('Sua altura (cm)', 'Your height (cm)')}</label>
              </dt>
              <dd>
                <input
                  id="ficha-altura"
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
              </dd>
            </div>
            <div>
              <dt>
                <label htmlFor="ficha-corda">{tr('Material', 'Material')}</label>
              </dt>
              <dd>
                <select
                  id="ficha-corda"
                  value={e.materialId}
                  onChange={(ev) => {
                    const m = materialPorId(ev.target.value)
                    comSugestao({ ...e, materialId: ev.target.value, roloM: m?.roloM ?? e.roloM })
                  }}
                >
                  {MATERIAIS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.nome}
                    </option>
                  ))}
                  <option value={PERSONALIZADO}>{tr('Personalizado', 'Custom')}</option>
                </select>
              </dd>
            </div>
            <div>
              <dt>
                <label htmlFor="ficha-tamanho">{tr('Tamanho', 'Size')}</label>
              </dt>
              <dd>
                <select id="ficha-tamanho" value={e.tamanho} onChange={(ev) => set({ ...e, tamanho: ev.target.value as Estado['tamanho'] })}>
                  {TAMANHOS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.nome} · {t.uso}
                    </option>
                  ))}
                </select>
              </dd>
            </div>
            <div>
              <dt>
                <label htmlFor="ficha-tranca">{tr('Trança', 'Braid')}</label>
              </dt>
              <dd>
                <select id="ficha-tranca" value={e.tranca} onChange={(ev) => comSugestao({ ...e, tranca: +ev.target.value as Tranca })}>
                  {([3, 4, 8] as const).map((n) => (
                    <option key={n} value={n}>
                      {tranca[n]}
                    </option>
                  ))}
                </select>
              </dd>
            </div>
            <div>
              <dt>{tr('Corte', 'Cut')}</dt>
              <dd className="mono">{tr('{n} fios de {L} cm · usa {u} m', '{n} strings of {L} cm · uses {u} m', { n: c.pontas, L: c.L, u: num(c.totalCm / 100, 1) })}</dd>
            </div>
            <div>
              <dt>{tr('Projétil', 'Projectile')}</dt>
              <dd className="mono">{tr('pedra {g} g · {v} m/s · {j} J', 'stone {g} g · {v} m/s · {j} J', { g: PEDRA.massaG, v: PEDRA.velocidade, j: num(energia(PEDRA)) })}</dd>
            </div>
          </dl>
          <p className="resultado">{tr('A ficha fica salva neste navegador e alimenta o guia.', 'The sheet is saved in this browser and feeds the guide.')}</p>
        </div>
        <PranchaFunda c={c} almas={e.almas} />
      </div>

      <section className="colecao" aria-label={tr('Seções do acervo', 'Sections of the collection')}>
        <div className="colecao-grade">
          <article className="colecao-item">
            <span className="mono">{tr('I · c. 1325 a.C. até hoje', 'I · c. 1325 BC to today')}</span>
            <h2>
              <a href={link('historia')}>{tr('História e povos', 'History and peoples')}</a>
            </h2>
            <p>{tr('Arma de guerra, caça e pastoreio do Egito aos Andes. Matou e mutilou em batalhas por milênios.', 'A weapon of war, hunting and herding from Egypt to the Andes. It killed and maimed in battle for millennia.')}</p>
            <ol className="marcos">
              {marcos.map((m) => (
                <li key={m.data}>
                  <span className="m">{m.data}</span>
                  <span>{m.txt}</span>
                </li>
              ))}
            </ol>
          </article>
          <article className="colecao-item">
            <span className="mono">{tr('II · {j} J · {p} kg·m/s', 'II · {j} J · {p} kg·m/s', { j: num(energia(PEDRA)), p: num(momento(PEDRA), 1) })}</span>
            <h2>
              <a href={link('fisica')}>{NOMES.fisica}</a>
            </h2>
            <p>
              {tr('A pedra tem {a}% da energia de uma .22 LR e {b} vezes o momento: não fura, quebra.', 'The stone has {a}% of the energy of a .22 LR and {b} times the momentum: it does not pierce, it breaks.', {
                a: num((energia(PEDRA) / energia(P22)) * 100),
                b: num(momento(PEDRA) / momento(P22), 1),
              })}
            </p>
            <div className="barras" role="img" aria-label={tr('Energia de cada projétil, escala logarítmica', 'Energy of each projectile, log scale')}>
              {comparar.map((p) => (
                <div key={p.id} className={`barra g-${p.grupo}`}>
                  <span>{p.nome}</span>
                  <span className="barra-trilho">
                    <i style={{ width: `${(Math.log10(energia(p)) / max) * 100}%` }} />
                  </span>
                  <span className="m">{num(energia(p))} J</span>
                </div>
              ))}
            </div>
          </article>
          <article className="colecao-item">
            <span className="mono">{tr('III · {n} fios · {L} cm', 'III · {n} strings · {L} cm', { n: c.pontas, L: c.L })}</span>
            <h2>
              <a href={link('guia')}>{tr('Guia de montagem', 'Build guide')}</a>
            </h2>
            <p>{tr('Calculadora de corte, tranças animadas e passo a passo ilustrado, nas medidas da ficha.', 'Cutting calculator, animated braids and illustrated steps, in the measurements of the sheet.')}</p>
            <dl className="ficha" style={{ marginTop: 16 }}>
              <div>
                <dt>{tr('Retenção', 'Retention')}</dt>
                <dd className="m">{c.ret} cm</dd>
              </div>
              <div>
                <dt>{tr('Soltura', 'Release')}</dt>
                <dd className="m">{c.rel} cm</dd>
              </div>
              <div>
                <dt>{tr('Checklist', 'Checklist')}</dt>
                <dd className="m">{tr('{f} de {t} feitos', '{f} of {t} done', { f: feitos, t: totalItens })}</dd>
              </div>
            </dl>
          </article>
          <article className="colecao-item">
            <span className="mono">{tr('IV · {n} mecânicas', 'IV · {n} techniques', { n: MECANICAS.length })}</span>
            <h2>
              <a href={link('arremesso')}>{tr('Mecânicas de arremesso', 'Throwing techniques')}</a>
            </h2>
            <p>{tr('Por baixo, por cima, figura 8 e a volta única dos antigos, em câmera lenta e quadro a quadro.', 'Underhand, overhand, figure 8 and the single turn of the ancients, in slow motion and frame by frame.')}</p>
            <a href={link('arremesso', 'overhand')} className="quadro" aria-label={tr('Ver a mecânica por cima', 'See the overhand technique')}>
              <Arremessador m={mecanica('overhand')} camera="3d" t={0.67} rastro={0.2} orbita={false} rotulo={tr('Arremesso por cima, logo após a soltura', 'Overhand throw, just after release')} />
            </a>
          </article>
        </div>
      </section>
    </>
  )
}
