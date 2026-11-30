// Store configuration. No secrets belong here (this file is public in the browser).
window.STORE_CONFIG = {
  STORE_NAME: "Crypto Store",
  CURRENCY: "USDT",
  API_BASE: "",                 // empty = same server (recommended). Set only if the API runs on another address
  DEFAULT_LANG: "en",           // "en" or "ar"
  SUPPORT_EMAIL: "",            // shown in the footer when set
  // Refund guarantee shown at the top of the page and on the refund page.
  REFUND: { ENABLED: true, DEDUCTION_PERCENT: 10, WINDOW_DAYS: 7 },
  // Extra payment methods (no secrets here, this file is public).
  // LINK_METHODS: a button that opens a hosted payment page (Stripe Payment Link, PayPal link, card checkout, Wise, ...).
  //   url can be one link for all products, or per product id in "urls".
  // MANUAL_METHODS: a button that shows instructions (bank transfer, Wise, Payoneer, Cash App, Zelle, ...).
  // Both are empty until the owner adds real data. See admin guide in server/admin.html.
  LINK_METHODS: [
    // { id: "card", label: "Card / PayPal", label_ar: "بطاقة / PayPal", url: "https://...", urls: { "mizan-ar": "https://..." } }
  ],
  MANUAL_METHODS: [
    // { id: "bank", label: "Bank transfer", label_ar: "تحويل بنكي",
    //   instructions: "Bank: ...\nIBAN: ...\nReference: your order number",
    //   instructions_ar: "البنك: ...\nIBAN: ...\nالمرجع: رقم طلبك" }
  ],
  // One payment button per entry. Each address must be confirmed by the owner before going live.
  WALLETS: [
    { asset: "USDT", network: "ERC20",   chain: "Ethereum", address: "0x0ae8ed0a15c779920aed5de2f12796108c747fda" },
    { asset: "USDT", network: "TRC20",   chain: "Tron",     address: "TGGsUQHwZXD2XhqVmL1zoRvF9MwnJejjgh" },
    { asset: "USDC", network: "ERC20",   chain: "Ethereum", address: "0x0ae8ed0a15c779920aed5de2f12796108c747fda" },
    { asset: "BTC",  network: "Bitcoin", chain: "Bitcoin",  address: "bc1q9s7d0ljz4jkagt5s78vaz0d83v39t0rzvm4ctv" }
  ]
};
