# HannaFx

A friendly app for swapping USDC and EURC (dollars and euros) straight from your browser wallet on Arc Testnet. Enter an amount, review the live quote, then confirm the swap in your wallet.

Built with [Arc Studio](https://studio.arc.io)

## Languages

The app is available in English and Vietnamese. Use the EN | VI switch in the header; the choice is remembered. To add a language, add its texts in `src/i18n/messages.ts`.

## Tech stack

- Vite, React, TypeScript, Tailwind CSS
- wagmi, viem and ConnectKit for wallet connection
- Circle App Kit for quotes and swaps
- framer-motion for animation

## Development

Prerequisites: [Bun](https://bun.sh) and a browser wallet (for example MetaMask).

Install and run:

```bash
bun install
bun run dev
```

Other scripts: `bun run check` (lint and typecheck).

### Environment variables

- `VITE_EURC_ADDRESS_ARC_TESTNET`: public EURC token address on Arc Testnet.

Get free testnet USDC and EURC from https://faucet.circle.com.
