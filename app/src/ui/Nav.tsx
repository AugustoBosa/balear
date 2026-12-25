import { tr } from '../i18n'
import { link, type Rota } from '../rota'
import { IconeTema } from './Icones'
import { MenuAcesso } from './MenuAcesso'
import { SeletorIdioma } from './SeletorIdioma'

export const NOMES: Record<Rota, string> = {
  '': tr('Início', 'Home'),
  historia: tr('História', 'History'),
  fisica: tr('Física', 'Physics'),
  guia: tr('Guia', 'Guide'),
  arremesso: tr('Arremesso', 'Throwing'),
}

export function Nav({ rota, alternarTema }: { rota: Rota; alternarTema: () => void }) {
  return (
    <header className="nav">
      {/* botão, não link: o # do endereço é a rota */}
      <button className="btn pular" type="button" onClick={() => document.getElementById('conteudo')!.focus()}>
        {tr('Pular para o conteúdo', 'Skip to content')}
      </button>
      <nav className="nav-linha" aria-label={tr('Principal', 'Main')}>
        <a className="marca" href={link('')} aria-current={rota === '' ? 'page' : undefined}>
          Balear
        </a>
        <ul className="nav-links">
          {(['historia', 'fisica', 'guia', 'arremesso'] as const).map((r) => (
            <li key={r}>
              <a href={link(r)} aria-current={rota === r ? 'page' : undefined}>
                {NOMES[r]}
              </a>
            </li>
          ))}
        </ul>
        <button className="btn-icone" type="button" onClick={alternarTema} aria-label={tr('Alternar tema claro ou escuro', 'Toggle light or dark theme')}>
          <IconeTema />
        </button>
        <MenuAcesso />
        <SeletorIdioma />
      </nav>
    </header>
  )
}
