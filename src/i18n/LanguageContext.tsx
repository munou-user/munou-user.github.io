import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { content } from '../data/content'
import type { Lang } from '../types'
import { LanguageContext } from './languageState'

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem('lang')
    if (saved === 'es' || saved === 'en') return saved
  } catch {
    /* localStorage no disponible */
  }
  return navigator.language.toLowerCase().startsWith('en') ? 'en' : 'es'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = content[lang].meta.title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', content[lang].meta.description)
    try {
      localStorage.setItem('lang', lang)
    } catch {
      /* se ignora */
    }
  }, [lang])

  const toggle = useCallback(() => setLang((l) => (l === 'es' ? 'en' : 'es')), [])
  const value = useMemo(() => ({ lang, t: content[lang], toggle }), [lang, toggle])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

