import { useEffect, useRef, useState } from 'react'

const reduzido = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Segundos de uma animação que só começa quando a figura entra na tela e para em `fim`.
 * Recomeça quando `fim` muda ou ao chamar `denovo`. Com movimento reduzido, já nasce no fim.
 */
export function useRelogio<E extends Element>(fim: number) {
  const ref = useRef<E>(null)
  const [visivel, setVisivel] = useState(false)
  const [rodada, setRodada] = useState(0)
  const [t, setT] = useState(0)

  useEffect(() => {
    const o = new IntersectionObserver(([x]) => x.isIntersecting && setVisivel(true), { threshold: 0.4 })
    o.observe(ref.current!)
    return () => o.disconnect()
  }, [])

  useEffect(() => {
    if (!visivel || reduzido) return
    const inicio = performance.now()
    let id = requestAnimationFrame(function passo(agora) {
      const s = Math.max(0, (agora - inicio) / 1000)
      setT(Math.min(s, fim))
      if (s < fim) id = requestAnimationFrame(passo)
    })
    return () => cancelAnimationFrame(id)
  }, [visivel, rodada, fim])

  return { ref, t: reduzido ? fim : t, denovo: () => setRodada((r) => r + 1) }
}
