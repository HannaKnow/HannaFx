import { AppKit, type SwapEstimate } from '@circle-fin/app-kit'
import { createViemAdapterFromProvider } from '@circle-fin/adapter-viem-v2'
import type { EIP1193Provider } from 'viem'
import { ARC_SWAP_CHAIN, type TokenSymbol } from './tokens'

export type SwapQuote = SwapEstimate
export type SwapOutcome = Awaited<ReturnType<AppKit['swap']>>

export interface SwapRequest {
  tokenIn: TokenSymbol
  tokenOut: TokenSymbol
  amountIn: string
  slippageBps: number
}

// Keyless: no API key ever reaches browser code.
const kit = new AppKit()

async function buildFrom(provider: EIP1193Provider) {
  const adapter = await createViemAdapterFromProvider({ provider })
  return { adapter, chain: ARC_SWAP_CHAIN }
}

export type ErrorCode = 'cancelled' | 'insufficient' | 'accountChanged' | 'sameToken' | 'other'

/** A translatable error: the UI turns `code` into text, `detail` is the raw message. */
export interface AppError {
  code: ErrorCode
  detail?: string
}

class SwapInputError extends Error {
  readonly code: ErrorCode
  constructor(code: ErrorCode) {
    super(code)
    this.code = code
  }
}

function assertSwappable(request: SwapRequest) {
  if (request.tokenIn === request.tokenOut) {
    throw new SwapInputError('sameToken')
  }
}

export async function reviewSwap(provider: EIP1193Provider, request: SwapRequest): Promise<SwapQuote> {
  assertSwappable(request)
  return kit.estimateSwap({
    from: await buildFrom(provider),
    tokenIn: request.tokenIn,
    tokenOut: request.tokenOut,
    amountIn: request.amountIn,
    config: { slippageBps: request.slippageBps },
  })
}

// Called only from the user's click on the Swap button.
export async function executeSwap(provider: EIP1193Provider, request: SwapRequest): Promise<SwapOutcome> {
  assertSwappable(request)
  return kit.swap({
    from: await buildFrom(provider),
    tokenIn: request.tokenIn,
    tokenOut: request.tokenOut,
    amountIn: request.amountIn,
    config: { slippageBps: request.slippageBps },
  })
}

export function toAppError(err: unknown): AppError {
  if (err instanceof SwapInputError) return { code: err.code }
  const raw = err instanceof Error ? err.message : String(err)
  if (/user rejected|denied|rejected the request/i.test(raw)) return { code: 'cancelled' }
  if (/insufficient/i.test(raw)) return { code: 'insufficient' }
  return { code: 'other', detail: raw.length > 220 ? `${raw.slice(0, 220)}...` : raw }
}
