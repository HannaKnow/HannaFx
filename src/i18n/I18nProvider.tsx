import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { ConnectKitProvider } from 'connectkit'
import { I18nContext, type I18n, type TParams } from './useI18n'
import { LOCALES, MESSAGES, type Lang, type MessageKey } from './messages'

const STORAGE_KEY = 'hannafx-lang'

function detectLang(): Lang {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'en' || stored === 'vi') return stored
  } catch {
    // storage unavailable (private mode): fall through to the browser language
  }
  return navigator.language.toLowerCase().startsWith('vi') ? 'vi' : 'en'
}

function interpolate(template: string, params?: TParams): string {
  if (!params) return template
  return template.replace(/\{(\w+)\}/g, (match, name: string) => {
    const value = params[name]
    return value === undefined ? match : String(value)
  })
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectLang)

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // ignore: the choice just will not persist
    }
  }, [])

  const value = useMemo<I18n>(() => {
    const { locale } = LOCALES[lang]
    return {
      lang,
      setLang,
      t: (key: MessageKey, params?: TParams) => interpolate(MESSAGES[lang][key], params),
      formatNumber: (value, maxFraction = 6) => {
        const n = typeof value === 'string' ? Number(value) : value
        if (!Number.isFinite(n)) return '0'
        return n.toLocaleString(locale, { minimumFractionDigits: 2, maximumFractionDigits: maxFraction })
      },
      displayAmount: (amount) => (lang === 'vi' ? amount.replace('.', ',') : amount),
    }
  }, [lang, setLang])

  return (
    <I18nContext.Provider value={value}>
      {/* ConnectKit's wallet modal follows the same language */}
      <ConnectKitProvider options={{ language: LOCALES[lang].connectKit }}>{children}</ConnectKitProvider>
    </I18nContext.Provider>
  )
}
