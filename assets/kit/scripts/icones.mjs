// Gera os ícones PNG (tela de início e instalação) e a imagem de compartilhamento (og.png)
// a partir de public/favicon.svg. Uso: node scripts/icones.mjs "#cor-de-fundo" "Nome" "Frase"
import { chromium } from '@playwright/test'
import { readFileSync } from 'node:fs'
import { CANAL } from './telas.mjs'

const [fundo = '#171717', nome = 'Produto', frase = 'Uma frase que diz o que o produto faz e para quem.'] = process.argv.slice(2)
const svg = readFileSync('public/favicon.svg', 'utf8')
const browser = await chromium.launch({ channel: CANAL })
const page = await browser.newPage()

async function icone(tamanho, arquivo, margem = 0, cor = 'transparent') {
  await page.setViewportSize({ width: tamanho, height: tamanho })
  const dentro = tamanho - margem * 2
  await page.setContent(`<body style="margin:0;background:${cor};display:grid;place-items:center;height:${tamanho}px">${svg.replace('<svg ', `<svg width="${dentro}" height="${dentro}" `)}</body>`)
  await page.screenshot({ path: `public/${arquivo}`, omitBackground: cor === 'transparent' })
}
await icone(192, 'icone-192.png')
await icone(512, 'icone-512.png')
await icone(512, 'icone-512-maskable.png', 72, fundo)
await icone(180, 'apple-touch-icon.png', 0, fundo)

// Imagem de compartilhamento: troque por um print real do produto quando quiser (1200x630).
await page.setViewportSize({ width: 1200, height: 630 })
const esc = (s) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c])
await page.setContent(`<body style="margin:0;width:1200px;height:630px;display:flex;flex-direction:column;justify-content:center;padding:0 96px;box-sizing:border-box;font-family:'Segoe UI',system-ui,sans-serif;background:#fafafa;color:#111">
  ${svg.replace('<svg ', '<svg width="104" height="104" ')}
  <h1 style="font-size:80px;letter-spacing:-2px;margin:32px 0 12px">${esc(nome)}</h1>
  <p style="font-size:34px;color:#555;margin:0;max-width:900px;line-height:1.3">${esc(frase)}</p></body>`)
await page.screenshot({ path: 'public/og.png' })
await browser.close()
console.log('Ícones e og.png gerados em public/.')
