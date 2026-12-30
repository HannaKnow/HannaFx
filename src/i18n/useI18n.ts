import { createContext, useContext } from 'react'
import type { Lang, MessageKey } from './messages'

export type TParams = Record<string, string | number>

export interface I18n {
  lang: Lang
  setLang: (lang: Lang) => void
  t: (key: MessageKey, params?: TParams) => string
  /** Locale-aware number formatting (Vietnamese uses a decimal comma). */
  formatNumber: (value: string | number, maxFraction?: number) => string
  /** Shows an internal "1.5" amount the way the user expects to read it. */
  displayAmount: (value: string) => string
}

export const I18nContext = createContext<I18n | null>(null)

export function useI18n(): I18n {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside <I18nProvider>')
  return ctx
}
