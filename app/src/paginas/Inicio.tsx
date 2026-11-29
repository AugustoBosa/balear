import { useRef, useState } from 'react'
import { num, tr } from '../i18n'
import { calc, sugerirCamadas } from '../model/calc'
import { PRESETS, energia, momento } from '../model/fisica'
import { MATERIAIS, materialPorId } from '../model/materiais'
import { link } from '../rota'
import type { Estado } from '../store'
import { Faixa, PadraoTranca, type Tinta } from '../ui/Faixa'
import { Anatomia } from '../ui/Figuras'
import { IconeSeta } from '../ui/Icones'
import { NOMES } from '../ui/Nav'

type Pt = [number, number]
type Geo = { vb: string; laco: Pt; bolsa: Pt; no: Pt; fim: Pt; w: number; fonte: number; arco: string; rotulos: Pt[] }

// Duas composições da mesma funda: diagonal larga no computador, mais vertical no celular.
const LARGO: Geo = { vb: '0 0 1200 720', laco: [690, 40], bolsa: [900, 320], no: [1100, 600], fim: [1170, 700], w: 34, fonte: 18, arco: 'M900 320 Q1040 -40 1260 40', rotulos: [[1010, 140], [1140, 50]] }
const ESTREITO: Geo = { vb: '0 0 400 560', laco: [60, 24], bolsa: [210, 250], no: [330, 470], fim: [372, 548], w: 30, fonte: 19, arco: 'M210 250 Q330 -20 430 40', rotulos: [[300, 110], [372, 40]] }

const ang = (a: Pt, b: Pt) => (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI
const dist = (a: Pt, b: Pt) => Math.hypot(b[0] - a[0], b[1] - a[1])
const ao = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]

function Trecho({ de, ate, w, padrao, href, rotulo, fonte, abaixo }: { de: Pt; ate: Pt; w: number; padrao: string; href: string; rotulo: string; fonte: number; abaixo?: boolean }) {
  const L = dist(de, ate)
  const largura = rotulo.length * fonte * 0.72 + 22
  return (
    <a href={href} className="trecho">
      <g transform={`translate(${de[0]} ${de[1]}) rotate(${ang(de, ate)})`}>
        <rect x={0} y={-w / 2} width={L} height={w} rx={w / 2} fill={`url(#${padrao})`} />
        <g transform={abaixo ? `translate(0 ${w + 24 + fonte * 1.7})` : undefined}>
        <path d={`M${L / 2} ${abaixo ? -w / 2 - 12 - fonte * 1.7 + 0 : -w / 2}V${abaixo ? -w / 2 - 24 - fonte * 1.7 : -w / 2 - 12}`} stroke="var(--alpaca-fixa)" strokeWidth={2} />
        <rect className="trecho-placa" x={L / 2 - largura / 2} y={-w / 2 - 12 - fonte * 1.7} width={largura} height={fonte * 1.7} rx={5} />
        <text x={L / 2} y={-w / 2 - 12 - fonte * 0.5} textAnchor="middle" className="trecho-texto" fontSize={fonte}>
          {rotulo}
        </text>
        </g>
      </g>
    </a>
  )
}

