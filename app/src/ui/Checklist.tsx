import { tr } from '../i18n'
import type { Calculo } from '../model/calc'
import type { Estado } from '../store'

/** lista de feitos com a etapa `id` marcada ou desmarcada */
export const marcar = (feitos: string[], id: string, sim: boolean) => (sim ? [...feitos, id] : feitos.filter((f) => f !== id))

/** Itens da checklist; o id de cada um é o mesmo da etapa do guia em que ele é feito. */
export function itensChecklist(e: Estado, c: Calculo) {
  return [
    { id: 'cortar', txt: tr('Cortar {n} pedaços de {L} cm', 'Cut {n} pieces of {L} cm', { n: c.pontas, L: c.L }) },
    { id: 'treinar', txt: tr('Treinar a trança com sobras', 'Practice the braid with scraps') },
    { id: 'laco', txt: tr('Laço: 10 cm trançado, dobrado, amarrado 2 cm', 'Loop: 10 cm braided, folded, whipped 2 cm') },
    { id: 'retencao', txt: tr('Retenção: {n} cm', 'Retention: {n} cm', { n: c.ret }) },
    ...(e.almas ? [{ id: 'alma', txt: tr('Alma antes da bolsa (15 cm)', 'Core before the pouch (15 cm)') }] : []),
    { id: 'bolsa', txt: tr('Bolsa: 2 tiras de 12 cm', 'Pouch: 2 bands of 12 cm') },
    { id: 'soltura', txt: tr('Soltura: {n} cm', 'Release: {n} cm', { n: c.rel }) },
    { id: 'afinar', txt: tr('Afinamento nos últimos 25 cm', 'Taper over the last 25 cm') },
    { id: 'ponta', txt: tr('Nó duplo + 5 cm trança fina + pincel 4 cm', 'Double knot + 5 cm thin braid + 4 cm tuft') },
    { id: 'esticar', txt: tr('Esticar 1 noite e testar com bolinha', 'Stretch overnight and test with a soft ball') },
  ]
}

export function Checklist({ e, c, feitos, setFeitos }: { e: Estado; c: Calculo; feitos: string[]; setFeitos: (f: string[]) => void }) {
  const itens = itensChecklist(e, c)
  const feitosVisiveis = itens.filter((i) => feitos.includes(i.id)).length
  const metade = Math.ceil(itens.length / 2)
  const lista = (parte: typeof itens) => (
    <ul className="check">
      {parte.map((i) => (
        <li key={i.id}>
          <label>
            <input type="checkbox" checked={feitos.includes(i.id)} onChange={(ev) => setFeitos(marcar(feitos, i.id, ev.target.checked))} />
            {i.txt}
          </label>
        </li>
      ))}
    </ul>
  )
  return (
    <>
      <p className="muted">{tr('{f} de {t} feitos. Fica salvo neste navegador.', '{f} of {t} done. Saved in this browser.', { f: feitosVisiveis, t: itens.length })}</p>
      <div className="two">
        {lista(itens.slice(0, metade))}
        {lista(itens.slice(metade))}
      </div>
      <div className="controls">
        <button className="btn" type="button" onClick={() => print()}>
          {tr('Imprimir checklist e medidas', 'Print checklist and measurements')}
        </button>
        <button className="btn" type="button" disabled={!feitos.length} onClick={() => setFeitos([])}>
          {tr('Limpar checklist', 'Clear checklist')}
        </button>
      </div>
    </>
  )
}
