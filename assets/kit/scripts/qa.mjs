// QA de uso: passa por todas as telas no celular e no computador procurando o que denuncia
// um protótipo: rolagem para o lado, erros, texto de preenchimento, imagens quebradas,
// botões sem nome e pedidos para fora (o artefato do Claude bloqueia). Depois repete com tudo vazio.
// Uso: com o app em npm run preview, node scripts/qa.mjs
import { chromium } from '@playwright/test'
import { APARELHOS, CANAL, TELAS, URL } from './telas.mjs'

const browser = await chromium.launch({ channel: CANAL })
const achados = []
const origem = new globalThis.URL(URL).origin

async function varrer(page, rotulo) {
  for (const t of TELAS) {
    await page.goto(`${URL}#${t}`)
    await page.waitForTimeout(700)
    const r = await page.evaluate(() => {
      const texto = document.body.innerText
      return {
        largura: document.documentElement.scrollWidth - innerWidth,
        suspeito: [
          ...(texto.match(/lorem|ipsum|\[[^\]]{1,30}\]|provisório|seu texto aqui|\bXX+\b|\bTODO\b/gi) ?? []),
          ...(texto.match(/\b(undefined|NaN|null|Invalid Date|\[object Object\])\b/g) ?? []),
          // Textos do kit que ainda não viraram os do produto.
          ...(texto.match(/Uma frase que diz o que o produto faz|Seu Produto já está montado/g) ?? []),
          ...(/(^|· )Produto$/.test(document.title) ? ['título "Produto" do kit'] : []),
        ].slice(0, 3),
        quebradas: [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src).slice(0, 3),
        semNome: [...document.querySelectorAll('button, a[href], [role=button]')].filter((b) => b.checkVisibility?.() && !(b.getAttribute('aria-label') || b.textContent?.trim() || b.getAttribute('title'))).length,
      }
    })
    if (r.largura > 1) achados.push(`${rotulo} #${t}: rola ${r.largura}px para o lado`)
    if (r.suspeito.length) achados.push(`${rotulo} #${t}: texto suspeito: ${r.suspeito.join(', ')}`)
    if (r.quebradas.length) achados.push(`${rotulo} #${t}: imagem quebrada: ${r.quebradas.join(', ')}`)
    if (r.semNome) achados.push(`${rotulo} #${t}: ${r.semNome} botão(ões) sem nome para leitor de tela`)
  }
}

for (const [rotulo, config] of Object.entries(APARELHOS)) {
  const ctx = await browser.newContext({ ...config, locale: 'pt-BR' })
  const page = await ctx.newPage()
  page.on('pageerror', (e) => achados.push(`${rotulo}: erro ${e.message}`))
  page.on('console', (m) => m.type() === 'error' && achados.push(`${rotulo}: console ${m.text()}`))
  page.on('request', (q) => !q.url().startsWith(origem) && !q.url().startsWith('data:') && achados.push(`${rotulo}: pedido para fora ${q.url()}`))
  await page.goto(URL)
  await page.waitForTimeout(800)
  await varrer(page, rotulo)
  // Tudo vazio: apaga os dados pelo próprio app.
  await page.goto(`${URL}#ajustes`)
  await page.waitForTimeout(500)
  await page.getByRole('button', { name: 'Apagar dados de exemplo' }).click()
  await page.getByRole('alertdialog').getByRole('button', { name: 'Apagar e começar do zero' }).click()
  await page.waitForTimeout(400)
  await varrer(page, `${rotulo} vazio`)
  await ctx.close()
}
await browser.close()
console.log(achados.join('\n') || 'Nada encontrado.')
process.exitCode = achados.length ? 1 : 0