function Funda({ g, soltou, classe }: { g: Geo; soltou: number; classe: string }) {
  const a = ang(g.bolsa, g.no)
  const inicioBolsa = ao(g.laco, g.bolsa, 1 - 95 / dist(g.laco, g.bolsa))
  const fimBolsa = ao(g.bolsa, g.no, 95 / dist(g.bolsa, g.no))
  const meio = ao(fimBolsa, g.no, 0.5)
  const pad = (nome: string, cores: Tinta[], motivo: 'losango' | 'zigue' | 'olho' = 'losango') => <PadraoTranca id={`${classe}-${nome}`} linhas={7} motivo={motivo} cores={cores} celula={g.w / 7} y={-g.w / 2} />
  const reduzido = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
  return (
    <svg className={`funda-hero ${classe}`} viewBox={g.vb} role="group" aria-label={tr('Uma funda andina trançada; cada trecho da corda leva a uma parte do site', 'A braided Andean sling; each stretch of cord leads to a part of the site')}>
      <defs>
        {pad('h', ['alpaca', 'qolle', 'lana', 'cochinilla'])}
        {pad('f', ['alpaca', 'chilca', 'lana', 'qolle'], 'zigue')}
        {pad('g', ['alpaca', 'anil', 'lana', 'chilca'])}
        {pad('b', ['alpaca', 'cochinilla', 'qolle', 'lana', 'chilca'], 'olho')}
      </defs>
      <g key={soltou} className={soltou && !reduzido ? 'funda-corpo gira' : 'funda-corpo'} style={{ transformOrigin: `${g.laco[0]}px ${g.laco[1]}px` }}>
        <circle cx={g.laco[0]} cy={g.laco[1] - 6} r={g.w * 0.55} fill="none" stroke="var(--alpaca-fixa)" strokeWidth={g.w * 0.36} />
        <Trecho de={g.laco} ate={inicioBolsa} w={g.w} padrao={`${classe}-h`} href={link('historia')} rotulo={NOMES.historia} fonte={g.fonte} />
        <Trecho de={fimBolsa} ate={meio} w={g.w} padrao={`${classe}-f`} href={link('fisica')} rotulo={NOMES.fisica} fonte={g.fonte} />
        <Trecho de={meio} ate={g.no} w={g.w} padrao={`${classe}-g`} href={link('guia')} rotulo={NOMES.guia} fonte={g.fonte} abaixo />
        <g transform={`translate(${g.bolsa[0]} ${g.bolsa[1]}) rotate(${a})`}>
          <path d="M-100 0C-60 -78 60 -78 100 0C60 78 -60 78 -100 0Z" fill={`url(#${classe}-b)`} stroke="var(--alpaca-fixa)" strokeWidth={4} />
          {!soltou && <circle r={30} fill="var(--qolle)" stroke="var(--alpaca-fixa)" strokeWidth={4} />}
        </g>
        <circle cx={g.no[0]} cy={g.no[1]} r={g.w * 0.62} fill="var(--alpaca-fixa)" />
        {[-14, -7, 0, 7, 14].map((d) => (
          <path key={d} d={`M${g.no[0]} ${g.no[1]}L${g.fim[0] + d} ${g.fim[1]}`} stroke={d % 14 ? 'var(--qolle)' : 'var(--lana-fixa)'} strokeWidth={5} strokeLinecap="round" />
        ))}
      </g>
      {soltou > 0 && (
        <g key={'voo' + soltou} className={reduzido ? '' : 'voo'}>
          <path d={g.arco} pathLength={1} className="voo-rastro" fill="none" stroke="var(--qolle)" strokeWidth={3} strokeDasharray="0.012 0.018" />
          <circle r={26} fill="var(--qolle)" stroke="var(--alpaca-fixa)" strokeWidth={4} className="voo-pedra" style={{ offsetPath: `path('${g.arco}')` }} />
          {g.rotulos.map(([x, y], i) => (
            <text key={i} x={x} y={y} className={`voo-rotulo r${i}`} fontSize={g.fonte * 1.25} textAnchor="middle">
              {i === 0 ? `${num(PEDRA.velocidade)} m/s` : `${num(energia(PEDRA))} J`}
            </text>
          ))}
        </g>
      )}
    </svg>
  )
}

const PEDRA = PRESETS.find((p) => p.id === 'pedra')!

