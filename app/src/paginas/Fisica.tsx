import { useEffect, useLayoutEffect, useMemo, useState } from 'react'
import { acesso } from '../acesso'
import { num, tr } from '../i18n'
import type { Calculo } from '../model/calc'
import { alcance, alturaMax, energia, energiaPorArea, momento, posicaoEm, tempoAte, trajetoria, velocidadeFunda, vooReto, type Ponto, type Projetil } from '../model/fisica'
import { FISICA_PADRAO, carregarFisica, salvarFisica, type Estado, type EstadoFisica } from '../store'
import { IconeRecomecar, IconeRemover } from '../ui/Icones'
import { useRelogio } from '../ui/useRelogio'

type Metrica = 'energia' | 'momento' | 'area'
const cor = (i: number) => `var(--s${(i % 8) + 1})`
/** modo daltônico: cada curva ganha também um tracejado próprio */
const TRACOS = [undefined, '9 5', '2 5', '14 4 2 4']
const traco = (i: number) => (acesso.cores ? TRACOS[i % 4] : undefined)
const NOME_GRUPO = { funda: tr('funda', 'sling'), arco: tr('arco e besta', 'bow and crossbow'), arma: tr('arma de fogo', 'firearm'), referencia: tr('referência', 'reference') }

function Numero({ valor, onChange, min, max, passo = 1, rotulo }: { valor: number; onChange: (v: number) => void; min: number; max: number; passo?: number; rotulo: string }) {
  return (
    <input
      type="number"
      aria-label={rotulo}
      min={min}
      max={max}
      step={passo}
      inputMode="decimal"
      defaultValue={valor}
      key={valor}
      onBlur={(e) => {
        const v = e.target.valueAsNumber // campo vazio = NaN: volta ao valor anterior
        if (v >= min && v <= max) onChange(v)
        else e.target.value = String(valor)
      }}
      onKeyDown={(e) => e.key === 'Enter' && (e.target as HTMLInputElement).blur()}
    />
  )
}

/** trecho da órbita da bolsa, em graus (o rastro vem atrás dela) */
const arco = (de: number, ate: number) => {
  const q = (g: number) => `${(160 + 130 * Math.cos((g * Math.PI) / 180)).toFixed(1)} ${(160 + 130 * Math.sin((g * Math.PI) / 180)).toFixed(1)}`
  return `M${q(de)}A130 130 0 0 1 ${q(ate)}`
}

