const en = {
  'lang.label': 'Language',

  'swap.title': 'Swap dollars and euros',
  'swap.subtitle': 'Trade USDC and EURC straight from your wallet on Arc Testnet.',
  'swap.youPay': 'You pay',
  'swap.youReceive': 'You receive',
  'swap.direction': 'Swap direction',
  'swap.balance': 'Balance: {amount}',
  'swap.max': 'Max',
  'swap.gettingQuote': 'Getting quote',
  'swap.amountLabel': '{label} amount in {symbol}',
  'swap.disclaimer':
    "Swaps are routed through a swap service provider that may vary by route and is subject to change. By swapping you agree to that provider's terms. Testnet tokens have no real value.",

  'token.USDC': 'USD Coin',
  'token.EURC': 'Euro Coin',

  'cta.connect': 'Connect wallet',
  'cta.switch': 'Switch to Arc Testnet',
  'cta.enterAmount': 'Enter an amount',
  'cta.insufficient': 'Not enough {symbol}',
  'cta.quoting': 'Getting your quote...',
  'cta.noQuote': 'No quote available',
  'cta.swap': 'Swap {amount} {tokenIn} to {tokenOut}',
  'cta.confirm': 'Confirm in your wallet...',

  'faucet.before': 'Your wallet has no USDC or EURC yet. Get free test tokens from the ',
  'faucet.link': 'Circle faucet',
  'faucet.after': '.',

  'quote.rate': 'Rate',
  'quote.minReceived': 'Minimum received',
  'quote.fee': 'Fee ({type})',
  'quote.slippage': 'Max slippage',

  'receipt.title': 'Swap complete',
  'receipt.dismiss': 'Dismiss',
  'receipt.status': 'Status: {status}',
  'receipt.explorer': 'View on explorer',

  'error.cancelled': 'You cancelled the request in your wallet.',
  'error.insufficient': 'Not enough balance to cover this swap and its gas.',
  'error.accountChanged': 'Your wallet account changed. Please review a fresh quote.',
  'error.sameToken': 'Choose two different tokens.',
  'error.other': 'Something went wrong: {detail}',
} as const

export type MessageKey = keyof typeof en

const vi: Record<MessageKey, string> = {
  'lang.label': 'Ngôn ngữ',

  'swap.title': 'Đổi đô la và euro',
  'swap.subtitle': 'Giao dịch USDC và EURC ngay từ ví của bạn trên Arc Testnet.',
  'swap.youPay': 'Bạn trả',
  'swap.youReceive': 'Bạn nhận',
  'swap.direction': 'Đảo chiều đổi',
  'swap.balance': 'Số dư: {amount}',
  'swap.max': 'Tối đa',
  'swap.gettingQuote': 'Đang lấy báo giá',
  'swap.amountLabel': '{label}: số lượng {symbol}',
  'swap.disclaimer':
    'Giao dịch được định tuyến qua một nhà cung cấp dịch vụ swap, nhà cung cấp có thể thay đổi theo từng tuyến. Khi swap, bạn đồng ý với điều khoản của nhà cung cấp đó. Token testnet không có giá trị thực.',

  'token.USDC': 'Đô la Mỹ (USDC)',
  'token.EURC': 'Euro (EURC)',

  'cta.connect': 'Kết nối ví',
  'cta.switch': 'Chuyển sang Arc Testnet',
  'cta.enterAmount': 'Nhập số lượng',
  'cta.insufficient': 'Không đủ {symbol}',
  'cta.quoting': 'Đang lấy báo giá...',
  'cta.noQuote': 'Chưa có báo giá',
  'cta.swap': 'Đổi {amount} {tokenIn} sang {tokenOut}',
  'cta.confirm': 'Hãy xác nhận trong ví...',

  'faucet.before': 'Ví của bạn chưa có USDC hay EURC. Nhận token thử nghiệm miễn phí tại ',
  'faucet.link': 'faucet của Circle',
  'faucet.after': '.',

  'quote.rate': 'Tỷ giá',
  'quote.minReceived': 'Nhận tối thiểu',
  'quote.fee': 'Phí ({type})',
  'quote.slippage': 'Trượt giá tối đa',

  'receipt.title': 'Đổi thành công',
  'receipt.dismiss': 'Đóng',
  'receipt.status': 'Trạng thái: {status}',
  'receipt.explorer': 'Xem trên explorer',

  'error.cancelled': 'Bạn đã hủy yêu cầu trong ví.',
  'error.insufficient': 'Số dư không đủ để thực hiện giao dịch và trả phí gas.',
  'error.accountChanged': 'Tài khoản ví đã thay đổi. Hãy lấy lại báo giá mới.',
  'error.sameToken': 'Hãy chọn hai token khác nhau.',
  'error.other': 'Đã xảy ra lỗi: {detail}',
}

export type Lang = 'en' | 'vi'

export const MESSAGES: Record<Lang, Record<MessageKey, string>> = { en, vi }

export const LOCALES: Record<Lang, { locale: string; connectKit: 'en-US' | 'vi-VN'; label: string }> = {
  en: { locale: 'en-US', connectKit: 'en-US', label: 'EN' },
  vi: { locale: 'vi-VN', connectKit: 'vi-VN', label: 'VI' },
}
