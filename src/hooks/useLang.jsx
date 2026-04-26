/**
 * LangContext — shares lang + setLang across the whole tree.
 * Wrap App with <LangProvider>. Consume with useLang().
 */
import { createContext, useContext, useState } from 'react'
import contentEs from '@/data/content.es.json'
import contentEn from '@/data/content.json'

const contentMap = { es: contentEs, en: contentEn }

function getSaved() {
  try { return localStorage.getItem('emp-lang') || 'es' } catch { return 'es' }
}

export const LangContext = createContext(null)

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(getSaved)

  const setLang = (l) => {
    try { localStorage.setItem('emp-lang', l) } catch {}
    setLangState(l)
  }

  const content = contentMap[lang] ?? contentEs

  return (
    <LangContext.Provider value={{ content, lang, setLang }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used within LangProvider')
  return ctx
}
