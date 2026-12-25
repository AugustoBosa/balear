import { useEffect, useRef, useState } from 'react'
import { OPCOES, acesso, definirAcesso, type Opcao } from '../acesso'
import { tr } from '../i18n'
import { IconeAcesso } from './Icones'

const TEXTO: Record<Opcao, [string, string]> = {
  cores: [tr('Modo daltônico', 'Color blind mode'), tr('Cores que se diferenciam também pelo claro e escuro', 'Colors that also differ in light and dark')],
  contraste: [tr('Mais contraste', 'More contrast'), tr('Texto e contornos mais fortes', 'Stronger text and outlines')],
  movimento: [tr('Menos movimento', 'Less motion'), tr('Animações começam pausadas', 'Animations start paused')],
}

/** Acessibilidade ao lado do idioma: vale em todas as páginas e fica salvo. */
export function MenuAcesso() {
  const [aberto, setAberto] = useState(false)
  const raiz = useRef<HTMLDivElement>(null)
  const botao = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!aberto) return
    const fora = (e: PointerEvent) => !raiz.current?.contains(e.target as Node) && setAberto(false)
    addEventListener('pointerdown', fora)
    return () => removeEventListener('pointerdown', fora)
  }, [aberto])
  const nome = tr('Acessibilidade', 'Accessibility')
  return (
    <div
      className="acesso"
      ref={raiz}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && aberto) {
          setAberto(false)
          botao.current?.focus()
        }
      }}
    >
      <button ref={botao} type="button" className="btn-icone" aria-expanded={aberto} aria-label={nome} title={nome} onClick={() => setAberto(!aberto)}>
        <IconeAcesso />
      </button>
      {aberto && (
        <div className="acesso-lista" role="group" aria-label={nome}>
          {OPCOES.map((k) => (
            <button key={k} type="button" role="switch" aria-checked={acesso[k]} onClick={() => definirAcesso(k, !acesso[k])}>
              <span>
                {TEXTO[k][0]}
                <small>{TEXTO[k][1]}</small>
              </span>
              <span className="trilho" aria-hidden="true" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
