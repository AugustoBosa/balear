import { useEffect, useRef, useState } from 'react'
import { acesso, ouvirAcesso } from '../acesso'

/**
 * Segundos de uma animação que só começa quando a figura entra na tela e para em `fim`.
 * Recomeça quando `fim` muda ou ao chamar `denovo`. Com menos movimento, já nasce no fim e só anima se pedirem com `denovo`.
 */
export function useRelogio<E extends Element>(fim: number) {
  const ref = useRef<E>(null)
  const [visivel, setVisivel] = useState(false)
  const [rodada, setRodada] = useState(0)
  const [t, setT] = useState(0)

  const parado = acesso.movimento && rodada === 0

  useEffect(() => {
    const o = new IntersectionObserver(([x]) => x.isIntersecting && setVisivel(true), { threshold: 0.4 })
    o.observe(ref.current!)
    return () => o.disconnect()
  }, [])

  useEffect(() => {
    if (!visivel || parado) return
    const inicio = performance.now()
    let id = requestAnimationFrame(function passo(agora) {
      const s = Math.max(0, (agora - inicio) / 1000)
      setT(Math.min(s, fim))
      if (s < fim) id = requestAnimationFrame(passo)
    })
    return () => cancelAnimationFrame(id)
  }, [visivel, rodada, fim, parado])

  return { ref, t: parado ? fim : t, denovo: () => setRodada((r) => r + 1) }
}

/** tocando ou pausado: começa pausado com menos movimento e pausa se a opção for ligada no meio */
export function useTocando() {
  const [tocando, setTocando] = useState(!acesso.movimento)
  useEffect(() => ouvirAcesso(() => acesso.movimento && setTocando(false)), [])
  return [tocando, setTocando] as const
}
