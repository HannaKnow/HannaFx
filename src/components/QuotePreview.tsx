import { SLIPPAGE_PRESETS_BPS } from '@/lib/tokens'
import type { SwapQuote } from '@/lib/swapKit'
import { useI18n } from '@/i18n/useI18n'

interface QuotePreviewProps {
  quote: SwapQuote
  amountIn: string
  slippageBps: number
  onSlippageChange: (bps: number) => void
  disabled?: boolean
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 py-1.5 text-xs">
      <dt style={{ color: 'var(--muted)' }}>{label}</dt>
      <dd className="text-right font-semibold tabular-nums" style={{ color: 'var(--ink)' }}>
        {children}
      </dd>
    </div>
  )
}

export function QuotePreview({ quote, amountIn, slippageBps, onSlippageChange, disabled }: QuotePreviewProps) {
  const { t, formatNumber, displayAmount } = useI18n()
  const out = Number(quote.estimatedOutput.amount)
  const inn = Number(amountIn)
  const rate = inn > 0 ? out / inn : 0
  const fees = (quote.fees ?? []).filter((fee) => fee.amount !== null)

  return (
    <div className="glass-inner rounded-2xl px-4 py-2.5">
      <dl className="divide-y" style={{ borderColor: 'var(--border)' }}>
        <Row label={t('quote.rate')}>
          1 {quote.tokenIn} ≈ {formatNumber(rate, 4)} {quote.tokenOut}
        </Row>
        <Row label={t('quote.minReceived')}>
          {formatNumber(quote.stopLimit.amount)} {quote.stopLimit.token}
        </Row>
        {fees.map((fee, index) => (
          <Row key={`${fee.type}-${index}`} label={t('quote.fee', { type: fee.type })}>
            {formatNumber(fee.amount ?? '0')} {fee.token}
          </Row>
        ))}
        <div className="flex items-center justify-between gap-3 py-2 text-xs">
          <span style={{ color: 'var(--muted)' }}>{t('quote.slippage')}</span>
          <div className="flex gap-1.5" role="group" aria-label={t('quote.slippage')}>
            {SLIPPAGE_PRESETS_BPS.map((bps) => {
              const active = bps === slippageBps
              return (
                <button
                  key={bps}
                  type="button"
                  disabled={disabled}
                  onClick={() => onSlippageChange(bps)}
                  aria-pressed={active}
                  className="min-h-[32px] rounded-full px-3 text-xs font-semibold tabular-nums transition-colors disabled:opacity-50"
                  style={
                    active
                      ? { background: 'var(--accent)', color: '#fff' }
                      : { background: 'rgba(255,255,255,0.7)', color: 'var(--ink-2)' }
                  }
                >
                  {displayAmount(String(bps / 100))}%
                </button>
              )
            })}
          </div>
        </div>
      </dl>
    </div>
  )
}
