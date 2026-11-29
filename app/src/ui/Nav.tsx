import { tr } from '../i18n'
import { link, type Rota } from '../rota'
import { Faixa } from './Faixa'
import { IconeTema } from './Icones'
import { SeletorIdioma } from './SeletorIdioma'

export const NOMES: Record<Rota, string> = {
  '': tr('Início', 'Home'),
  historia: tr('História', 'History'),
  fisica: tr('Física', 'Physics'),
  guia: tr('Guia', 'Guide'),
}

/** marca: uma bolsa de funda com a pedra */
export const Marca = () => (
  <svg viewBox="0 0 32 20" aria-hidden="true">
    <path d="M1 10h7M24 10h7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M8 10c3-8 13-8 16 0c-3 8-13 8-16 0Z" fill="var(--cochinilla)" />
    <circle cx="16" cy="10" r="3.2" fill="var(--qolle)" />
  </svg>
)

export function Nav({ rota, alternarTema }: { rota: Rota; alternarTema: () => void }) {
  return (
    <header className="nav">
      <Faixa linhas={3} celula={3} motivo="zigue" cores={['alpaca', 'cochinilla', 'qolle', 'chilca', 'anil']} />
      <nav className="nav-linha" aria-label={tr('Principal', 'Main')}>
        <a className="marca" href={link('')} aria-current={rota === '' ? 'page' : undefined}>
          <Marca />
          Balear
        </a>
        <ul className="nav-links">
          {(['historia', 'fisica', 'guia'] as const).map((r) => (
            <li key={r}>
              <a href={link(r)} aria-current={rota === r ? 'page' : undefined} style={{ ['--tinta-pagina' as string]: COR_PAGINA[r] }}>
                {NOMES[r]}
              </a>
            </li>
          ))}
        </ul>
        <button className="btn-icone" type="button" onClick={alternarTema} aria-label={tr('Alternar tema claro ou escuro', 'Toggle light or dark theme')}>
          <IconeTema />
        </button>
        <SeletorIdioma />
      </nav>
    </header>
  )
}

export const COR_PAGINA: Record<Rota, string> = {
  '': 'var(--cochinilla)',
  historia: 'var(--qolle)',
  fisica: 'var(--chilca)',
  guia: 'var(--anil)',
}
