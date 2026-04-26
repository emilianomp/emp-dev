/**
 * useContent — central hook for all portfolio content.
 * Supports ES/EN switching. Default: 'es'.
 *
 * Usage:
 *   const { content, lang, setLang } = useContent()
 */
import { useState } from 'react'
import contentEs from '@/data/content.es.json'
import contentEn from '@/data/content.json'

const STORAGE_KEY = 'emp-lang'

const contentMap = { es: contentEs, en: contentEn }

function getSavedLang() {
  try { return localStorage.getItem(STORAGE_KEY) || 'es' } catch { return 'es' }
}

export function useContent() {
  const [lang, setLangState] = useState(getSavedLang)

  const setLang = (newLang) => {
    try { localStorage.setItem(STORAGE_KEY, newLang) } catch {}
    setLangState(newLang)
  }

  const content = contentMap[lang] ?? contentEs
  return { content, lang, setLang }
}

export default useContent
