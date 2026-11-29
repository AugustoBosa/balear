import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/big-shoulders-display/700'
import '@fontsource/big-shoulders-display/900'
import '@fontsource/atkinson-hyperlegible/400'
import '@fontsource/atkinson-hyperlegible/700'
import '@fontsource/jetbrains-mono/500'
import '@fontsource/jetbrains-mono/700'
import './index.css'
import App from './App.tsx'
import { bcp47, tr } from './i18n'

document.documentElement.lang = bcp47
document.title = tr('Funda trançada — guia e calculadora', 'Braided sling — guide and calculator')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
