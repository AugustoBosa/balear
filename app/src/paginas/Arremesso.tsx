import { useEffect, useState } from 'react'
import { acesso, ouvirAcesso } from '../acesso'
import { tr } from '../i18n'
import { EPOCAS, FASES, NIVEIS, TEXTOS, TREINO } from '../dados/mecanicas'
import { MECANICAS, mecanica, type IdMecanica } from '../model/mecanicas'
import { link } from '../rota'
import { Arremessador, NOME_CAMERA, type Camera } from '../ui/Arremessador'
import { IconePausar, IconeProximo, IconeTocar } from '../ui/Icones'

const celular = () => matchMedia('(max-width: 600px)').matches
const CICLO_S = 2.4 // um ciclo em velocidade real, segundos
const LENTOS = [1, 3, 8]
const VISTAS: Camera[] = ['lado', 'frente', 'cima', '3d']
const LEGENDA_CAMERA: Record<Camera, string> = {
  lado: tr('de lado: alvo à direita', 'side: target to the right'),
  frente: tr('de frente: o alvo é você', 'front: you are the target'),
  cima: tr('de cima: alvo à direita', 'top: target to the right'),
  '3d': tr('3D: arraste para girar, dois cliques volta', '3D: drag to rotate, double-click resets'),
}

/** t do ciclo avançando com requestAnimationFrame enquanto `tocando` */
function useFase(tocando: boolean, lento: number) {
  const [t, setT] = useState(0)
  useEffect(() => {
    if (!tocando) return
    let antes = performance.now()
    let id = requestAnimationFrame(function passo(agora) {
      setT((x) => (x + Math.max(0, agora - antes) / 1000 / (CICLO_S * lento)) % 1)
      antes = agora
      id = requestAnimationFrame(passo)
    })
    return () => cancelAnimationFrame(id)
  }, [tocando, lento])
  return [t, setT] as const
}

