// Ícones desenhados (traço 1.75, pontas arredondadas). Nada de emoji ou glifo unicode como ícone.
type P = { size?: number; className?: string }
const Base = ({ size = 20, className, children }: P & { children: React.ReactNode }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
)

export const IconeTema = (p: P) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="8" />
    <path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor" />
  </Base>
)
/** Mesmo desenho dos outros simuladores (Lucide "accessibility", licença ISC). */
export const IconeAcesso = (p: P) => (
  <Base {...p}>
    <circle cx="16" cy="4" r="1" fill="currentColor" />
    <path d="m5 8 2.527-2.527a1 1 0 0 1 1.091-.215l4.802 2a.5.5 0 0 1 .215.753L11.14 11.5M18 19v-5.78a1 1 0 0 0-1.196-.98L13 13M13.76 17.5a5 5 0 0 0-6.88-6M4.24 14.5a5 5 0 0 0 6.88 6" />
  </Base>
)
export const IconeAbrir = (p: P) => (
  <Base {...p}>
    <path d="m6 9 6 6 6-6" />
  </Base>
)
export const IconeTocar = (p: P) => (
  <Base {...p}>
    <path d="M7 5v14l12-7Z" fill="currentColor" />
  </Base>
)
export const IconePausar = (p: P) => (
  <Base {...p}>
    <path d="M8 5v14M16 5v14" strokeWidth={3} />
  </Base>
)
export const IconeProximo = (p: P) => (
  <Base {...p}>
    <path d="M5 5v14l9-7ZM18 5v14" />
  </Base>
)
export const IconeRecomecar = (p: P) => (
  <Base {...p}>
    <path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4" />
  </Base>
)
export const IconeSeta = (p: P) => (
  <Base {...p}>
    <path d="M5 12h14m-6-6 6 6-6 6" />
  </Base>
)
export const IconeRemover = (p: P) => (
  <Base {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Base>
)
export const IconeOk = (p: P) => (
  <Base {...p}>
    <path d="m5 12 5 5 9-10" />
  </Base>
)
