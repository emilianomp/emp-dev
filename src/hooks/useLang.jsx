/**
 * LangContext — shares lang + setLang across the app.
 * Default language: 'es'. Updates <html lang> and document title/description on switch.
 */
import { createContext, useContext, useEffect, useState } from 'react'
import contentEs from '@/data/content.es.json'
import contentEn from '@/data/content.json'

const STORAGE_KEY = 'emp-lang'
const contentMap = { es: contentEs, en: contentEn }

function getSavedLang(fallback = 'es') {
  if (typeof window === 'undefined') return fallback
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return saved === 'en' || saved === 'es' ? saved : fallback
  } catch {
    return fallback
  }
}

export const LangContext = createContext(null)

export function LangProvider({ children, initialLang = 'es' }) {
  const [lang, setLangState] = useState(() => getSavedLang(initialLang))

  const setLang = (nextLang) => {
    if (nextLang !== 'es' && nextLang !== 'en') return
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(STORAGE_KEY, nextLang)
      } catch {
        // Ignore storage errors in restricted contexts
      }
    }
    setLangState(nextLang)
  }

  const content = contentMap[lang] ?? contentEs

  useEffect(() => {
    if (typeof document === 'undefined') return
    document.documentElement.lang = content.meta.locale
    document.title = content.meta.siteTitle
    const descMeta = document.querySelector('meta[name="description"]')
    if (descMeta) descMeta.setAttribute('content', content.meta.siteDescription)
  }, [content])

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
