import { expect, test, type Page } from '@playwright/test'

// o número ao lado do rótulo "Em estoque" na página da peça
const estoqueDe = async (page: Page) =>
  Number((await page.getByText('Em estoque', { exact: true }).locator('xpath=following-sibling::p[1]').textContent())?.match(/\d+/)?.[0])

test.beforeEach(async ({ page }) => {
  await page.goto('/#inicio')
  await expect(page.getByRole('heading', { name: /Bom dia|Boa tarde|Boa noite/ })).toBeVisible()
})

test('registrar uma venda, conferir o estoque e desfazer', async ({ page }) => {
  await page.goto('/#produto-p01')
  await expect(page.getByRole('heading', { name: 'Vestido Midi Linho Alça Fina' })).toBeVisible()
  const antes = await estoqueDe(page)

  await page.getByRole('button', { name: 'Vender' }).click()
  const mais = page.getByRole('button', { name: 'Aumentar quantidade de m · off-white' })
  await mais.click()
  await mais.click()
  await page.getByRole('button', { name: 'Instagram' }).click()
  await page.getByRole('button', { name: /Registrar venda · 2 peças/ }).click()
  await expect(page.getByText(/Vender 2 peças de Vestido Midi Linho Alça Fina/)).toBeVisible()
  await page.getByRole('button', { name: 'Sim, registrar venda' }).click()

  await expect(page.getByText(/Venda registrada: 2 peças/)).toBeVisible()
  await expect.poll(() => estoqueDe(page)).toBe(antes - 2)

  await page.getByRole('button', { name: 'Desfazer' }).click()
  await expect.poll(() => estoqueDe(page)).toBe(antes)

  // o histórico registrou a venda e o desfazer
  await page.goto('/#historico')
  await expect(page.getByText(/^Desfez: venda de 2 peças/).first()).toBeVisible()
})

test('não deixa vender mais do que tem', async ({ page }) => {
  await page.goto('/#produto-p01')
  await page.getByRole('button', { name: 'Vender' }).click()
  const mais = page.getByRole('button', { name: 'Aumentar quantidade de m · terracota' })
  await mais.click()
  await mais.click() // só tem 1: o contador para em 1
  await expect(page.getByRole('spinbutton', { name: 'Quantidade de M · Terracota' })).toHaveAttribute('aria-valuenow', '1')
  await expect(page.getByRole('button', { name: 'Aumentar quantidade de g · terracota' })).toBeDisabled()
})

test('cadastrar uma peça nova e ela continuar lá depois de recarregar', async ({ page }) => {
  await page.goto('/#produtos')
  await page.getByRole('button', { name: /Novo/ }).first().click()
  await page.getByRole('button', { name: 'Salvar produto' }).click()
  await expect(page.getByText('Dê um nome à peça')).toBeVisible()

  await page.getByLabel('Nome').fill('Saia Lápis Tricoline')
  await page.getByLabel('Preço de venda').fill('159,90')
  await page.getByLabel('Custo').fill('58')
  await page.getByRole('button', { name: 'Aumentar quantidade inicial de m', exact: true }).click()
  await page.getByRole('button', { name: 'Aumentar quantidade inicial de m', exact: true }).click()
  await page.getByRole('button', { name: 'Salvar produto' }).click()

  await expect(page.getByRole('heading', { name: 'Saia Lápis Tricoline' })).toBeVisible()
  await expect(page.getByText('Produto criado')).toBeVisible()
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Saia Lápis Tricoline' })).toBeVisible()
  await expect.poll(() => estoqueDe(page)).toBe(2)
})

test('mandar para a lixeira pede confirmação e dá para restaurar', async ({ page }) => {
  await page.goto('/#produto-p02')
  await page.getByRole('button', { name: 'Mais ações da peça' }).click()
  await page.getByRole('menuitem', { name: 'Mandar para a lixeira' }).click()
  await expect(page.getByRole('alertdialog')).toContainText('Mandar Vestido Chemise Viscose Listrado para a lixeira?')
  await page.getByRole('button', { name: 'Mandar para a lixeira' }).click()
  await expect(page.getByText('Vestido Chemise Viscose Listrado foi para a lixeira')).toBeVisible()

  await page.goto('/#lixeira')
  const linha = page.locator('div', { hasText: /^Vestido Chemise Viscose Listrado/ }).filter({ has: page.getByRole('button', { name: 'Restaurar' }) }).first()
  await linha.getByRole('button', { name: 'Restaurar' }).click()
  await expect(page.getByText('Vestido Chemise Viscose Listrado voltou para Produtos')).toBeVisible()
  await page.goto('/#produto-p02')
  await expect(page.getByRole('heading', { name: 'Vestido Chemise Viscose Listrado' })).toBeVisible()
})

test('backup: baixar e importar de volta sem perder nada', async ({ page }) => {
  await page.goto('/#ajustes')
  const [arquivo] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Baixar arquivo' }).click()])
  const caminho = await arquivo.path()
  await page.locator('input[type=file]').setInputFiles(caminho)
  await page.getByRole('button', { name: 'Juntar backup' }).click()
  await expect(page.getByText('Backup importado')).toBeVisible()

  await page.locator('input[type=file]').setInputFiles({ name: 'errado.json', mimeType: 'application/json', buffer: Buffer.from('{"formato":"outro"}') })
  await page.getByRole('button', { name: 'Juntar backup' }).click()
  await expect(page.getByRole('alert').filter({ hasText: 'não é um backup do Arara' })).toBeVisible()
})

test('endereço, voltar e recarregar levam à mesma tela', async ({ page }) => {
  await page.goto('/#historico')
  await expect(page.getByRole('heading', { name: 'Histórico', exact: true })).toBeVisible()
  await page.goto('/#produtos')
  await page.getByRole('link', { name: /Calça Jeans Wide Leg/ }).click()
  await expect(page).toHaveURL(/#produto-p12$/)
  await page.goBack()
  await expect(page).toHaveURL(/#produtos$/)
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Produtos' })).toBeVisible()
})