/** Funda girando em câmera lenta; v = 2πrf. */
function SuaFunda({ e, c, onUsar }: { e: Estado; c: Calculo; onUsar: (p: Projetil) => void }) {
  const [braco, setBraco] = useState(Math.round(e.altura * 0.36))
  const [funda, setFunda] = useState(c.ret)
  const [voltas, setVoltas] = useState(3.5)
  const [massa, setMassa] = useState(60)
  const r = (braco + funda) / 100
  const v = velocidadeFunda(r, voltas)
  const pedra = { massaG: massa, velocidade: v }
  const lento = 12
  return (
    <div className="sua-funda">
      <figure className="prancha">
        <span className="prancha-num mono">{tr('Prancha {n}', 'Plate {n}', { n: 2 })}</span>
        <svg viewBox="0 0 320 344" role="img" aria-label={tr('Funda girando em câmera lenta', 'Sling spinning in slow motion')}>
          <circle cx={160} cy={160} r={130} fill="none" stroke="var(--fio)" strokeDasharray="3 5" />
          <g className="gira-funda" style={{ animationDuration: `${(lento / voltas).toFixed(2)}s` }}>
            <line x1={160} y1={160} x2={160 + 130 * (braco / (braco + funda))} y2={160} stroke="var(--tinta)" strokeWidth={4} strokeLinecap="round" />
            <line x1={160 + 130 * (braco / (braco + funda))} y1={160} x2={290} y2={160} stroke="var(--rami-d)" strokeWidth={2} />
            <circle cx={290} cy={160} r={10} fill="var(--bronze)" />
            {[0, 1, 2, 3].map((i) => (
              <path key={i} d={arco(-20 * (i + 1), -20 * i)} fill="none" stroke="var(--bronze)" strokeWidth={5 - i} opacity={0.5 - i * 0.12} />
            ))}
            <path d="M290 160V245" stroke="var(--bronze)" strokeWidth={1.5} strokeDasharray="4 4" />
          </g>
          <circle cx={160} cy={160} r={5} fill="var(--tinta)" />
          <text x={160} y={334} textAnchor="middle" fontSize={13} fill="var(--tinta-2)">
            {tr('câmera lenta {n}×', 'slow motion {n}×', { n: lento })}
          </text>
        </svg>
      </figure>
      <div>
        <dl className="ficha">
          <div>
            <dt>{tr('Braço (ombro à mão), cm', 'Arm (shoulder to hand), cm')}</dt>
            <dd><Numero valor={braco} onChange={setBraco} min={20} max={120} rotulo={tr('Braço em cm', 'Arm in cm')} /></dd>
          </div>
          <div>
            <dt>{tr('Funda (da mão à bolsa), cm', 'Sling (hand to pouch), cm')}</dt>
            <dd><Numero valor={funda} onChange={setFunda} min={20} max={200} rotulo={tr('Funda em cm', 'Sling in cm')} /></dd>
          </div>
          <div>
            <dt>{tr('Voltas por segundo', 'Turns per second')}</dt>
            <dd><Numero valor={voltas} onChange={setVoltas} min={0.5} max={8} passo={0.1} rotulo={tr('Voltas por segundo', 'Turns per second')} /></dd>
          </div>
          <div>
            <dt>{tr('Pedra, g', 'Stone, g')}</dt>
            <dd><Numero valor={massa} onChange={setMassa} min={5} max={1000} rotulo={tr('Massa da pedra em gramas', 'Stone mass in grams')} /></dd>
          </div>
          <div>
            <dt>{tr('Velocidade na soltura', 'Release speed')}</dt>
            <dd className="m">{num(v, 1)} m/s · {num(v * 3.6)} km/h</dd>
          </div>
          <div>
            <dt>{tr('Energia · momento', 'Energy · momentum')}</dt>
            <dd className="m">{num(energia(pedra))} J · {num(momento(pedra), 2)} kg·m/s</dd>
          </div>
        </dl>
        <p className="muted" style={{ fontSize: 15, marginTop: 12 }}>
          {tr(
            'v = 2π · r · f, com r = braço + funda. Modelo simples de rotação: no arremesso real o corpo todo acelera a funda, e fundeiros experientes passam de 30 m/s.',
            'v = 2π · r · f, with r = arm + sling. A simple rotation model: in a real throw the whole body speeds the sling up, and skilled slingers exceed 30 m/s.',
          )}
        </p>
        <button
          className="btn"
          type="button"
          onClick={() => onUsar({ id: 'minha', nome: tr('Minha funda', 'My sling'), grupo: 'funda', massaG: massa, velocidade: Math.round(v * 10) / 10, diametroMm: Math.round(Math.cbrt(massa / 2.6 / (Math.PI / 6)) * 10), cd: 0.47 })}
        >
          {tr('Usar na comparação', 'Use in the comparison')}
        </button>
      </div>
    </div>
  )
}

function Barras({ lista, metrica, log }: { lista: Projetil[]; metrica: Metrica; log: boolean }) {
  const valor = (p: Projetil) => (metrica === 'energia' ? energia(p) : metrica === 'momento' ? momento(p) : energiaPorArea(p))
  const unidade = metrica === 'energia' ? 'J' : metrica === 'momento' ? 'kg·m/s' : 'J/cm²'
  const ordenada = [...lista].sort((a, b) => valor(b) - valor(a))
  const max = Math.max(...ordenada.map(valor))
  const min = Math.min(...ordenada.map(valor))
  const escala = (v: number) => (log ? (Math.log10(v) - Math.log10(min) + 0.15) / (Math.log10(max) - Math.log10(min) + 0.15) : v / max)
  const casas = metrica === 'momento' ? 2 : 0
  return (
    <div className="grafico-barras" role="img" aria-label={tr('Gráfico de barras: {u} de cada projétil', 'Bar chart: {u} of each projectile', { u: unidade })}>
      {ordenada.map((p) => (
        <div key={p.id} className={`gbarra g-${p.grupo}`} title={`${p.nome}: ${num(valor(p), casas)} ${unidade}`}>
          <span className="gbarra-nome">
            {p.nome}
            <small>{NOME_GRUPO[p.grupo]}</small>
          </span>
          <span className="gbarra-trilho">
            <i style={{ width: `${Math.max(1, escala(valor(p)) * 100)}%` }} />
          </span>
          <span className="m">
            {num(valor(p), casas)} {unidade}
          </span>
        </div>
      ))}
    </div>
  )
}

