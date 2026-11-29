import { useEffect, useState } from 'react'
import { tr } from './i18n'
import { calc } from './model/calc'
import { Guia } from './paginas/Guia'
import { Inicio } from './paginas/Inicio'
import { useRota } from './rota'
import { carregarChecklist, carregarEstado, carregarTema, salvarChecklist, salvarEstado, salvarTema, type Estado } from './store'
import { COR_PAGINA, NOMES, Nav } from './ui/Nav'

export default function App() {
  const { rota } = useRota()
  const [e, setE] = useState<Estado>(carregarEstado)
  const [feitos, setFeitos] = useState<string[]>(carregarChecklist)
  const [tema, setTema] = useState(carregarTema)
  const c = calc(e)

  useEffect(() => void salvarEstado(e), [e])
  useEffect(() => void salvarChecklist(feitos), [feitos])
  useEffect(() => {
    if (tema) document.documentElement.dataset.theme = tema === 'escuro' ? 'dark' : 'light'
  }, [tema])
  useEffect(() => {
    document.title = rota ? `${NOMES[rota]} · Balear` : tr('Balear — a funda: história, física e como fazer', 'Balear — the sling: history, physics and how to make one')
  }, [rota])

  const alternarTema = () => {
    const escuroAgora = tema ? tema === 'escuro' : matchMedia('(prefers-color-scheme: dark)').matches
    const novo = escuroAgora ? 'claro' : 'escuro'
    setTema(novo)
    salvarTema(novo)
  }

  return (
    <div style={{ ['--tinta-pagina' as string]: COR_PAGINA[rota] }}>
      <Nav rota={rota} alternarTema={alternarTema} />
      <main>
        {rota === '' && <Inicio e={e} set={setE} feitos={feitos.length} />}
        {rota === 'guia' && <Guia e={e} set={setE} c={c} feitos={feitos} setFeitos={setFeitos} />}
        {(rota === 'historia' || rota === 'fisica') && (
          <section className={`campo${rota === 'historia' ? ' campo-qolle' : ''}`} style={{ marginTop: 0 }}>
            <div className="campo-dentro">
              <h1>{NOMES[rota]}</h1>
              <p className="lead">{tr('Esta página está sendo construída.', 'This page is being built.')}</p>
            </div>
          </section>
        )}
      </main>
      <footer className="rodape">
        <div>
          {tr(
            'Balear é gratuito e de código aberto (MIT). Uma funda lança pedras com força para ferir gravemente: treine em área aberta e nunca mire em pessoas ou animais.',
            'Balear is free and open source (MIT). A sling throws stones hard enough to cause serious injury: practice in open ground and never aim at people or animals.',
          )}{' '}
          <a href="https://github.com/AugustoBosa/sling">GitHub</a>
        </div>
      </footer>
    </div>
  )
}
