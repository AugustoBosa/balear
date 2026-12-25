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
export const IconeAcesso = (p: P) => (
  <Base {...p}>
    <circle cx="12" cy="4.5" r="1.75" />
    <path d="M4.5 9c5 1.4 10 1.4 15 0M12 10v4.5M12 14.5 8.5 21M12 14.5l3.5 6.5" />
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
export const IconeImprimir = (p: P) => (
  <Base {...p}>
    <path d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7Z" />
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
