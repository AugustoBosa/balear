import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/libre-franklin/latin-400.css'
import '@fontsource/libre-franklin/latin-500.css'
import '@fontsource/libre-franklin/latin-600.css'
import '@fontsource/libre-franklin/latin-800.css'
import '@fontsource/spline-sans-mono/latin-400.css'
import '@fontsource/spline-sans-mono/latin-500.css'
import './index.css'
import App from './App.tsx'
import { bcp47 } from './i18n'

document.documentElement.lang = bcp47

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
