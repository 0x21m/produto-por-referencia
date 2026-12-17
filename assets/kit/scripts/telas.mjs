// Telas que os scripts de prints e QA percorrem. Acrescente as do produto (e sub-rotas, como 'itens-i1').
export const TELAS = ['inicio', 'itens', 'ajustes', 'lixeira', 'historico']
export const URL = process.env.URL ?? 'http://localhost:5311/'
// Edge já vem no Windows. Em outro sistema: CANAL=chromium, depois de `npx playwright install chromium`.
export const CANAL = process.env.CANAL ?? (process.platform === 'win32' ? 'msedge' : 'chromium')
export const APARELHOS = {
  celular: { viewport: { width: 375, height: 812 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  computador: { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 },
}
