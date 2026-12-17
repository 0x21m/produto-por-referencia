// Prints de todas as telas no celular e no computador, claro e escuro.
// Uso: npm run build && npm run preview  (noutro terminal)  e depois  node scripts/prints.mjs [pasta]
// Para momentos específicos (gaveta aberta, confirmação, aviso com Desfazer), acrescente passos em EXTRAS.
import { chromium } from '@playwright/test'
import { mkdirSync } from 'node:fs'
import { APARELHOS, CANAL, TELAS, URL } from './telas.mjs'

const pasta = process.argv[2] ?? 'docs/prints'
mkdirSync(pasta, { recursive: true })

/** Passos extras: [nome, função que deixa a tela no estado do print]. */
const EXTRAS = [
  ['gaveta-novo-item', async (p) => { await p.goto(`${URL}#itens`); await p.waitForTimeout(500); await p.getByRole('button', { name: /^(Novo item|Criar)$/ }).first().click(); await p.waitForTimeout(700) }],
  ['confirmacao', async (p) => { await p.keyboard.press('Escape'); await p.goto(`${URL}#itens`); await p.waitForTimeout(500); await p.getByRole('button', { name: /^Apagar / }).first().click(); await p.waitForTimeout(500) }],
  ['aviso-desfazer', async (p) => { await p.getByRole('alertdialog').getByRole('button', { name: 'Apagar' }).click(); await p.waitForTimeout(600) }],
  ['menu', async (p) => { await p.goto(`${URL}#inicio`); await p.waitForTimeout(400); const m = p.getByRole('button', { name: 'Abrir menu' }); if (await m.isVisible()) await m.click(); await p.waitForTimeout(500) }],
  ['busca', async (p) => { await p.keyboard.press('Escape'); await p.waitForTimeout(300); await p.keyboard.press('Control+k'); await p.waitForTimeout(500) }],
]

const browser = await chromium.launch({ channel: CANAL })
const erros = []
for (const [aparelho, config] of Object.entries(APARELHOS)) {
  for (const tema of ['light', 'dark']) {
    const ctx = await browser.newContext({ ...config, locale: 'pt-BR', timezoneId: 'America/Sao_Paulo', colorScheme: tema })
    const page = await ctx.newPage()
    page.on('pageerror', (e) => erros.push(`${aparelho}: ${e.message}`))
    page.on('console', (m) => m.type() === 'error' && erros.push(`${aparelho} console: ${m.text()}`))
    await page.goto(URL)
    await page.evaluate((t) => localStorage.setItem('theme', t), tema)
    const passos = [...TELAS.map((t) => [t, async (p) => { await p.goto(`${URL}#${t}`); await p.reload(); await p.waitForTimeout(700) }]), ...(tema === 'light' ? EXTRAS : [])]
    for (const [nome, passo] of passos) {
      try {
        await passo(page)
        await page.screenshot({ path: `${pasta}/${nome}-${aparelho}${tema === 'dark' ? '-escuro' : ''}.png` })
      } catch (e) {
        erros.push(`${nome}-${aparelho}: ${e.message.split('\n')[0]}`)
      }
    }
    await ctx.close()
  }
}
await browser.close()
console.log(erros.length ? `Erros:\n${erros.join('\n')}` : `Prints em ${pasta}, sem erro.`)
process.exitCode = erros.length ? 1 : 0
