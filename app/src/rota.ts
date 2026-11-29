import { useEffect, useState } from 'react'

// Rotas por hash (#/fisica): funcionam no GitHub Pages sem servidor, como no rodante.
export const ROTAS = ['', 'historia', 'fisica', 'guia', 'arremesso'] as const
export type Rota = (typeof ROTAS)[number]

/** "#/fisica#calc" → { rota: 'fisica', ancora: 'calc' }; rota desconhecida → início */
export function lerHash(hash: string): { rota: Rota; ancora?: string } {
  const [caminho, ancora] = hash.replace(/^#\/?/, '').split('#')
  const rota = (ROTAS as readonly string[]).includes(caminho) ? (caminho as Rota) : ''
  return { rota, ancora: ancora || undefined }
}

export const link = (rota: Rota, ancora?: string) => `#/${rota}${ancora ? '#' + ancora : ''}`

export function useRota() {
  const [r, setR] = useState(() => lerHash(location.hash))
  useEffect(() => {
    const mudou = () => setR(lerHash(location.hash))
    addEventListener('hashchange', mudou)
    return () => removeEventListener('hashchange', mudou)
  }, [])
  useEffect(() => {
    // troca de página: topo ou âncora pedida
    requestAnimationFrame(() => {
      const alvo = r.ancora && document.getElementById(r.ancora)
      if (alvo) alvo.scrollIntoView({ block: 'start' })
      else scrollTo(0, 0)
    })
  }, [r.rota, r.ancora])
  return r
}