function Trajetorias({ f, set }: { f: EstadoFisica; set: (f: EstadoFisica) => void }) {
  const curvas = useMemo(
    () => f.projeteis.map((p, i) => ({ p, i })).filter(({ p }) => f.trajetoria.includes(p.id)).map(({ p, i }) => ({ p, i, pts: trajetoria(p, f.angulo, f.altura, f.comAr) })),
    [f],
  )
  const { ref, t, denovo } = useRelogio<HTMLElement>(Math.max(0, ...curvas.map((c) => c.pts[c.pts.length - 1].t)))
  // o gráfico é desenhado na largura real da prancha: texto e traços ficam do mesmo tamanho em qualquer tela
  const [W, setW] = useState(720)
  useLayoutEffect(() => {
    const svg = ref.current!.querySelector('svg')!
    const medir = () => setW(Math.max(200, Math.round(svg.getBoundingClientRect().width)))
    medir()
    const o = new ResizeObserver(medir)
    o.observe(svg)
    return () => o.disconnect()
  }, [ref])
  const xmax = Math.max(10, ...curvas.map((c) => alcance(c.pts))) * 1.05
  const ymax = Math.max(2, ...curvas.map((c) => alturaMax(c.pts))) * 1.1
  const H = Math.round(Math.min(460, Math.max(180, (ymax * (W - 40)) / xmax + 50)))
  const k = Math.min((W - 40) / xmax, (H - 50) / ymax)
  const esq = Math.max(20, (W - xmax * k) / 2)
  const X = (x: number) => esq + x * k
  const Y = (y: number) => H - 30 - y * k
  // marcas redondas, com pelo menos ~64 px entre elas
  const passo = [5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000].find((p) => p * k >= 64) ?? 10000
  const ticks = Array.from({ length: Math.floor(xmax / passo) + 1 }, (_, i) => i * passo)
  const d = (pts: Ponto[]) => pts.map((q, j) => `${j ? 'L' : 'M'}${X(q.x).toFixed(1)} ${Y(q.y).toFixed(1)}`).join('')
  return (
    <>
      <div className="calc-grid">
        <label className="f">
          {tr('Ângulo de saída (°)', 'Launch angle (°)')}
          <Numero valor={f.angulo} onChange={(angulo) => set({ ...f, angulo })} min={0} max={89} rotulo={tr('Ângulo', 'Angle')} />
        </label>
        <label className="f">
          {tr('Altura de saída (m)', 'Launch height (m)')}
          <Numero valor={f.altura} onChange={(altura) => set({ ...f, altura })} min={0} max={10} passo={0.1} rotulo={tr('Altura', 'Height')} />
        </label>
        <div className="f">
          <b>{tr('Ar', 'Air')}</b>
          <div className="seg">
            <button type="button" aria-pressed={f.comAr} onClick={() => set({ ...f, comAr: true })}>{tr('com resistência do ar', 'with air drag')}</button>
            <button type="button" aria-pressed={!f.comAr} onClick={() => set({ ...f, comAr: false })}>{tr('no vácuo', 'in a vacuum')}</button>
          </div>
        </div>
      </div>
      <figure className="prancha" ref={ref}>
        <span className="prancha-num mono">{tr('Prancha {n}', 'Plate {n}', { n: 3 })}</span>
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', marginTop: 28 }} role="img" aria-label={tr('Trajetórias dos projéteis escolhidos', 'Trajectories of the chosen projectiles')}>
          <path d={`M${X(0)} ${Y(0)}H${X(xmax)}`} stroke="var(--tinta)" strokeWidth={1} />
          {ticks.map((x) => (
            <g key={x}>
              <path d={`M${X(x)} ${Y(0)}v5`} stroke="var(--tinta)" />
              <text x={X(x)} y={Y(0) + 20} fontSize={12} textAnchor="middle" fill="var(--tinta-2)">{x} m</text>
            </g>
          ))}
          {curvas.map(({ p, i, pts }) => {
            const fim = pts[pts.length - 1]
            const q = posicaoEm(pts, t)
            const desde = t - fim.t // segundos desde a queda
            return (
              <g key={p.id}>
                <path d={d(pts)} fill="none" stroke={cor(i)} strokeWidth={1.5} opacity={0.3} />
                <path d={d([...pts.filter((a) => a.t < q.t), q])} fill="none" stroke={cor(i)} strokeWidth={2.5} strokeDasharray={traco(i)} strokeLinecap={acesso.cores ? 'butt' : 'round'} />
                {desde > 0 && desde < 0.6 && <ellipse cx={X(fim.x)} cy={Y(0)} rx={6 + desde * 40} ry={2 + desde * 10} fill="none" stroke={cor(i)} strokeWidth={2} opacity={1 - desde / 0.6} />}
                <circle cx={X(q.x)} cy={Y(q.y)} r={6} fill={cor(i)} stroke="var(--placa)" strokeWidth={2} />
                <title>{`${p.nome}: ${num(alcance(pts))} m, ${num(fim.t, 1)} s`}</title>
              </g>
            )
          })}
        </svg>
        <figcaption className="mono">
          <span>{tr('Tempo real: cada ponto voa no tempo do voo de verdade.', 'Real time: each dot flies for the real flight time.')}</span>
          <button className="btn-icone" type="button" onClick={denovo} aria-label={tr('Lançar de novo', 'Launch again')}>
            <IconeRecomecar size={18} />
          </button>
        </figcaption>
      </figure>
      <ul className="legenda-series">
        {curvas.map(({ p, i, pts }) => (
          <li key={p.id}>
            {acesso.cores ? (
              <svg width={34} height={12} aria-hidden="true">
                <path d="M0 6H34" stroke={cor(i)} strokeWidth={3} strokeDasharray={traco(i)} />
              </svg>
            ) : (
              <i style={{ background: cor(i) }} />
            )}
            {p.nome} <span className="m">{num(alcance(pts))} m</span>
          </li>
        ))}
      </ul>
    </>
  )
}

