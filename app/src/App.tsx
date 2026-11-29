import { useEffect, useState } from 'react'
import { num, tr } from './i18n'
import { calc } from './model/calc'
import { materialPorId } from './model/materiais'
import { tamanhoPorId } from './model/tamanhos'
import { carregarChecklist, carregarEstado, carregarTema, salvarChecklist, salvarEstado, salvarTema, type Estado } from './store'
import { Ajuste } from './ui/Ajuste'
import { Calculadora } from './ui/Calculadora'
import { Checklist } from './ui/Checklist'
import { Anatomia } from './ui/Figuras'
import { Passos } from './ui/Passos'
import { SeletorIdioma } from './ui/SeletorIdioma'
import { Trancas } from './ui/Trancas'

export default function App() {
  const [e, setE] = useState<Estado>(carregarEstado)
  const [feitos, setFeitos] = useState<string[]>(carregarChecklist)
  const [tema, setTema] = useState(carregarTema)
  const c = calc(e)
  const mat = materialPorId(e.materialId)

  useEffect(() => void salvarEstado(e), [e])
  useEffect(() => void salvarChecklist(feitos), [feitos])
  useEffect(() => {
    if (tema) document.documentElement.dataset.theme = tema === 'escuro' ? 'dark' : 'light'
  }, [tema])

  const alternarTema = () => {
    const escuroAgora = tema ? tema === 'escuro' : matchMedia('(prefers-color-scheme: dark)').matches
    const novo = escuroAgora ? 'claro' : 'escuro'
    setTema(novo)
    salvarTema(novo)
  }

  return (
    <>
      <div className="topo">
        <button className="btn" type="button" onClick={alternarTema} aria-label={tr('Alternar tema claro ou escuro', 'Toggle light or dark theme')}>
          ◐ {tr('Tema', 'Theme')}
        </button>
        <SeletorIdioma />
      </div>
      <main>
        <header className="hero">
          <div className="eyebrow">{tr('Guia de bancada · funda balear trançada', 'Workbench guide · braided Balearic sling')}</div>
          <h1>
            {tr('Funda', 'Sling')} <span>{tr('trançada', 'braided')}</span>
          </h1>
          <p className="lead">
            {tr(
              'Do rolo de barbante até a ponta que estala. Escolha a corda, o tamanho e digite sua altura: todas as medidas desta página mudam para você e ficam salvas neste navegador.',
              'From a roll of twine to a tip that cracks. Pick the cord, the size and enter your height: every measurement on this page adapts to you and is saved in this browser.',
            )}
          </p>
          <div className="ruler" aria-hidden="true" />
          <div className="label-card">
            <div>
              <b>{mat ? mat.nome : tr('Corda personalizada', 'Custom cord')}</b>
              <small>{tr('corda escolhida', 'chosen cord')}</small>
            </div>
            <div>
              <b>{num(c.d, 1)} mm</b>
              <small>{tr('por barbante (aprox., meça o seu)', 'per string (approx., measure yours)')}</small>
            </div>
            <div>
              <b>{num(e.roloM)} m</b>
              <small>{tr('no rolo · usa {u} m', 'on the roll · uses {u} m', { u: num(c.totalCm / 100, 1) })}</small>
            </div>
            <div>
              <b>{tamanhoPorId(e.tamanho).nome}</b>
              <small>{tamanhoPorId(e.tamanho).uso}</small>
            </div>
          </div>
        </header>

        <section id="anatomia">
          <div className="eyebrow">{tr('Visão geral', 'Overview')}</div>
          <h2>{tr('Anatomia da sua funda', 'Anatomy of your sling')}</h2>
          <p>{tr('A corda fica mais grossa perto da bolsa e afina até a ponta. Isso dá peso onde a pedra está e faz a ponta andar mais rápido, como um chicote.', 'The cord is thicker near the pouch and tapers to the tip. That puts weight where the stone is and makes the tip move faster, like a whip.')}</p>
          <div className="fig">
            <Anatomia c={c} almas={e.almas} />
          </div>
        </section>

        <section id="calc">
          <div className="eyebrow">{tr('Passo 0 · antes de cortar', 'Step 0 · before cutting')}</div>
          <h2>{tr('Calculadora de corte', 'Cutting calculator')}</h2>
          <Calculadora e={e} set={setE} c={c} />
        </section>

        <section id="trancas">
          <div className="eyebrow">{tr('Aprenda o movimento antes de cortar', 'Learn the move before cutting')}</div>
          <h2>{tr('As tranças', 'The braids')}</h2>
          <p>{tr('Pratique 10 cm com sobras. Cada cor é um fio. Linha cheia e grossa = o fio passa por cima. Linha clara e fina = o fio passa por trás.', 'Practice 10 cm with scraps. Each color is a strand. Thick solid line = the strand passes over. Thin pale line = it passes behind.')}</p>
          <Trancas />
        </section>

        <section id="passos">
          <div className="eyebrow">{tr('Montagem · ≈ 3 a 4 horas no total', 'Assembly · ≈ 3 to 4 hours in total')}</div>
          <h2>{tr('Passo a passo', 'Step by step')}</h2>
          <Passos e={e} c={c} />
        </section>

        <section id="ajuste">
          <div className="eyebrow">{tr('Antes do primeiro arremesso', 'Before the first throw')}</div>
          <h2>{tr('Ajuste e teste', 'Fit and test')}</h2>
          <Ajuste />
        </section>

        <section id="checklist">
          <div className="eyebrow">{tr('Marque o que já fez', 'Tick off what you have done')}</div>
          <h2>{tr('Checklist', 'Checklist')}</h2>
          <Checklist e={e} c={c} feitos={feitos} setFeitos={setFeitos} />
        </section>

        <footer>
          {tr(
            'Medidas são ponto de partida. Cada mão trança com tensão diferente: meça o consumo dos primeiros 10 cm e ajuste se precisar. Código aberto (MIT).',
            'Measurements are a starting point. Every hand braids with different tension: measure how much the first 10 cm use and adjust if needed. Open source (MIT).',
          )}{' '}
          <a href="https://github.com/AugustoBosa/sling">GitHub</a>
        </footer>
      </main>
    </>
  )
}
