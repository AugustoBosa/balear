// Opções de acessibilidade, as mesmas dos outros simuladores. Sem escolha salva, contraste e movimento seguem o sistema.
// Cada uma ligada vira data-<nome> no <html>, para o CSS.
const CHAVE = 'balear.acesso'
const SISTEMA = { cores: '', contraste: '(prefers-contrast: more)', movimento: '(prefers-reduced-motion: reduce)' }
export type Opcao = keyof typeof SISTEMA
export const OPCOES = Object.keys(SISTEMA) as Opcao[]

let salvas: Partial<Record<Opcao, boolean>> = {}
try {
  const v = JSON.parse(localStorage.getItem(CHAVE) ?? '{}')
  for (const k of OPCOES) if (typeof v?.[k] === 'boolean') salvas[k] = v[k]
} catch {
  /* sem storage: segue o sistema */
}

export let acesso: Record<Opcao, boolean> = { cores: false, contraste: false, movimento: false }
const ouvintes = new Set<() => void>()
function aplicar() {
  acesso = Object.fromEntries(OPCOES.map((k) => [k, salvas[k] ?? (SISTEMA[k] ? matchMedia(SISTEMA[k]).matches : false)])) as typeof acesso
  for (const k of OPCOES) document.documentElement.toggleAttribute(`data-${k}`, acesso[k])
  ouvintes.forEach((f) => f())
}
// nos testes (sem navegador) fica tudo desligado
if (typeof document !== 'undefined') {
  aplicar()
  for (const q of Object.values(SISTEMA)) if (q) matchMedia(q).addEventListener('change', aplicar)
}

export function definirAcesso(k: Opcao, v: boolean) {
  salvas = { ...salvas, [k]: v }
  try {
    localStorage.setItem(CHAVE, JSON.stringify(salvas))
  } catch {
    /* vale até recarregar */
  }
  aplicar()
}
export const ouvirAcesso = (f: () => void) => {
  ouvintes.add(f)
  return () => void ouvintes.delete(f)
}
