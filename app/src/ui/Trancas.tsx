import { useEffect, useState } from 'react'
import { acesso, ouvirAcesso } from '../acesso'
import { tr } from '../i18n'
import { ALTURA_LINHA, CORES, TOPO, explicar, gerar, intro, nomeCor, regra, titulo, type Linha, type TipoTranca } from '../braid/engine'
import { T } from './fig'
import { IconePausar, IconeProximo, IconeRecomecar, IconeTocar } from './Icones'

const MAX_LINHAS = 9

/** Uma linha da trança em 3 camadas: por trás, passivos, por cima. `entre` vai entre trás e passivos (a alma). */
function Camadas({ l, entre }: { l: Linha; entre?: React.ReactNode }) {
  const seg = (camada: 'b' | 'm' | 'f') =>
    l.segs
      .filter((s) => s.camada === camada)
      .map((s, i) =>
        camada === 'b' ? (
          <path key={camada + i} d={s.d} stroke={s.cor} strokeWidth={3.5} opacity={0.55} fill="none" strokeLinecap="round" pathLength={1} />
        ) : (
          <g key={camada + i}>
            <path d={s.d} stroke="var(--panel)" strokeWidth={12} fill="none" strokeLinecap="round" pathLength={1} />
            <path d={s.d} stroke={s.cor} strokeWidth={7} fill="none" strokeLinecap="round" pathLength={1} />
          </g>
        ),
      )
  return (
    <>
      {seg('b')}
      {entre}
      {seg('m')}
      {seg('f')}
    </>
  )
}

/** Player com controles: um cruzamento por vez ou tocando sozinho. */
export function Trancas({ inicial = '4' }: { inicial?: TipoTranca }) {
  const [tipo, setTipo] = useState<TipoTranca>(inicial)
  const [qtd, setQtd] = useState(4)
  const [tocando, setTocando] = useState(!acesso.movimento)

  // ligou "menos movimento" com a animação rodando: pausa
  useEffect(() => ouvirAcesso(() => acesso.movimento && setTocando(false)), [])

  useEffect(() => {
    if (!tocando) return
    const t = setInterval(() => setQtd((q) => (q >= 40 ? 1 : q + 1)), 1600)
    return () => clearInterval(t)
  }, [tocando])

  const linhas = gerar(tipo, qtd)
  const ultima = linhas[linhas.length - 1]
  const desloc = Math.max(0, qtd - MAX_LINHAS) * ALTURA_LINHA
  const tipos: TipoTranca[] = ['3', '4', '8', 'f4']
  const rotuloTipo = { '3': tr('3 fios (chata)', '3 strands (flat)'), '4': tr('4 redonda', '4 round'), '8': tr('8 redonda', '8 round'), f4: tr('4 chata (bolsa)', '4 flat (pouch)') }

  return (
    <>
      <div className="seg" role="group" aria-label={tr('Escolher trança', 'Choose braid')} style={{ marginBottom: 14 }}>
        {tipos.map((t) => (
          <button key={t} type="button" aria-pressed={t === tipo} onClick={() => (setTipo(t), setQtd(4))}>
            {rotuloTipo[t]}
          </button>
        ))}
      </div>
      <div className="player">
        <div className="stage">
          <svg viewBox="0 0 220 470" aria-label={tr('Animação da trança', 'Braid animation')}>
            <g className="mov" style={{ transform: `translateY(${-desloc}px)` }}>
              {linhas.map((l, i) => (
                <g key={`${tipo}-${i}`} className={i === linhas.length - 1 && !acesso.movimento ? 'nova' : undefined}>
                  <Camadas l={l} />
                </g>
              ))}
            </g>
            <rect x={0} y={-500} width={220} height={500 + TOPO - 4} fill="var(--panel)" />
            <rect x={40} y={TOPO - 16} width={140} height={14} rx={3} fill="var(--rami-d)" />
          </svg>
        </div>
        <div>
          <h3>{titulo(tipo)}</h3>
          <p>{intro(tipo)}</p>
          <div className="controls">
            <button className="btn primary" type="button" onClick={() => setTocando(!tocando)}>
              {tocando ? <IconePausar size={18} /> : <IconeTocar size={18} />}
              {tocando ? tr('Pausar', 'Pause') : tr('Tocar', 'Play')}
            </button>
            <button className="btn" type="button" onClick={() => (setTocando(false), setQtd((q) => q + 1))}>
              <IconeProximo size={18} />
              {tr('Próximo passo', 'Next step')}
            </button>
            <button className="btn" type="button" onClick={() => (setTocando(false), setQtd(1))}>
              <IconeRecomecar size={18} />
              {tr('Recomeçar', 'Restart')}
            </button>
          </div>
          <div className="say" aria-live="polite">
            <span className="dot" style={{ background: CORES[ultima.ativo] }} />
            {explicar(tipo, ultima.lado, nomeCor(ultima.ativo))}
          </div>
          <p className="legend">
            {tr('Contagem: {n} cruzamentos. Regra: {r}', 'Count: {n} crossings. Rule: {r}', { n: qtd, r: regra(tipo) })}
          </p>
        </div>
      </div>
    </>
  )
}

