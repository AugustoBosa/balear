import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: './', // hospedagem estática em subpasta (GitHub Pages)
  plugins: [react()],
})
