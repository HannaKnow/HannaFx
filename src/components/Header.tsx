import { ConnectKitButton } from 'connectkit'
import { ArrowLeftRight } from 'lucide-react'
import { ARC_CHAIN } from '@/lib/tokens'
import { LanguageSwitcher } from './LanguageSwitcher'

export function Header() {
  return (
    <header className="mb-8 flex items-center justify-between gap-3">
      <div className="flex items-center gap-2.5">
        <div
          className="flex size-10 items-center justify-center rounded-2xl text-white"
          style={{ background: 'var(--accent)' }}
          aria-hidden
        >
          <ArrowLeftRight className="size-5" />
        </div>
        <div className="leading-tight">
          <div className="display text-lg font-bold" style={{ color: 'var(--ink)' }}>
            HannaFx
          </div>
          <div
            className="text-[11px] font-semibold uppercase tracking-[0.08em]"
            style={{ color: 'var(--subtle)' }}
          >
            {ARC_CHAIN.name}
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <LanguageSwitcher />
        <ConnectKitButton showBalance={false} />
      </div>
    </header>
  )
}
