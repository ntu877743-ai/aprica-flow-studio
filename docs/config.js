/**
 * Aprica Flow Studio — Public Storefront Configuration
 * --------------------------------------------------------------------------
 * This file contains ONLY public values safe for GitHub Pages.
 * NEVER put Telegram Bot Tokens, SePay API keys, or Gemini API keys here!
 * All secrets belong in Google Apps Script -> Project Settings -> Script Properties.
 */
window.APRICA_CONFIG = {
  brandName: "Aprica Flow Studio",
  taglineVi: "Tự động hóa & UI/UX — 0đ phí duy trì",
  taglineEn: "Zero-Cost Automation & UI/UX Studio",
  orderPrefix: "AFS",
  contactEmail: "ntu877743@gmail.com",
  telegramBotUsername: "ApricaFlowBot", // Replace with your @BotFather username (without @)
  storefrontUrl: "https://ntu877743-ai.github.io/aprica-flow-studio/",
  githubRepoUrl: "https://github.com/ntu877743-ai/aprica-flow-studio",

  /**
   * Google Apps Script Web App URL (ends with /exec).
   * Leave empty while testing; storefront runs cleanly in interactive preview mode.
   */
  appsScriptWebAppUrl: "",

  /**
   * Vietnam VietQR Configuration (100% direct to your own VN bank account).
   * Bank IDs supported by img.vietqr.io: MB, VCB, TCB, ACB, TPB, BIDV, VPB, VIB, STB, MSB...
   */
  vietqr: {
    bankId: "MB",
    accountNo: "YOUR_ACCOUNT_NO", // Replace with your real bank account number
    accountName: "YOUR FULL NAME", // Uppercase without Vietnamese diacritics
    template: "compact2",
    momoNote: "MoMo / ZaloPay available via Telegram Bot",
  },

  /**
   * International Checkout Links (NO personal PayPal required!).
   * Recommended: Gumroad or Lemon Squeezy (payout directly to VN Bank / Payoneer / Wise).
   * Leave empty to route buyers cleanly to instant Email / Telegram invoice request.
   */
  intlLinks: {
    liteUrl: "",
    proUrl: "",
    starterUrl: "",
    uiuxUrl: "",
    launchpadUrl: "",
    directNoteVi: "Quốc tế: Gumroad / Lemon Squeezy (Thẻ, Apple Pay, Payoneer) — hoặc yêu cầu hóa đơn qua Email/Telegram.",
    directNoteEn: "Pay securely via Gumroad / Lemon Squeezy (Card, Apple Pay) or request a Payoneer / Wise / PayPal invoice via email.",
  },

  /**
   * Public download fallback for Lite lead magnet (optional GitHub Release / Drive link).
   */
  liteDownloadUrl: "https://github.com/ntu877743-ai/aprica-flow-studio/raw/main/dist/Aprica-Flow-OS-Lite.zip",

  /**
   * Product & Service Catalog (single source of truth for prices & codes).
   */
  catalog: {
    lite: {
      id: "lite",
      code: "LITE",
      vnd: 0,
      usd: 0,
      type: "digital",
      deliveryVi: "Tải ngay lập tức",
      deliveryEn: "Instant download",
      nameVi: "Aprica Flow OS — Bản Lite",
      nameEn: "Aprica Flow OS — Lite Edition",
    },
    pro: {
      id: "pro",
      code: "PRO",
      vnd: 299000,
      usd: 19,
      type: "digital",
      deliveryVi: "Tự giao 24/7 (3–60 giây)",
      deliveryEn: "Instant 24/7 auto-delivery",
      nameVi: "Aprica Flow OS — Bản Pro",
      nameEn: "Aprica Flow OS — Pro Edition",
    },
    starter: {
      id: "starter",
      code: "START",
      vnd: 1490000,
      usd: 69,
      type: "service",
      deliveryVi: "Bàn giao trong 24 giờ",
      deliveryEn: "Delivered in 24 hours",
      nameVi: "Starter Automation Setup",
      nameEn: "Starter Automation Setup",
    },
    uiux: {
      id: "uiux",
      code: "UIUX",
      vnd: 1990000,
      usd: 89,
      type: "service",
      deliveryVi: "Bàn giao trong 24–48 giờ",
      deliveryEn: "Delivered in 24–48 hours",
      nameVi: "UI/UX Landing Page & Redesign",
      nameEn: "UI/UX Landing Page & Redesign",
    },
    launchpad: {
      id: "launchpad",
      code: "LAUNCH",
      vnd: 2990000,
      usd: 129,
      type: "service",
      deliveryVi: "Bàn giao trong 48 giờ",
      deliveryEn: "Delivered in 48 hours",
      nameVi: "Pro Launchpad (Full Web + Bot + QR + CRM)",
      nameEn: "Pro Launchpad (Web + Bot + Auto-QR + CRM)",
    },
  },
};
