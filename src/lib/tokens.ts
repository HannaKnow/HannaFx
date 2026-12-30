import { isAddress, type Address } from 'viem'
import { arcTestnet } from 'viem/chains'
import { requireChain } from '@/onchain-facts'

export const ARC_CHAIN_ID = arcTestnet.id
export const ARC_CHAIN = requireChain(ARC_CHAIN_ID)
export const ARC_SWAP_CHAIN = 'Arc_Testnet' as const

export type TokenSymbol = 'USDC' | 'EURC'

export interface SwapToken {
  symbol: TokenSymbol
  address: Address
  decimals: number
}

const eurcAddress = import.meta.env.VITE_EURC_ADDRESS_ARC_TESTNET as string | undefined
if (!eurcAddress || !isAddress(eurcAddress)) {
  throw new Error('VITE_EURC_ADDRESS_ARC_TESTNET is missing or invalid in .env')
}

const usdcFact = ARC_CHAIN.usdc
if (!usdcFact) {
  throw new Error('USDC is not registered for Arc Testnet')
}

export const TOKENS: Record<TokenSymbol, SwapToken> = {
  USDC: {
    symbol: 'USDC',
    address: usdcFact.address as Address,
    decimals: usdcFact.decimals,
  },
  EURC: {
    symbol: 'EURC',
    address: eurcAddress,
    decimals: 6,
  },
}

export function otherToken(symbol: TokenSymbol): TokenSymbol {
  return symbol === 'USDC' ? 'EURC' : 'USDC'
}

export const SLIPPAGE_PRESETS_BPS = [10, 50, 100] as const
export const FAUCET_URL = 'https://faucet.circle.com'
