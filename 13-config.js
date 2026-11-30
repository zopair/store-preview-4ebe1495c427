// Store configuration. No secrets belong here (this file is public in the browser).
window.STORE_CONFIG = {
  STORE_NAME: "Crypto Store",
  CURRENCY: "USDT",
  DEFAULT_LANG: "en",           // "en" or "ar"
  SUPPORT_EMAIL: "",            // shown in the footer when set
  // Refund guarantee shown at the top of the page and on the refund page.
  REFUND: { ENABLED: true, DEDUCTION_PERCENT: 10, WINDOW_DAYS: 7 },
  // One payment button per entry. Each address must be confirmed by the owner before going live.
  WALLETS: [
    { asset: "USDT", network: "ERC20",   chain: "Ethereum", address: "0x0ae8ed0a15c779920aed5de2f12796108c747fda" },
    { asset: "USDT", network: "TRC20",   chain: "Tron",     address: "TGGsUQHwZXD2XhqVmL1zoRvF9MwnJejjgh" },
    { asset: "USDC", network: "ERC20",   chain: "Ethereum", address: "0x0ae8ed0a15c779920aed5de2f12796108c747fda" },
    { asset: "BTC",  network: "Bitcoin", chain: "Bitcoin",  address: "bc1q9s7d0ljz4jkagt5s78vaz0d83v39t0rzvm4ctv" }
  ]
};
