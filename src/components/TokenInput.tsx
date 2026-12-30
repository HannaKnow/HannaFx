import { Loader2 } from 'lucide-react'
import { TOKENS, type TokenSymbol } from '@/lib/tokens'
import { useI18n } from '@/i18n/useI18n'
import { TokenIcon } from './TokenIcon'

interface TokenInputProps {
  label: string
  symbol: TokenSymbol
  value: string
  onChange?: (value: string) => void
  readOnly?: boolean
  loading?: boolean
  balance?: string
  onMax?: () => void
  error?: boolean
}

export function TokenInput({
  label,
  symbol,
  value,
  onChange,
  readOnly,
  loading,
  balance,
  onMax,
  error,
}: TokenInputProps) {
  const token = TOKENS[symbol]
  const { t, displayAmount } = useI18n()

  return (
    <div
      className="glass-inner rounded-2xl p-4 transition-shadow focus-within:shadow-[0_0_0_2px_var(--focus)]"
      style={error ? { boxShadow: '0 0 0 2px rgba(186,43,76,0.35)' } : undefined}
    >
      <div className="mb-2 flex items-center justify-between">
        <span
          className="text-[11px] font-semibold uppercase tracking-[0.08em]"
          style={{ color: 'var(--subtle)' }}
        >
          {label}
        </span>
        {balance !== undefined && (
          <button
            type="button"
            onClick={onMax}
            disabled={!onMax}
            className="min-h-[28px] text-xs font-semibold tabular-nums disabled:cursor-default"
            style={{ color: onMax ? 'var(--accent-hover)' : 'var(--muted)' }}
          >
            {t('swap.balance', { amount: balance })}
            {onMax ? ` · ${t('swap.max')}` : ''}
          </button>
        )}
      </div>

      <div className="flex items-center gap-3">
        <div className="relative min-w-0 flex-1">
          <input
            inputMode="decimal"
            value={readOnly ? value : displayAmount(value)}
            readOnly={readOnly}
            aria-label={t('swap.amountLabel', { label, symbol })}
            onChange={(event) => {
              if (!onChange) return
              const next = event.target.value.replace(/,/g, '.')
              const pattern = new RegExp(`^\\d*\\.?\\d{0,${token.decimals}}$`)
              if (pattern.test(next)) onChange(next)
            }}
            placeholder="0.00"
            className="display w-full bg-transparent text-3xl font-bold tabular-nums outline-none placeholder:text-slate-300 sm:text-4xl"
            style={{ color: 'var(--ink)' }}
          />
          {loading && (
            <Loader2
              className="absolute right-0 top-1/2 size-4 -translate-y-1/2 animate-spin"
              style={{ color: 'var(--subtle)' }}
              aria-label={t('swap.gettingQuote')}
            />
          )}
        </div>
        <div className="glass-pill flex min-h-[44px] shrink-0 items-center gap-2 rounded-full py-1.5 pl-1.5 pr-3.5">
          <TokenIcon symbol={symbol} size={30} />
          <div className="leading-tight">
            <div className="text-sm font-bold" style={{ color: 'var(--ink)' }}>
              {symbol}
            </div>
            <div className="text-[10px]" style={{ color: 'var(--subtle)' }}>
              {t(`token.${symbol}`)}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