/** Redonda de 4 com a alma entrando no 3º cruzamento; repete sozinha só com CSS. */
export function TrancaComAlma() {
  // fio amarelo vira verde para não confundir com a alma amarela
  const linhas = gerar('4', MAX_LINHAS, (id) => (id === 2 ? CORES[4] : CORES[id]))
  const rot = (i: number, y0: number) =>
    i === 2 ? (
      <>
        <path d={`M110 ${y0 - 14}V${y0}`} stroke="var(--alma)" strokeWidth={6} strokeLinecap="round" />
        <T x={178} y={y0 + 10} a="start" s={13} cor="var(--mark)">{tr('← alma entra', '← core goes')}</T>
        <T x={178} y={y0 + 26} a="start" s={13} cor="var(--mark)">{tr('no meio', 'in the middle')}</T>
      </>
    ) : i === 4 ? (
      <>
        <T x={178} y={y0 + 14} a="start" s={13} cor="var(--ok)">{tr('3 cruzamentos:', '3 crossings:')}</T>
        <T x={178} y={y0 + 30} a="start" s={13} cor="var(--ok)">{tr('presa. Corte o', 'locked. Cut the')}</T>
        <T x={178} y={y0 + 46} a="start" s={13} cor="var(--ok)">{tr('rabo de 1 cm', '1 cm tail')}</T>
      </>
    ) : i === 7 ? (
      <>
        <T x={178} y={y0 + 14} a="start" s={13}>{tr('fios giram em', 'strands wrap')}</T>
        <T x={178} y={y0 + 30} a="start" s={13}>{tr('volta da alma', 'around the core')}</T>
      </>
    ) : null
  return (
    <figure className="fig anim">
      <svg viewBox="0 0 364 470" role="img" aria-label={tr('Animação: alma entrando no meio da trança redonda de 4', 'Animation: core going into the middle of a 4-strand round braid')} style={{ maxHeight: 470, margin: '0 auto' }}>
        <rect x={40} y={14} width={140} height={14} rx={3} fill="var(--rami-d)" />
        {linhas.map((l, i) => (
          <g key={i} className={`r r${i}`}>
            <Camadas
              l={l}
              entre={
                i >= 2 && (
                  <>
                    <path d={`M110 ${l.y0}V${l.y1}`} stroke="#1b1407" strokeWidth={9} opacity={0.35} />
                    <path d={`M110 ${l.y0}V${l.y1}`} stroke="var(--alma)" strokeWidth={6} />
                  </>
                )
              }
            />
            {rot(i, l.y0)}
          </g>
        ))}
      </svg>
      <figcaption>
        {tr(
          'Animação: a alma (amarela) entra no 3º cruzamento. Fio que passa por trás cobre a alma por trás; fio que passa por cima cobre pela frente. Ela some dentro da corda.',
          'Animation: the core (yellow) goes in at the 3rd crossing. A strand passing behind covers it from behind; a strand passing over covers it from the front. It disappears inside the cord.',
        )}
      </figcaption>
    </figure>
  )
}