export function Arremesso({ ancora }: { ancora?: string }) {
  const [id, setId] = useState<IdMecanica>(() => (MECANICAS.some((m) => m.id === ancora) ? (ancora as IdMecanica) : 'underhand'))
  const [tocando, setTocando] = useState(!acesso.movimento)
  const [lento, setLento] = useState(3)
  const [vista, setVista] = useState<Camera | 'todas'>(() => (celular() ? mecanica(id).vista : 'todas'))
  const [t, setT] = useFase(tocando, lento)
  // ligou "menos movimento" com a animação rodando: pausa
  useEffect(() => ouvirAcesso(() => acesso.movimento && setTocando(false)), [])
  const m = mecanica(id)
  const x = TEXTOS[id]
  // o giro começa logo depois da preparação, não só no quadro que o representa
  const fase = m.fases.reduce((f, ft, i) => (t >= (i === 1 ? m.fases[0] + 0.08 : ft - 0.04) ? i : f), 0)
  const proximo = m.fases.find((ft) => ft > t + 0.001) ?? m.fases[0]

  const escolher = (novo: IdMecanica) => {
    setId(novo)
    setT(0)
    // no celular, uma vista por vez: abre na que mostra melhor o plano do giro
    if (vista === 'lado' || vista === 'cima') setVista(mecanica(novo).vista)
    // link compartilhável sem disparar a rolagem da troca de rota
    history.replaceState(null, '', link('arremesso', novo))
  }

  return (
    <>
      <header className="cabeca">
        <p className="inv mono">{tr('IV · arremesso', 'IV · throwing')}</p>
        <h1>{tr('Mecânicas de arremesso', 'Throwing techniques')}</h1>
        <p className="olho">
          {tr(
            'Seis formas de girar e soltar, das que se ensinam hoje às descritas por autores antigos. Cada uma em câmera lenta e em quatro quadros, para estudar o gesto e depois treinar.',
            'Six ways to spin and release, from those taught today to those described by ancient authors. Each one in slow motion and in four frames, to study the motion and then practice.',
          )}
        </p>
      </header>

      <div className="conteudo">
        <div className="seg filtro" role="group" aria-label={tr('Escolher mecânica', 'Choose technique')}>
          {MECANICAS.map((mm) => (
            <button key={mm.id} type="button" aria-pressed={id === mm.id} onClick={() => escolher(mm.id)}>
              {TEXTOS[mm.id].nome} <span className="mono muted">· {EPOCAS[TEXTOS[mm.id].epoca]}</span>
            </button>
          ))}
        </div>

        <div className="mecanica">
          <figure className="prancha palco">
            <span className="prancha-num mono">{tr('Prancha {n}', 'Plate {n}', { n: MECANICAS.indexOf(m) + 5 })}</span>
            <div className="seg vistas" role="group" aria-label={tr('Vista', 'View')}>
              {(['todas', ...VISTAS] as const).map((v) => (
                <button key={v} type="button" aria-pressed={vista === v} onClick={() => setVista(v)}>
                  {v === 'todas' ? tr('todas', 'all') : NOME_CAMERA[v]}
                </button>
              ))}
            </div>
            <div className={vista === 'todas' ? 'vistas-grade' : undefined}>
              {(vista === 'todas' ? VISTAS : [vista]).map((v) => (
                <figure key={v} className="vista">
                  <Arremessador m={m} t={t} camera={v} proporcao={vista !== 'todas' && celular() ? 1 : undefined} rotulo={tr('{n}, vista: {v}', '{n}, view: {v}', { n: x.nome, v: NOME_CAMERA[v] })} />
                  <figcaption className="mono">{LEGENDA_CAMERA[v]}</figcaption>
                </figure>
              ))}
            </div>
            <figcaption>
              <span className="mono">{FASES[fase]}</span>
              <span>{tr('rastro verde: caminho da bolsa · círculo: ponto de soltura', 'green trail: pouch path · circle: release point')}</span>
            </figcaption>
            <input
              className="linha-tempo"
              type="range"
              min={0}
              max={0.999}
              step={0.001}
              value={t}
              aria-label={tr('Posição no movimento', 'Position in the motion')}
              aria-valuetext={FASES[fase]}
              onChange={(ev) => (setTocando(false), setT(+ev.target.value))}
            />
            <div className="controls">
              <button className="btn primary" type="button" onClick={() => setTocando(!tocando)}>
                {tocando ? <IconePausar size={18} /> : <IconeTocar size={18} />}
                {tocando ? tr('Pausar', 'Pause') : tr('Tocar', 'Play')}
              </button>
              <button className="btn" type="button" onClick={() => (setTocando(false), setT(proximo))}>
                <IconeProximo size={18} />
                {tr('Próximo quadro', 'Next frame')}
              </button>
              <div className="seg" role="group" aria-label={tr('Velocidade', 'Speed')}>
                {LENTOS.map((l) => (
                  <button key={l} type="button" aria-pressed={lento === l} onClick={() => setLento(l)}>
                    {l === 1 ? tr('real', 'real') : `${l}× ${tr('lento', 'slow')}`}
                  </button>
                ))}
              </div>
            </div>
          </figure>

          <div>
            <h2>{x.nome}</h2>
            {x.incerto && <p className="incerto mono">{x.incerto}</p>}
            <p>{x.resumo}</p>
            <dl className="ficha">
              <div>
                <dt>{tr('Época', 'Era')}</dt>
                <dd>{EPOCAS[x.epoca]}</dd>
              </div>
              <div>
                <dt>{tr('Nível', 'Level')}</dt>
                <dd>{NIVEIS[x.nivel]}</dd>
              </div>
              <div>
                <dt>{tr('Plano do giro', 'Spin plane')}</dt>
                <dd>{x.plano}</dd>
              </div>
              <div>
                <dt>{tr('Voltas', 'Turns')}</dt>
                <dd>{x.voltas}</dd>
              </div>
            </dl>
            <p className="fonte mono">
              {tr('Fonte:', 'Source:')} {x.fonte}
            </p>
          </div>
        </div>

        <section aria-labelledby="quadros">
          <h2 id="quadros">{tr('Quadro a quadro', 'Frame by frame')}</h2>
          <ol className="quadros">
            {m.fases.map((ft, i) => (
              <li key={i} aria-current={fase === i ? 'step' : undefined}>
                <button type="button" className="quadro" aria-label={tr('Ver quadro: {f}', 'Show frame: {f}', { f: FASES[i] })} onClick={() => (setTocando(false), setT(ft))}>
                  <Arremessador m={m} t={ft} camera={m.vista} rastro={0.18} orbita={false} rotulo={`${x.nome}: ${FASES[i]}`} />
                </button>
                <p className="mono">
                  {'abcd'[i]} · {FASES[i]}
                </p>
                <p>{x.passos[i]}</p>
              </li>
            ))}
          </ol>
          <h3>{tr('Erros comuns', 'Common mistakes')}</h3>
          <ul>
            {x.erros.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="treino">
          <h2 id="treino">{tr('Roteiro de treino', 'Practice plan')}</h2>
          <p className="muted">{tr('Vale para qualquer mecânica. Comece pela por baixo.', 'Works for any technique. Start with underhand.')}</p>
          <ol>
            {TREINO.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ol>
          <div className="danger">
            <b>{tr('Segurança.', 'Safety.')}</b>{' '}
            {tr(
              'Uma pedra de funda fere gravemente e pode matar. Treine em área aberta, sem ninguém num arco de 180° à frente nem a 10 m atrás: soltura errada manda a pedra para trás. Nunca mire em pessoas, animais, janelas ou carros.',
              'A sling stone can seriously injure and can kill. Practice in open ground, with no one in a 180° arc in front or within 10 m behind: a bad release sends the stone backward. Never aim at people, animals, windows or cars.',
            )}
          </div>
        </section>
      </div>
    </>
  )
}
