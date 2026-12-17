import { resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// O artefato do Claude abre o app de um endereço sem servidor: o atributo crossorigin
// faz o navegador recusar os scripts ali. Sem ele, funciona igual em todo lugar.
const semCrossorigin = (): Plugin => ({
  name: 'sem-crossorigin',
  transformIndexHtml: (html) => html.replaceAll(' crossorigin', ''),
})

export default defineConfig({
  base: './', // caminhos relativos: funciona no artefato, numa subpasta e no Cloudflare
  plugins: [react(), tailwindcss(), semCrossorigin()],
  resolve: { alias: { '@': resolve(import.meta.dirname, './src') } },
  server: { port: 5310, strictPort: true },
  preview: { port: 5311, strictPort: true },
})
