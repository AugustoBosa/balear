import { useState } from 'react'
import { tr } from '../i18n'
import { REGIOES, USOS, VERBETES, type Regiao } from '../dados/historia'
import { link } from '../rota'

export function Historia() {
  const [regiao, setRegiao] = useState<Regiao | 'todas'>('todas')
  const lista = VERBETES.filter((v) => regiao === 'todas' || v.regiao === regiao)
  const inv = (i: number) => `H-${String(VERBETES.indexOf(lista[i]) + 1).padStart(2, '0')}`

  return (
    <>
      <header className="cabeca">
        <p className="inv mono">{tr('I · história e povos', 'I · history and peoples')}</p>
        <h1>{tr('História e povos', 'History and peoples')}</h1>
        <p className="olho">
          {tr(
            'A funda é uma das armas de longo alcance mais antigas e espalhadas do mundo. Foi ferramenta de pastor e de caçador, e arma de guerra que matou e mutilou por milênios. Cada verbete abaixo cita sua fonte; o que é leitura provável, e não prova, está marcado.',
            'The sling is one of the oldest and most widespread ranged weapons in the world. It was a herder\'s and hunter\'s tool, and a weapon of war that killed and maimed for millennia. Every entry below cites its source; what is a probable reading, not proof, is marked.',
          )}
        </p>
      </header>

      <div className="conteudo">
        <div className="seg filtro abas" role="group" aria-label={tr('Filtrar por região', 'Filter by region')}>
          <button type="button" aria-pressed={regiao === 'todas'} onClick={() => setRegiao('todas')}>
            {tr('Todas as regiões', 'All regions')}
          </button>
          {(Object.keys(REGIOES) as Regiao[]).map((r) => (
            <button key={r} type="button" aria-pressed={regiao === r} onClick={() => setRegiao(r)}>
              {REGIOES[r]}
            </button>
          ))}
        </div>

        <ol className="regua" aria-label={tr('Linha do tempo', 'Timeline')}>
          {lista.map((v, i) => (
            <li key={v.id}>
              <a href={link('historia', v.id)} className="regua-ponto" onClick={() => document.getElementById(v.id)?.scrollIntoView()}>
                <span className="mono">{v.data}</span>
                <span className="regua-titulo">{v.titulo}</span>
              </a>
              <span className="mono regua-inv">{inv(i)}</span>
            </li>
          ))}
        </ol>

        <div className="verbetes">
          {lista.map((v, i) => (
            <article key={v.id} id={v.id} className="verbete">
              <dl className="verbete-ficha mono">
                <div>
                  <dt>{tr('Inv.', 'Inv.')}</dt>
                  <dd>{inv(i)}</dd>
                </div>
                <div>
                  <dt>{tr('Data', 'Date')}</dt>
                  <dd>{v.data}</dd>
                </div>
                <div>
                  <dt>{tr('Região', 'Region')}</dt>
                  <dd>{REGIOES[v.regiao]}</dd>
                </div>
                <div>
                  <dt>{tr('Uso', 'Use')}</dt>
                  <dd>{v.usos.map((u) => USOS[u]).join(', ')}</dd>
                </div>
              </dl>
              <div>
                <h2>{v.titulo}</h2>
                {v.incerto && <p className="incerto mono">{tr('leitura provável, não comprovada', 'probable reading, not proven')}</p>}
                <p>{v.texto}</p>
                <p className="fonte mono">
                  {tr('Fonte:', 'Source:')} {v.fonte}
                </p>
              </div>
            </article>
          ))}
        </div>

        <aside className="tip">
          {tr(
            'Textos resumidos para divulgação. Para pesquisa, vá às fontes citadas. Achou um erro ou tem uma fonte melhor? Abra uma issue no GitHub do projeto.',
            'Summaries for general readers. For research, go to the cited sources. Found an error or have a better source? Open an issue on the project GitHub.',
          )}
        </aside>
      </div>
    </>
  )
}
