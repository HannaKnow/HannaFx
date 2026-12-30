## Implementation Plan: Arc FX Swap (USDC <-> EURC)

### Summary
Ung dung doi stablecoin USDC <-> EURC tren Arc Testnet. Nguoi dung ket noi vi trinh duyet, xem bao gia, roi bam Swap. Giao dien sinh dong, than thien. Bat dau tu mau circlefin/arc-stablecoin-fx cua Circle roi tuy chinh.

### Architecture
- Blockchain: Arc Testnet (chain ID tu `@/onchain-facts`). Gas tra bang USDC. Chi testnet; USDC testnet tu https://faucet.circle.com.
- Contract: Khong viet hay deploy contract. Doi token bang Circle App Kit (`@circle-fin/app-kit`: `estimateSwap`, `swap`). Tren Arc chi ho tro USDC, EURC, cirBTC; app chi cung cap cap USDC <-> EURC.
- Frontend: Vite + React + Tailwind (scaffold hien co), framer-motion, lucide-react, @web3icons/react. The swap trung tam: o "Ban tra", o "Ban nhan", nut dao chieu, dong xem truoc (ty gia, phi, slippage), trang thai giao dich. So du doc bang balanceOf (ERC-20) qua wagmi; parse/format qua `@/onchain-money`.
- Wallet: ConnectKit + wagmi (da noi san trong src/main.tsx, src/config.ts dung injected()). Adapter: `createViemAdapterFromProvider({ provider })` tu connector. Khong dung khoa API trong trinh duyet (keyless).
- Style: Arc Light, the kinh mo nhe, Space Grotesk + DM Sans, hoat anh spring khi dao chieu, icon token, copy than thien. Khong emoji, khong tien trinh gia.

### Files to Create/Modify
1. (clone) circlefin/arc-stablecoin-fx - tham khao luong swap; doc README truoc; giu scaffold Vite va chuyen logic sang.
2. .env - them VITE_EURC_ADDRESS_ARC_TESTNET=0x89B50855Aa3bE2F677cD6303Cec089B5F319D72a (onchain-facts khong co EURC; chi gia tri cong khai).
3. src/config.ts - giu Arc Testnet, dat RPC tuong minh thay http() mac dinh.
4. src/main.tsx - ConnectKitProvider customTheme (hex) hop tong giao dien.
5. src/lib/tokens.ts - dinh nghia USDC/EURC (symbol, dia chi, decimals, icon); USDC lay tu getUsdc.
6. src/lib/swapKit.ts - khoi tao AppKit, getAdapter, reviewSwap (estimateSwap), executeSwap (swap), slippageBps mac dinh.
7. src/hooks/useTokenBalance.ts - doc so du ERC-20 theo chainId Arc Testnet.
8. src/hooks/useSwap.ts - may trang thai: nhap so, dang bao gia, co bao gia, cho ky, dang xac nhan, thanh cong, loi; xu ly chuyen mang.
9. src/components/SwapCard.tsx - the swap chinh (hai o token, nut dao, Max/chip).
10. src/components/TokenInput.tsx - o nhap so lon, so du, icon token.
11. src/components/QuotePreview.tsx - ty gia, so nhan uoc tinh, phi, slippage, luu y nha cung cap dinh tuyen va dieu khoan.
12. src/components/SwapStatus.tsx - trang thai giao dich that va lien ket explorer (buildTxExplorerUrl).
13. src/components/Header.tsx - logo, ConnectKitButton, huy hieu Arc Testnet, lien ket faucet.
14. src/App.tsx - bo cuc, trang thai chua ket noi / so du bang 0 (huong dan faucet).
15. src/index.css, tailwind.config.js - token mau Arc Light, phong chu, tien ich glass.

### Build Sequence
1. Clone circlefin/arc-stablecoin-fx, doc README va phan swap, xac dinh phan dung lai.
2. Cau hinh .env (dia chi EURC) va src/config.ts (RPC tuong minh); kiem tra src/main.tsx.
3. Viet src/lib/tokens.ts, src/lib/swapKit.ts, cac hook so du va swap.
4. Dung SwapCard, TokenInput, QuotePreview, SwapStatus, Header.
5. Ghep App.tsx voi cac trang thai trong, chua ket noi, sai mang, dang tai, loi, thanh cong.
6. Ap dung phong cach vui tuoi (token CSS, framer-motion, ton trong reduced motion).
7. Chay typecheck va lint, ra soat giao dien; kiem tra bang vi testnet that trong ban xem truoc.

### Done When
- [ ] Ket noi duoc vi qua ConnectKit; nhac chuyen sang Arc Testnet neu sai mang.
- [ ] Hien thi dung so du USDC va EURC that, khong cong trung so du native va ERC-20.
- [ ] Nhap so tien ra bao gia that tu estimateSwap (ty gia, phi, slippage, so nhan uoc tinh).
- [ ] Nut Swap chi xuat hien sau khi co bao gia; swap() chi chay khi nguoi dung bam.
- [ ] Dao chieu USDC <-> EURC hoat dong hai huong; chan cap khong hop le.
- [ ] Giao dich thanh cong hien so nhan thuc te va lien ket explorer testnet; loi co thong bao va cach thu lai.
- [ ] Khong co khoa bi mat/khoa API/private key trong ma trinh duyet; typecheck va lint pass.
- [ ] Dung duoc tren di dong (nut >= 44px) va may tinh.
