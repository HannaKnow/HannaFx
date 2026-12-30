import { useAccount, useReadContract } from 'wagmi'
import { erc20Abi } from 'viem'
import { formatUnitsExact, formatUnitsFixed } from '@/onchain-money'
import { ARC_CHAIN_ID, TOKENS, type TokenSymbol } from '@/lib/tokens'

export function useTokenBalance(symbol: TokenSymbol) {
  const { address } = useAccount()
  const token = TOKENS[symbol]
  const { data, isLoading, refetch } = useReadContract({
    address: token.address,
    abi: erc20Abi,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    chainId: ARC_CHAIN_ID,
    query: { enabled: Boolean(address), refetchInterval: 15_000 },
  })

  return {
    raw: data,
    /** Exact value for the Max button. */
    exact: data === undefined ? undefined : formatUnitsExact(data, token.decimals),
    /** Rounded value for display. */
    display: data === undefined ? undefined : formatUnitsFixed(data, token.decimals, 2),
    isLoading,
    refetch,
  }
}
