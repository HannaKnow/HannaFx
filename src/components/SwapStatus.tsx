import { motion } from 'framer-motion'
import { AlertCircle, CheckCircle2, ExternalLink, X } from 'lucide-react'
import { buildTxExplorerUrl } from '@/onchain-facts'
import { ARC_CHAIN_ID } from '@/lib/tokens'
import type { Receipt } from '@/hooks/useSwap'
import type { AppError } from '@/lib/swapKit'
import { useI18n } from '@/i18n/useI18n'

const enter = {
  initial: { opacity: 0, y: 8, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { type: 'spring', stiffness: 380, damping: 30 },
} as const

export function ErrorNotice({ error }: { error: AppError }) {
  const { t } = useI18n()
  const message =
    error.code === 'other' ? t('error.other', { detail: error.detail ?? '' }) : t(`error.${error.code}`)
  return (
    <motion.div {...enter} role="alert" className="glass-inner flex items-start gap-2.5 rounded-2xl p-3.5">
      <AlertCircle className="mt-0.5 size-4 shrink-0" style={{ color: 'var(--danger)' }} />
      <p className="text-pretty text-xs leading-relaxed" style={{ color: 'var(--ink-2)' }}>
        {message}
      </p>
    </motion.div>
  )
}

export function SuccessReceipt({ receipt, onDismiss }: { receipt: Receipt; onDismiss: () => void }) {
  const { t, formatNumber } = useI18n()
  const { outcome } = receipt
  const received = outcome.amountOut
  const txUrl = outcome.txHash ? buildTxExplorerUrl(ARC_CHAIN_ID, outcome.txHash) : null

  return (
    <motion.div {...enter} className="glass-inner relative rounded-2xl p-4">
      <button
        type="button"
        onClick={onDismiss}
        aria-label={t('receipt.dismiss')}
        className="absolute right-2 top-2 flex size-8 items-center justify-center rounded-full"
        style={{ color: 'var(--subtle)' }}
      >
        <X className="size-4" />
      </button>
      <div className="flex items-center gap-2">
        <CheckCircle2 className="size-5" style={{ color: 'var(--success)' }} />
        <span className="display text-base font-bold" style={{ color: 'var(--success)' }}>
          {t('receipt.title')}
        </span>
      </div>
      <p className="mt-2 text-sm tabular-nums" style={{ color: 'var(--ink)' }}>
        {formatNumber(receipt.amountIn)} {receipt.tokenIn}
        {received ? (
          <>
            {' '}
            → <strong>{formatNumber(received)}</strong> {receipt.tokenOut}
          </>
        ) : null}
      </p>
      {outcome.progress.status !== 'DONE' && (
        <p className="mt-1 text-xs" style={{ color: 'var(--muted)' }}>
          {t('receipt.status', { status: outcome.progress.status })}
        </p>
      )}
      {txUrl && (
        <a
          href={txUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex min-h-[32px] items-center gap-1 text-xs font-semibold"
          style={{ color: 'var(--accent-hover)' }}
        >
          {t('receipt.explorer')} <ExternalLink className="size-3" />
        </a>
      )}
    </motion.div>
  )
}
