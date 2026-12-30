import { useState } from 'react'
import { ConnectKitButton } from 'connectkit'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, Droplets, Loader2 } from 'lucide-react'
import { useSwap } from '@/hooks/useSwap'
import { FAUCET_URL } from '@/lib/tokens'
import { TokenInput } from './TokenInput'
import { QuotePreview } from './QuotePreview'
import { useI18n } from '@/i18n/useI18n'
import { ErrorNotice, SuccessReceipt } from './SwapStatus'

const ctaClass =
  'flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl px-4 text-sm font-semibold text-white transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100'

export function SwapCard() {
  const s = useSwap()
  const { t, formatNumber, displayAmount } = useI18n()
  const [flipTurns, setFlipTurns] = useState(0)

  const receiveAmount = s.quote ? formatNumber(s.quote.estimatedOutput.amount) : ''
  const quoting = s.quotePhase === 'quoting'
  const emptyWallet =
    s.isConnected &&
    !s.wrongChain &&
    s.balanceIn.raw === 0n &&
    s.balanceOut.raw === 0n

  const renderCta = () => {
    if (!s.isConnected) {
      return (
        <ConnectKitButton.Custom>
          {({ show }) => (
            <button type="button" onClick={show} className={ctaClass} style={{ background: 'var(--accent)' }}>
              {t('cta.connect')}
            </button>
          )}
        </ConnectKitButton.Custom>
      )
    }
    if (s.wrongChain) {
      return (
        <button
          type="button"
          onClick={() => void s.switchToArc()}
          disabled={s.isSwitching}
          className={ctaClass}
          style={{ background: 'var(--accent)' }}
        >
          {s.isSwitching ? <Loader2 className="size-4 animate-spin" /> : null}
          {t('cta.switch')}
        </button>
      )
    }

    let label = t('cta.enterAmount')
    let ready = false
    if (s.parsedAmount !== null) {
      if (s.insufficient) label = t('cta.insufficient', { symbol: s.tokenIn })
      else if (quoting) label = t('cta.quoting')
      else if (s.quotePhase === 'error') label = t('cta.noQuote')
      else if (s.quotePhase === 'quoted') {
        label = t('cta.swap', { amount: displayAmount(s.amount.replace(/\.$/, '')), tokenIn: s.tokenIn, tokenOut: s.tokenOut })
        ready = true
      } else label = t('cta.quoting')
    }

    if (s.swapPhase === 'signing') {
      return (
        <button type="button" disabled className={ctaClass} style={{ background: 'var(--accent)' }}>
          <Loader2 className="size-4 animate-spin" /> {t('cta.confirm')}
        </button>
      )
    }

    return (
      <button
        type="button"
        disabled={!ready}
        onClick={() => void s.swap()}
        className={ctaClass}
        style={{ background: 'var(--accent)' }}
      >
        {quoting && <Loader2 className="size-4 animate-spin" />}
        {label}
      </button>
    )
  }

  return (
    <section className="glass-card overflow-hidden rounded-3xl">
      <div className="h-1" style={{ background: 'var(--spectral)' }} aria-hidden />
      <div className="space-y-3 p-4 sm:p-5">
        <div className="flex items-baseline justify-between">
          <h1 className="display text-2xl font-bold text-balance" style={{ color: 'var(--ink)' }}>
            {t('swap.title')}
          </h1>
        </div>
        <p className="text-pretty text-xs" style={{ color: 'var(--muted)' }}>
          {t('swap.subtitle')}
        </p>

        <div className="relative space-y-2">
          <TokenInput
            label={t('swap.youPay')}
            symbol={s.tokenIn}
            value={s.amount}
            onChange={s.changeAmount}
            balance={s.isConnected && !s.wrongChain ? (s.balanceIn.display ?? '...') : undefined}
            onMax={s.isConnected && !s.wrongChain && s.balanceIn.raw ? s.setMax : undefined}
            error={s.insufficient}
          />

          <div className="pointer-events-none absolute inset-x-0 top-1/2 z-10 flex -translate-y-1/2 justify-center">
            <motion.button
              type="button"
              aria-label={t('swap.direction')}
              onClick={() => {
                setFlipTurns((n) => n + 1)
                s.flip()
              }}
              animate={{ rotate: flipTurns * 180 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="pointer-events-auto flex size-11 items-center justify-center rounded-full border-4 border-white text-white shadow-lg"
              style={{ background: 'var(--accent)' }}
            >
              <ArrowDown className="size-4" />
            </motion.button>
          </div>

          <TokenInput
            label={t('swap.youReceive')}
            symbol={s.tokenOut}
            value={receiveAmount}
            readOnly
            loading={quoting}
            balance={s.isConnected && !s.wrongChain ? (s.balanceOut.display ?? '...') : undefined}
          />
        </div>

        <AnimatePresence initial={false}>
          {s.quote && (
            <motion.div
              key="quote"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              className="overflow-hidden"
            >
              <QuotePreview
                quote={s.quote}
                amountIn={s.amount}
                slippageBps={s.slippageBps}
                onSlippageChange={s.setSlippageBps}
                disabled={s.swapPhase === 'signing'}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {s.quotePhase === 'error' && s.quoteError && <ErrorNotice error={s.quoteError} />}
        {s.swapError && <ErrorNotice error={s.swapError} />}
        {s.receipt && <SuccessReceipt receipt={s.receipt} onDismiss={s.dismissReceipt} />}

        {emptyWallet && (
          <div className="glass-inner flex items-start gap-3 rounded-2xl p-3.5">
            <Droplets className="mt-0.5 size-4 shrink-0" style={{ color: 'var(--accent-hover)' }} />
            <p className="text-pretty text-xs leading-relaxed" style={{ color: 'var(--ink-2)' }}>
              {t('faucet.before')}
              <a
                href={FAUCET_URL}
                target="_blank"
                rel="noreferrer"
                className="font-semibold underline"
                style={{ color: 'var(--accent-hover)' }}
              >
                {t('faucet.link')}
              </a>
              {t('faucet.after')}
            </p>
          </div>
        )}

        {renderCta()}

        <p className="text-pretty text-center text-[11px] leading-relaxed" style={{ color: 'var(--subtle)' }}>
          {t('swap.disclaimer')}
        </p>
      </div>
    </section>
  )
}
