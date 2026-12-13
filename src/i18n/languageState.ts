import { createContext, useContext } from 'react'
import type { Content, Lang } from '../types'

export interface LanguageValue {
  lang: Lang
  t: Content
  toggle: () => void
}

export const LanguageContext = createContext<LanguageValue | null>(null)

/** Idioma actual y textos (`t`) en ese idioma. */
export function useLanguage(): LanguageValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage debe usarse dentro de <LanguageProvider>')
  return ctx
}
