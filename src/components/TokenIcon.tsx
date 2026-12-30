import { TokenEURC, TokenUSDC } from '@web3icons/react'
import type { TokenSymbol } from '@/lib/tokens'

export function TokenIcon({ symbol, size = 28 }: { symbol: TokenSymbol; size?: number }) {
  return symbol === 'USDC' ? (
    <TokenUSDC variant="background" size={size} />
  ) : (
    <TokenEURC variant="background" size={size} />
  )
}
