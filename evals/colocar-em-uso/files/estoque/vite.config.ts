import path from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'

// O artefato do Claude não carrega scripts com crossorigin: tira o atributo do HTML gerado.
const semCrossorigin = (): Plugin => ({
  name: 'sem-crossorigin',
  transformIndexHtml: (html) => html.replace(/\s+crossorigin(="[^"]*")?/g, ''),
})

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), semCrossorigin()],
  resolve: { alias: { '@': path.resolve(import.meta.dirname, './src') } },
  server: { port: 5321, strictPort: true },
  preview: { port: 5321, strictPort: true },
})
