import { num, tr } from '../i18n'
import type { Calculo } from '../model/calc'
import { materialPorId } from '../model/materiais'
import { tamanhoPorId } from '../model/tamanhos'
import type { Estado } from '../store'
import { Ajuste } from '../ui/Ajuste'
import { Calculadora } from '../ui/Calculadora'
import { Checklist } from '../ui/Checklist'
import { Faixa } from '../ui/Faixa'
import { Anatomia } from '../ui/Figuras'
import { Passos } from '../ui/Passos'
import { Trancas } from '../ui/Trancas'

export function Guia({ e, set, c, feitos, setFeitos }: { e: Estado; set: (e: Estado) => void; c: Calculo; feitos: string[]; setFeitos: (f: string[]) => void }) {
  const mat = materialPorId(e.materialId)
  const tam = tamanhoPorId(e.tamanho)
  return (
    <>
      <section className="campo" aria-labelledby="titulo-guia" style={{ marginTop: 0 }}>
        <div className="campo-dentro">
          <h1 id="titulo-guia">{tr('Guia', 'Guide')}</h1>
          <p className="lead">
            {tr('Do rolo de barbante até a ponta que estala. Escolha a corda e o tamanho, digite sua altura: todas as medidas mudam para você e ficam salvas neste navegador.', 'From a roll of twine to a tip that cracks. Pick the cord and the size, enter your height: every measurement adapts to you and is saved in this browser.')}
          </p>
          <p className="guia-resumo m">
            {mat ? mat.nome : tr('Corda personalizada', 'Custom cord')} · {num(c.d, 1)} mm · {num(e.roloM)} m · {tam.nome}
          </p>
        </div>
      </section>
      <Faixa linhas={7} cores={['alpaca', 'anil', 'lana', 'chilca']} />

      <div className="conteudo">
        <section id="anatomia">
          <h2>{tr('Anatomia da sua funda', 'Anatomy of your sling')}</h2>
          <p>{tr('A corda fica mais grossa perto da bolsa e afina até a ponta. Isso dá peso onde a pedra está e faz a ponta andar mais rápido, como um chicote.', 'The cord is thicker near the pouch and tapers to the tip. That puts weight where the stone is and makes the tip move faster, like a whip.')}</p>
          <div className="fig">
            <Anatomia c={c} almas={e.almas} />
          </div>
        </section>

        <section id="calc">
          <h2>{tr('Calculadora de corte', 'Cutting calculator')}</h2>
          <Calculadora e={e} set={set} c={c} />
        </section>

        <section id="trancas">
          <h2>{tr('As tranças', 'The braids')}</h2>
          <p>{tr('Pratique 10 cm com sobras antes de cortar. Cada cor é um fio. Linha cheia e grossa = o fio passa por cima. Linha clara e fina = o fio passa por trás.', 'Practice 10 cm with scraps before cutting. Each color is a strand. Thick solid line = the strand passes over. Thin pale line = it passes behind.')}</p>
          <Trancas />
        </section>

        <section id="passos">
          <h2>{tr('Passo a passo', 'Step by step')}</h2>
          <p className="muted">{tr('Montagem: 3 a 4 horas no total.', 'Assembly: 3 to 4 hours in total.')}</p>
          <Passos e={e} c={c} />
        </section>

        <section id="ajuste">
          <h2>{tr('Ajuste e teste', 'Fit and test')}</h2>
          <Ajuste />
        </section>

        <section id="checklist">
          <h2>{tr('Checklist', 'Checklist')}</h2>
          <Checklist e={e} c={c} feitos={feitos} setFeitos={setFeitos} />
        </section>
      </div>
    </>
  )
}
