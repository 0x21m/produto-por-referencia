import { defineConfig } from '@playwright/test'

// Fluxos principais no celular e no computador, com os dados de exemplo (cada teste começa do zero).
export default defineConfig({
  testDir: './e2e',
  timeout: 30_000,
  fullyParallel: true,
  reporter: [['list']],
  use: { baseURL: 'http://localhost:5321', locale: 'pt-BR', trace: 'retain-on-failure' },
  projects: [
    { name: 'celular', use: { browserName: 'chromium', viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 } },
    { name: 'computador', use: { browserName: 'chromium', viewport: { width: 1280, height: 800 } } },
  ],
  webServer: { command: 'npx vite --port 5321 --strictPort', url: 'http://localhost:5321', reuseExistingServer: true },
})
