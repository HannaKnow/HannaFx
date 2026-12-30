import { useCallback, useEffect, useMemo, useState } from 'react'
import { useAccount, useSwitchChain } from 'wagmi'
import type { EIP1193Provider } from 'viem'
import { parseUnitsExact } from '@/onchain-money'
import { ARC_CHAIN_ID, TOKENS, otherToken, type TokenSymbol } from '@/lib/tokens'
import {
  toAppError,
  type AppError,
  executeSwap,
  reviewSwap,
  type SwapOutcome,
  type SwapQuote,
  type SwapRequest,
} from '@/lib/swapKit'
import { useTokenBalance } from './useTokenBalance'

export type QuotePhase = 'idle' | 'quoting' | 'quoted' | 'error'
export type SwapPhase = 'idle' | 'signing' | 'error'

interface ReviewedQuote {
  quote: SwapQuote
  request: SwapRequest
  account: string
}

interface QuoteResult {
  key: string
  reviewed?: ReviewedQuote
  error?: AppError
}

export interface Receipt {
  outcome: SwapOutcome
  tokenIn: TokenSymbol
  tokenOut: TokenSymbol
  amountIn: string
}

// Keep a little USDC back when swapping the full balance: USDC is also Arc's gas token.
const USDC_GAS_RESERVE_RAW = 100_000n // 0.10 USDC (6 decimals)
const QUOTE_DEBOUNCE_MS = 500

export function useSwap() {
  const { address, connector, chainId, isConnected } = useAccount()
  const { switchChainAsync, isPending: isSwitching } = useSwitchChain()

  const [tokenIn, setTokenIn] = useState<TokenSymbol>('USDC')
  const [amount, setAmount] = useState('')
  const [slippageBps, setSlippageBps] = useState(50)
  const [quoteResult, setQuoteResult] = useState<QuoteResult | null>(null)
  const [swapPhase, setSwapPhase] = useState<SwapPhase>('idle')
  const [swapError, setSwapError] = useState<AppError | null>(null)
  const [receipt, setReceipt] = useState<Receipt | null>(null)

  const tokenOut = otherToken(tokenIn)
  const balanceIn = useTokenBalance(tokenIn)
  const balanceOut = useTokenBalance(tokenOut)
  const wrongChain = isConnected && chainId !== ARC_CHAIN_ID

  const parsedAmount = useMemo(() => {
    if (!/^\d*\.?\d+$|^\d+\.$/.test(amount)) return null
    try {
      const raw = parseUnitsExact(amount, TOKENS[tokenIn].decimals)
      return raw > 0n ? raw : null
    } catch {
      return null
    }
  }, [amount, tokenIn])

  const insufficient =
    parsedAmount !== null && balanceIn.raw !== undefined && parsedAmount > balanceIn.raw

  const canQuote = isConnected && !wrongChain && parsedAmount !== null && !insufficient && Boolean(connector)
  const quoteKey = canQuote && address ? `${address}|${tokenIn}|${amount}|${slippageBps}` : null

  useEffect(() => {
    if (!quoteKey || !connector || !address) return

    const request: SwapRequest = { tokenIn, tokenOut, amountIn: amount.replace(/\.$/, ''), slippageBps }
    const timer = setTimeout(() => {
      void (async () => {
        try {
          const provider = (await connector.getProvider()) as EIP1193Provider
          const quote = await reviewSwap(provider, request)
          setQuoteResult({ key: quoteKey, reviewed: { quote, request, account: address } })
        } catch (err) {
          setQuoteResult({ key: quoteKey, error: toAppError(err) })
        }
      })()
    }, QUOTE_DEBOUNCE_MS)

    return () => clearTimeout(timer)
  }, [quoteKey, connector, address, amount, tokenIn, tokenOut, slippageBps])

  // Results are keyed by the inputs they answer, so a stale answer is never shown for new inputs.
  const current = quoteKey !== null && quoteResult?.key === quoteKey ? quoteResult : null
  const reviewed = current?.reviewed ?? null
  const quoteError = current?.error ?? null
  const quotePhase: QuotePhase = quoteKey === null ? 'idle' : !current ? 'quoting' : reviewed ? 'quoted' : 'error'

  const changeAmount = useCallback((value: string) => {
    setReceipt(null)
    setSwapError(null)
    setSwapPhase('idle')
    setAmount(value)
  }, [])

  const flip = useCallback(() => {
    setReceipt(null)
    setSwapError(null)
    setAmount('')
    setTokenIn((current) => otherToken(current))
  }, [])

  const setMax = useCallback(() => {
    if (balanceIn.raw === undefined || balanceIn.exact === undefined) return
    let raw = balanceIn.raw
    if (tokenIn === 'USDC') raw = raw > USDC_GAS_RESERVE_RAW ? raw - USDC_GAS_RESERVE_RAW : 0n
    const decimals = TOKENS[tokenIn].decimals
    const whole = raw / 10n ** BigInt(decimals)
    const frac = (raw % 10n ** BigInt(decimals)).toString().padStart(decimals, '0').replace(/0+$/, '')
    changeAmount(raw === 0n ? '' : frac ? `${whole}.${frac}` : `${whole}`)
  }, [balanceIn.raw, balanceIn.exact, tokenIn, changeAmount])

  const switchToArc = useCallback(async () => {
    try {
      await switchChainAsync({ chainId: ARC_CHAIN_ID })
    } catch (err) {
      setSwapError(toAppError(err))
    }
  }, [switchChainAsync])

  const swap = useCallback(async () => {
    if (!reviewed || !connector || !address) return
    if (reviewed.account !== address) {
      setSwapError({ code: 'accountChanged' })
      return
    }
    setSwapPhase('signing')
    setSwapError(null)
    try {
      const provider = (await connector.getProvider()) as EIP1193Provider
      const outcome = await executeSwap(provider, reviewed.request)
      setReceipt({
        outcome,
        tokenIn: reviewed.request.tokenIn,
        tokenOut: reviewed.request.tokenOut,
        amountIn: reviewed.request.amountIn,
      })
      setAmount('')
      setSwapPhase('idle')
      void balanceIn.refetch()
      void balanceOut.refetch()
    } catch (err) {
      setSwapError(toAppError(err))
      setSwapPhase('error')
    }
  }, [reviewed, connector, address, balanceIn, balanceOut])

  return {
    isConnected,
    wrongChain,
    isSwitching,
    tokenIn,
    tokenOut,
    amount,
    slippageBps,
    setSlippageBps,
    changeAmount,
    flip,
    setMax,
    switchToArc,
    balanceIn,
    balanceOut,
    parsedAmount,
    insufficient,
    quotePhase,
    quote: reviewed?.quote ?? null,
    quoteError,
    swapPhase,
    swapError,
    receipt,
    dismissReceipt: () => setReceipt(null),
    swap,
  }
}
