import { useEffect, useRef, type ReactNode } from 'react'
import { num, tr } from '../i18n'
import type { Calculo } from '../model/calc'
import { materialPorId } from '../model/materiais'
import { tamanhoPorId } from '../model/tamanhos'
import { link } from '../rota'
import type { Estado } from '../store'
import { Ajuste } from '../ui/Ajuste'
import { Calculadora, ListaCorte, Medidas } from '../ui/Calculadora'
import { Checklist, itensChecklist, marcar } from '../ui/Checklist'
import { IconeOk, IconeSeta } from '../ui/Icones'
import { PranchaFunda } from '../ui/Prancha'
import { passos } from '../ui/Passos'
import { Trancas } from '../ui/Trancas'

type Fase = 'info' | 'cortes' | 'fabricacao' | 'teste'
const FASES: Record<Fase, string> = {
  info: tr('Informações básicas', 'Basic info'),
  cortes: tr('Cortes', 'Cutting'),
  fabricacao: tr('Fabricação', 'Making'),
  teste: tr('Ajuste e teste', 'Fit and test'),
}
type Passo = { id: string; fase: Fase; titulo: string; tempo?: string; conteudo: ReactNode }
// âncoras antigas (guia em página única) caem na etapa certa
const ALIAS: Record<string, string> = { calc: 'funda', anatomia: 'funda', trancas: 'treinar', passos: 'cortar', ajuste: 'esticar', checklist: 'pronto' }

type Props = { e: Estado; set: (e: Estado) => void; c: Calculo; feitos: string[]; setFeitos: (f: string[]) => void; ancora?: string }