export function Inicio({ e, set, feitos }: { e: Estado; set: (e: Estado) => void; feitos: number }) {
  const [soltou, setSoltou] = useState(0)
  const altura = useRef<HTMLInputElement>(null)
  const c = calc(e)
  const ir = () => (location.hash = link('guia', 'calc'))

  const comparar = ['pedra', 'arco-longo', 'beisebol', '22lr', '9mm', '556'].map((id) => PRESETS.find((p) => p.id === id)!)
  const max = Math.log10(Math.max(...comparar.map(energia)))
  const p22 = PRESETS.find((p) => p.id === '22lr')!

  const marcos = [
    { data: tr('c. 1325 a.C.', 'c. 1325 BC'), txt: tr('Fundas no túmulo de Tutancâmon', "Slings in Tutankhamun's tomb") },
    { data: tr('701 a.C.', '701 BC'), txt: tr('Fundeiros assírios no cerco de Laquis', 'Assyrian slingers at the siege of Lachish') },
    { data: tr('séc. IV a.C.', '4th c. BC'), txt: tr('Fundeiros de Rodes e glandes de chumbo', 'Rhodian slingers and lead sling bullets') },
    { data: tr('séc. III a.C.', '3rd c. BC'), txt: tr('Baleares lutam por Cartago e por Roma', 'Balearic slingers fight for Carthage and Rome') },
    { data: '1536', txt: tr('Exército de Manco Inca usa a warak\'a', "Manco Inca's army uses the warak'a") },
  ]

  return (
    <>
      <section className="campo home-hero" aria-labelledby="titulo-home">
        <div className="home-texto">
          <h1 id="titulo-home" className="marca-grande">Balear</h1>
          <p className="lead">
            {tr('Duas cordas, uma bolsa e milênios de história. Entenda como a funda funciona, compare sua força com a de flechas e balas, e trance a sua.', 'Two cords, a pouch and millennia of history. Learn how the sling works, compare its force with arrows and bullets, and braid your own.')}
          </p>
          <Funda g={ESTREITO} soltou={soltou} classe="so-estreito" />
          <button className="btn btn-soltar" type="button" onClick={() => setSoltou((s) => s + 1)}>
            {tr('Soltar a pedra', 'Release the stone')}
          </button>
          <form
            className="home-form"
            onSubmit={(ev) => {
              ev.preventDefault()
              ir()
            }}
          >
            <h2 className="home-form-titulo">{tr('Faça a sua', 'Make yours')}</h2>
            <div className="home-campos">
              <label>
                {tr('Sua altura (cm)', 'Your height (cm)')}
                <input
                  ref={altura}
                  type="number"
                  min={120}
                  max={215}
                  inputMode="numeric"
                  defaultValue={e.altura}
                  onChange={(ev) => {
                    const v = +ev.target.value
                    if (v >= 120 && v <= 215) set({ ...e, altura: v })
                  }}
                />
              </label>
              <label>
                {tr('Corda que você tem', 'Cord you have')}
                <select
                  value={MATERIAIS.some((m) => m.id === e.materialId) ? e.materialId : 'rami'}
                  onChange={(ev) => {
                    const m = materialPorId(ev.target.value)!
                    const n = { ...e, materialId: m.id, roloM: m.roloM }
                    set({ ...n, camadas: sugerirCamadas(n) })
                  }}
                >
                  {MATERIAIS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.nome}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <p className="home-resultado" aria-live="polite">
              {tr('Corte {n} fios de {L} cm. Usa {u} m. Pronta em 3 a 4 horas.', 'Cut {n} strings of {L} cm. Uses {u} m. Done in 3 to 4 hours.', { n: c.pontas, L: c.L, u: num(c.totalCm / 100, 1) })}
            </p>
            <button className="btn primary" type="submit">
              {tr('Ver meu passo a passo', 'See my step by step')}
              <IconeSeta size={18} />
            </button>
          </form>
        </div>
        <Funda g={LARGO} soltou={soltou} classe="so-largo" />
      </section>
      <Faixa linhas={9} celula={4} cores={['alpaca', 'cochinilla', 'lana', 'qolle']} />

      <div className="conteudo">
        <section className="home-trecho" aria-labelledby="h-historia">
          <h2 id="h-historia">
            <a href={link('historia')}>{NOMES.historia}</a>
          </h2>
          <p className="home-sub">{tr('Do Egito aos Andes, a funda foi arma de guerra, de caça e de pastor. Matou e mutilou em batalhas por milênios.', 'From Egypt to the Andes, the sling was a weapon of war, hunting and herding. It killed and maimed in battle for millennia.')}</p>
          <ol className="linha-tempo">
            {marcos.map((m) => (
              <li key={m.data}>
                <span className="m">{m.data}</span>
                <span>{m.txt}</span>
              </li>
            ))}
          </ol>
          <a className="btn" href={link('historia')}>
            {tr('Ler a história', 'Read the history')}
            <IconeSeta size={18} />
          </a>
        </section>

        <section className="home-trecho" aria-labelledby="h-fisica">
          <h2 id="h-fisica">
            <a href={link('fisica')}>{NOMES.fisica}</a>
          </h2>
          <p className="home-sub">
            {tr('Uma pedra de funda tem {a}% da energia de uma bala .22 LR, mas {b} vezes o momento: ela não fura, ela quebra.', 'A sling stone has {a}% of the energy of a .22 LR bullet, but {b} times the momentum: it does not pierce, it breaks.', {
              a: num((energia(PEDRA) / energia(p22)) * 100),
              b: num(momento(PEDRA) / momento(p22), 1),
            })}
          </p>
          <div className="barras" role="img" aria-label={tr('Energia de cada projétil, escala logarítmica', 'Energy of each projectile, log scale')}>
            {comparar.map((p) => (
              <div key={p.id} className={`barra g-${p.grupo}`}>
                <span className="barra-nome">{p.nome}</span>
                <span className="barra-trilho">
                  <i style={{ width: `${(Math.log10(energia(p)) / max) * 100}%` }} />
                </span>
                <span className="m">{num(energia(p))} J</span>
              </div>
            ))}
          </div>
          <a className="btn" href={link('fisica')}>
            {tr('Comparar e editar', 'Compare and edit')}
            <IconeSeta size={18} />
          </a>
        </section>

        <section className="home-trecho" aria-labelledby="h-guia">
          <h2 id="h-guia">
            <a href={link('guia')}>{NOMES.guia}</a>
          </h2>
          <p className="home-sub">
            {tr('Sua funda, na sua altura: {r} cm de retenção, {s} cm de soltura, {d} mm de espessura. {f} de 10 passos feitos.', 'Your sling, at your height: {r} cm retention cord, {s} cm release cord, {d} mm thick. {f} of 10 steps done.', {
              r: c.ret,
              s: c.rel,
              d: num(c.mm, 1),
              f: feitos,
            })}
          </p>
          <div className="fig">
            <Anatomia c={c} almas={e.almas} />
          </div>
          <a className="btn primary" href={link('guia', 'calc')}>
            {tr('Abrir a calculadora', 'Open the calculator')}
            <IconeSeta size={18} />
          </a>
        </section>
      </div>
    </>
  )
}
