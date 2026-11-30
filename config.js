// Store configuration. No secrets belong in this file (it is public in the browser).
window.STORE_CONFIG = {
  MODE: "demo",            // "demo" = simulated payments, "live" = real Binance Pay via server/
  API_BASE: "",            // URL of the server/ backend, e.g. "https://pay.yourstore.com" (live mode)
  CURRENCY: "USDT",
  // Direct wallet payments. Empty list hides this option. Each address must be confirmed by the owner before going live.
  WALLETS: [
    { asset: "USDT", network: "ERC20", address: "0x0ae8ed0a15c779920aed5de2f12796108c747fda" },
    { asset: "BTC", network: "Bitcoin", address: "bc1q9s7d0ljz4jkagt5s78vaz0d83v39t0rzvm4ctv" },
    { asset: "USDT", network: "TRC20", address: "TGGsUQHwZXD2XhqVmL1zoRvF9MwnJejjgh" },
    { asset: "USDC", network: "ERC20", address: "0x0ae8ed0a15c779920aed5de2f12796108c747fda" }
  ],
  // Instant refund policy. Customer gets back (100 - DEDUCTION_PERCENT)% of the price.
  // The server has its own REFUND_DEDUCTION_PERCENT env value, which is the one actually used in live mode. Keep both equal.
  REFUND: { ENABLED: true, DEDUCTION_PERCENT: 10, WINDOW_DAYS: 7 },
  STORE_NAME: "Crypto Store"
};
