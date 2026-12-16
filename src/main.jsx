import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './styles/global.css'
import App from './App.jsx'
import { LangProvider } from './hooks/useLang.jsx'

const rootEl = document.getElementById('root')
const appTree = (
  <StrictMode>
    <LangProvider initialLang="es">
      <App />
    </LangProvider>
  </StrictMode>
)

if (rootEl.firstElementChild) {
  hydrateRoot(rootEl, appTree)
} else {
  createRoot(rootEl).render(appTree)
}