export function Guia({ e, set, c, feitos, setFeitos, ancora }: Props) {
  const mat = materialPorId(e.materialId)
  const tam = tamanhoPorId(e.tamanho)
  const fab = passos(e, c)
  const corte = fab[0]

  // cada etapa mostra só o que precisa; o id é o mesmo do item da checklist que ela conclui
  const etapas: Passo[] = [
    {
      id: 'funda',
      fase: 'info',
      titulo: tr('A sua funda', 'Your sling'),
      conteudo: (
        <>
          <p>{tr('Escolha a corda e o tamanho e digite sua altura. Todas as medidas das próximas etapas mudam para você e ficam salvas neste navegador.', 'Pick the cord and the size and enter your height. Every measurement in the next steps adapts to you and is saved in this browser.')}</p>
          <Calculadora e={e} set={set} />
          <h3>{tr('Anatomia', 'Anatomy')}</h3>
          <p>{tr('A corda fica mais grossa perto da bolsa e afina até a ponta. Isso dá peso onde a pedra está e faz a ponta andar mais rápido, como um chicote.', 'The cord is thicker near the pouch and tapers to the tip. That puts weight where the stone is and makes the tip move faster, like a whip.')}</p>
          <PranchaFunda c={c} almas={e.almas} />
          <Medidas c={c} />
        </>
      ),
    },
    {
      id: 'cortar',
      fase: 'cortes',
      titulo: corte.titulo,
      tempo: corte.tempo,
      conteudo: (
        <>
          <ListaCorte e={e} c={c} />
          {corte.conteudo}
        </>
      ),
    },
    {
      id: 'treinar',
      fase: 'fabricacao',
      titulo: tr('Treinar a trança', 'Practice the braid'),
      tempo: tr('≈ 15 min', '≈ 15 min'),
      conteudo: (
        <>
          <p>{tr('Pratique 10 cm com sobras antes de começar. Cada cor é um fio. Linha cheia e grossa = o fio passa por cima. Linha clara e fina = o fio passa por trás.', 'Practice 10 cm with scraps before you start. Each color is a strand. Thick solid line = the strand passes over. Thin pale line = it passes behind.')}</p>
          <Trancas inicial={String(e.tranca) as '3' | '4' | '8'} />
        </>
      ),
    },
    ...fab.slice(1).map((p) => ({ ...p, fase: 'fabricacao' as const })),
    { id: 'esticar', fase: 'teste', titulo: tr('Esticar, ajustar e testar', 'Stretch, fit and test'), conteudo: <Ajuste /> },
    {
      id: 'pronto',
      fase: 'teste',
      titulo: tr('Checklist final', 'Final checklist'),
      conteudo: (
        <>
          <Checklist e={e} c={c} feitos={feitos} setFeitos={setFeitos} />
          <Medidas c={c} />
        </>
      ),
    },
  ]

  const pedido = ancora && (ALIAS[ancora] ?? ancora)
  const i = Math.max(0, etapas.findIndex((p) => p.id === pedido))
  const atual = etapas[i]
  const itens = itensChecklist(e, c)
  const item = itens.find((x) => x.id === atual.id)
  const feito = (id: string) => feitos.includes(id)
  const concluidos = itens.filter((x) => feito(x.id)).length
  const nav = useRef<HTMLDivElement>(null)
  useEffect(() => {
    // no celular as etapas são uma faixa horizontal: centraliza a atual
    const n = nav.current
    const a = n?.querySelector<HTMLElement>('[aria-current="step"]')
    if (n && a && n.scrollWidth > n.clientWidth) n.scrollLeft = a.offsetLeft - n.offsetLeft - n.clientWidth / 2 + a.clientWidth / 2
  }, [i])
  // troca de etapa: o teclado e o leitor de tela seguem para o título novo
  const etapaAntes = useRef(i)
  useEffect(() => {
    if (etapaAntes.current !== i) document.getElementById('wiz-titulo')!.focus({ preventScroll: true })
    etapaAntes.current = i
  }, [i])
  const ant = etapas[i - 1]
  const prox = etapas[i + 1]

  return (
    <>
      <header className="cabeca">
        <p className="inv mono">{tr('III · guia de montagem', 'III · build guide')}</p>
        <h1 id="titulo-guia">{tr('Guia de montagem', 'Build guide')}</h1>
        <p className="olho">{tr('Do rolo de barbante até a ponta que estala, uma etapa por vez. Marque cada etapa ao terminar: o progresso fica salvo.', 'From a roll of twine to a tip that cracks, one step at a time. Tick each step when you finish: progress is saved.')}</p>
        <p className="mono muted" style={{ marginTop: 12 }}>
          {mat ? mat.nome : tr('Corda personalizada', 'Custom cord')} · {num(c.d, 1)} mm · {num(e.roloM)} m · {tam.nome}
        </p>
      </header>

      <div id={atual.id} className="conteudo wizard">
        <nav className="wiz-nav" aria-label={tr('Etapas do guia', 'Guide steps')}>
          <p className="mono wiz-progresso">
            {tr('{f} de {t} concluídas', '{f} of {t} done', { f: concluidos, t: itens.length })}
            <span className="meter">
              <i style={{ width: `${(concluidos / itens.length) * 100}%` }} />
            </span>
          </p>
          <div ref={nav} className="wiz-fases">
            {(Object.keys(FASES) as Fase[]).map((f) => (
              <div key={f}>
                <p className="mono wiz-fase">{FASES[f]}</p>
                <ol>
                  {etapas.map((p, n) =>
                    p.fase !== f ? null : (
                      <li key={p.id}>
                        <a href={link('guia', p.id)} aria-current={n === i ? 'step' : undefined} className={feito(p.id) ? 'feito' : undefined}>
                          <span className="wiz-n mono">{feito(p.id) ? <IconeOk size={14} /> : n + 1}</span>
                          {p.titulo}
                        </a>
                      </li>
                    ),
                  )}
                </ol>
              </div>
            ))}
          </div>
        </nav>

        <section className="wiz-etapa" aria-labelledby="wiz-titulo">
          <p className="inv mono">
            {FASES[atual.fase]} · {tr('etapa {n} de {t}', 'step {n} of {t}', { n: i + 1, t: etapas.length })}
            {atual.tempo && ` · ${atual.tempo}`}
          </p>
          <h2 id="wiz-titulo" tabIndex={-1}>{atual.titulo}</h2>
          {atual.conteudo}

          {item && (
            <label className={`concluido${feito(item.id) ? ' sim' : ''}`}>
              <input type="checkbox" checked={feito(item.id)} onChange={(ev) => setFeitos(marcar(feitos, item.id, ev.target.checked))} />
              <span>
                <b>{tr('Etapa concluída', 'Step done')}</b> · {item.txt}
              </span>
            </label>
          )}

          <div className="wiz-botoes">
            {ant ? (
              <a className="btn" href={link('guia', ant.id)}>
                <IconeSeta size={18} className="volta" />
                {tr('Anterior', 'Back')}
              </a>
            ) : (
              <span />
            )}
            {prox && (
              <a className="btn primary" href={link('guia', prox.id)} onClick={() => item && !feito(item.id) && setFeitos(marcar(feitos, item.id, true))}>
                {item && !feito(item.id) ? tr('Concluir e seguir', 'Done, next') : tr('Próximo', 'Next')}: {prox.titulo}
                <IconeSeta size={18} />
              </a>
            )}
          </div>
        </section>
      </div>
    </>
  )
}