function Corrida({ lista, comAr }: { lista: { p: Projetil; i: number }[]; comAr: boolean }) {
  const D = 50
  const lento = 20
  const tempos = useMemo(() => lista.map(({ p, i }) => ({ p, i, t: tempoAte(p, D, comAr), pts: vooReto(p, comAr) })), [lista, comAr])
  const { ref, t: relogio, denovo } = useRelogio<HTMLElement>(Math.max(0, ...tempos.map((x) => x.t).filter(isFinite)) * lento)
  return (
    <figure className="prancha corrida" ref={ref}>
      <span className="prancha-num mono">{tr('Prancha {n}', 'Plate {n}', { n: 4 })}</span>
      <p className="mono muted" style={{ margin: '0 0 12px' }}>{tr('{d} m em câmera lenta {n}×', '{d} m in slow motion {n}×', { d: D, n: lento })}</p>
      {tempos.map(({ p, i, t, pts }) => {
        const x = Math.min(1, posicaoEm(pts, relogio / lento).x / D)
        return (
          <div key={p.id} className={`raia${x >= 1 ? ' chegou' : ''}`}>
            <span className="raia-nome">{p.nome}</span>
            <span className="raia-pista" style={{ color: cor(i) }}>
              <b style={{ width: `${x * 100}%` }} />
              <i style={{ left: `calc(${x} * (100% - 12px))` }} />
            </span>
            <span className="m">{isFinite(t) ? `${num(t * 1000)} ms` : '—'}</span>
          </div>
        )
      })}
      <figcaption className="mono">
        <span>{tr('Linha reta, sem gravidade no tempo.', 'Straight line, gravity ignored for timing.')}</span>
        <button className="btn-icone" type="button" onClick={denovo} aria-label={tr('Correr de novo', 'Run again')}>
          <IconeRecomecar size={18} />
        </button>
      </figcaption>
    </figure>
  )
}

