import { LOCALES, type Lang } from '@/i18n/messages'
import { useI18n } from '@/i18n/useI18n'

const ORDER: Lang[] = ['en', 'vi']

export function LanguageSwitcher() {
  const { lang, setLang, t } = useI18n()

  return (
    <div role="group" aria-label={t('lang.label')} className="glass-pill flex rounded-full p-0.5">
      {ORDER.map((code) => {
        const active = code === lang
        return (
          <button
            key={code}
            type="button"
            aria-pressed={active}
            onClick={() => setLang(code)}
            className="min-h-[40px] min-w-[44px] rounded-full px-3 text-xs font-bold transition-colors"
            style={active ? { background: 'var(--accent)', color: '#fff' } : { color: 'var(--ink-2)' }}
          >
            {LOCALES[code].label}
          </button>
        )
      })}
    </div>
  )
}
