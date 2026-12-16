import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { LangProvider } from './hooks/useLang.jsx'

export function render() {
  const html = renderToString(
    <LangProvider initialLang="es">
      <App />
    </LangProvider>
  )
  return { html }
}
