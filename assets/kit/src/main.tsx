import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider } from 'next-themes'
import { Toaster } from '@/components/ui/sonner'
import './index.css'
import './kit.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
      <App />
      {/* Aviso acima do dock no celular; o Desfazer fica a um toque. */}
      <Toaster position="bottom-center" offset={{ bottom: 'calc(env(safe-area-inset-bottom) + 92px)' }} mobileOffset={{ bottom: 'calc(env(safe-area-inset-bottom) + 92px)' }} duration={5000} closeButton />
    </ThemeProvider>
  </StrictMode>,
)
// Avisa o script de erro do index.html que o app desenhou.
;(window as unknown as { __appOk?: boolean }).__appOk = true