export function Fisica({ e, c }: { e: Estado; c: Calculo }) {
  const [f, setF] = useState<EstadoFisica>(carregarFisica)
  const [metrica, setMetrica] = useState<Metrica>('energia')
  const [log, setLog] = useState(true)
  useEffect(() => void salvarFisica(f), [f])

  const mudar = (id: string, campo: keyof Projetil, v: number | string) => setF({ ...f, projeteis: f.projeteis.map((p) => (p.id === id ? { ...p, [campo]: v } : p)) })
  const usar = (p: Projetil) => {
    const existe = f.projeteis.some((q) => q.id === p.id)
    setF({ ...f, projeteis: existe ? f.projeteis.map((q) => (q.id === p.id ? p : q)) : [p, ...f.projeteis], trajetoria: f.trajetoria.includes(p.id) ? f.trajetoria : [p.id, ...f.trajetoria] })
  }
  const novo = () => {
    const id = 'p' + Date.now().toString(36)
    setF({ ...f, projeteis: [...f.projeteis, { id, nome: tr('Novo projétil', 'New projectile'), grupo: 'referencia', massaG: 50, velocidade: 50, diametroMm: 30, cd: 0.47 }] })
  }
  const naCorrida = useMemo(() => f.projeteis.map((p, i) => ({ p, i })).filter(({ p }) => f.trajetoria.includes(p.id)), [f])

  return (
    <>
      <header className="cabeca">
        <p className="inv mono">{tr('II · física', 'II · physics')}</p>
        <h1>{tr('Física', 'Physics')}</h1>
        <p className="olho">
          {tr(
            'Quanto bate uma pedra de funda? Compare energia, momento e energia por área com flechas e balas. Todos os números são editáveis e ficam salvos neste navegador. Os padrões são valores típicos aproximados.',
            'How hard does a sling stone hit? Compare energy, momentum and energy per area with arrows and bullets. Every number is editable and saved in this browser. Defaults are approximate typical values.',
          )}
        </p>
      </header>

      <div className="conteudo">
        <section id="sua-funda">
          <h2>{tr('A velocidade da sua funda', 'The speed of your sling')}</h2>
          <SuaFunda e={e} c={c} onUsar={usar} />
        </section>

        <section id="comparar">
          <h2>{tr('Comparar', 'Compare')}</h2>
          <div className="filtros">
            <div className="seg" role="group" aria-label={tr('Medida', 'Measure')}>
              <button type="button" aria-pressed={metrica === 'energia'} onClick={() => setMetrica('energia')}>{tr('Energia (J)', 'Energy (J)')}</button>
              <button type="button" aria-pressed={metrica === 'momento'} onClick={() => setMetrica('momento')}>{tr('Momento (kg·m/s)', 'Momentum (kg·m/s)')}</button>
              <button type="button" aria-pressed={metrica === 'area'} onClick={() => setMetrica('area')}>{tr('Energia por área (J/cm²)', 'Energy per area (J/cm²)')}</button>
            </div>
            <div className="seg" role="group" aria-label={tr('Escala', 'Scale')}>
              <button type="button" aria-pressed={log} onClick={() => setLog(true)}>{tr('log', 'log')}</button>
              <button type="button" aria-pressed={!log} onClick={() => setLog(false)}>{tr('linear', 'linear')}</button>
            </div>
          </div>
          <Barras lista={f.projeteis} metrica={metrica} log={log} />
          <div className="explica two">
            <p><b>{tr('Energia', 'Energy')}</b> {tr('(½·m·v²) é a capacidade de causar estrago. A velocidade entra ao quadrado: por isso balas leves têm muita energia.', '(½·m·v²) is the capacity to do damage. Speed is squared: that is why light bullets carry so much energy.')}</p>
            <p><b>{tr('Momento', 'Momentum')}</b> {tr('(m·v) é o empurrão. Uma pedra pesada empurra mais que uma bala leve: quebra osso e derruba sem furar.', '(m·v) is the shove. A heavy stone pushes harder than a light bullet: it breaks bone and knocks down without piercing.')}</p>
            <p><b>{tr('Energia por área', 'Energy per area')}</b> {tr('concentra a energia na ponta. Flecha e bala têm seção pequena e furam; a pedra espalha o golpe e causa fratura e contusão.', 'concentrates energy at the point. Arrows and bullets have a small cross-section and pierce; the stone spreads the blow and causes fractures and bruising.')}</p>
            <p className="warn" style={{ fontWeight: 400 }}>{tr('Nenhum desses números torna a funda segura: pedras de funda mataram em guerras por milênios.', 'None of these numbers makes the sling safe: sling stones killed in wars for millennia.')}</p>
          </div>
        </section>

        <section id="tabela">
          <h2>{tr('Projéteis', 'Projectiles')}</h2>
          <p className="muted">{tr('Edite qualquer valor; marque quais aparecem nas trajetórias e na corrida.', 'Edit any value; tick which ones appear in the trajectories and the race.')}</p>
          <div className="tablewrap">
            <table className="tabela-fisica">
              <thead>
                <tr>
                  <th>{tr('Mostrar', 'Show')}</th>
                  <th>{tr('Projétil', 'Projectile')}</th>
                  <th>{tr('Massa g', 'Mass g')}</th>
                  <th>{tr('Vel. m/s', 'Speed m/s')}</th>
                  <th>{tr('Diâm. mm', 'Diam. mm')}</th>
                  <th>{tr('Arrasto Cd', 'Drag Cd')}</th>
                  <th>J</th>
                  <th>kg·m/s</th>
                  <th>J/cm²</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {f.projeteis.map((p, i) => (
                  <tr key={p.id}>
                    <td>
                      <input
                        type="checkbox"
                        aria-label={tr('Mostrar {n} nas trajetórias', 'Show {n} in trajectories', { n: p.nome })}
                        checked={f.trajetoria.includes(p.id)}
                        onChange={(ev) => setF({ ...f, trajetoria: ev.target.checked ? [...f.trajetoria, p.id] : f.trajetoria.filter((x) => x !== p.id) })}
                        style={{ accentColor: cor(i) }}
                      />
                    </td>
                    <td>
                      <input className="nome" aria-label={tr('Nome', 'Name')} key={p.nome} defaultValue={p.nome} onBlur={(ev) => {
                        const nome = ev.target.value.trim().slice(0, 60)
                        if (nome) mudar(p.id, 'nome', nome)
                        else ev.target.value = p.nome
                      }} />
                    </td>
                    <td><Numero valor={p.massaG} onChange={(v) => mudar(p.id, 'massaG', v)} min={0.1} max={100000} passo={0.1} rotulo={tr('Massa em gramas', 'Mass in grams')} /></td>
                    <td><Numero valor={p.velocidade} onChange={(v) => mudar(p.id, 'velocidade', v)} min={0.1} max={5000} passo={0.1} rotulo={tr('Velocidade em m/s', 'Speed in m/s')} /></td>
                    <td><Numero valor={p.diametroMm} onChange={(v) => mudar(p.id, 'diametroMm', v)} min={0.5} max={1000} passo={0.1} rotulo={tr('Diâmetro em mm', 'Diameter in mm')} /></td>
                    <td><Numero valor={p.cd} onChange={(v) => mudar(p.id, 'cd', v)} min={0.01} max={5} passo={0.01} rotulo={tr('Coeficiente de arrasto', 'Drag coefficient')} /></td>
                    <td className="n">{num(energia(p))}</td>
                    <td className="n">{num(momento(p), 2)}</td>
                    <td className="n">{num(energiaPorArea(p))}</td>
                    <td>
                      <button className="btn-icone" type="button" onClick={() => setF({ ...f, projeteis: f.projeteis.filter((q) => q.id !== p.id) })} aria-label={tr('Remover {n}', 'Remove {n}', { n: p.nome })} disabled={f.projeteis.length < 2}>
                        <IconeRemover size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="controls">
            <button className="btn" type="button" onClick={novo}>{tr('Adicionar projétil', 'Add projectile')}</button>
            <button className="btn" type="button" onClick={() => setF(FISICA_PADRAO)}>{tr('Voltar aos valores padrão', 'Restore defaults')}</button>
          </div>
        </section>

        <section id="trajetorias">
          <h2>{tr('Alcance e queda', 'Range and drop')}</h2>
          <Trajetorias f={f} set={setF} />
        </section>

        <section id="corrida">
          <h2>{tr('Corrida de 50 metros', 'A 50-metre race')}</h2>
          <Corrida lista={naCorrida} comAr={f.comAr} />
        </section>
      </div>
    </>
  )
}
