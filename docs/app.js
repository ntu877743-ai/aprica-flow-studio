/* Aprica Flow Studio — Bilingual Storefront, Simulator & Smart Checkout */

(function () {
  "use strict";

  const CFG = window.APRICA_CONFIG || {};
  const CATALOG = CFG.catalog || {};

  const I18N = {
    vi: {
      navDemo: "Demo",
      navProducts: "Sản phẩm",
      navServices: "Dịch vụ",
      navContact: "Đặt làm",
      navFaq: "FAQ",
      navCta: "Mua Bản Pro",
      heroBadge: "0đ phí duy trì/tháng • Chạy 24/7 kể cả khi offline",
      heroTitleA: "Tự động chốt đơn, thu tiền VietQR & giao hàng 24/7",
      heroTitleB: "không tốn 1 đồng server.",
      heroSubtitle:
        "Bộ công cụ Google Sheets + Bot Telegram + đối soát thanh toán 3 lớp và dịch vụ dựng Landing Page UI/UX chuẩn chuyển đổi, bàn giao trong 24–48 giờ.",
      heroCtaPrimary: "Tải Bản Lite Miễn Phí",
      heroCtaSecondary: "Xem Demo Tự Động",
      metric1: "Phí hosting & server",
      metric2: "Tự đối soát & giao hàng",
      metric3: "Bàn giao gói dịch vụ",
      heroVisualTag: "Hệ thống sống",
      demoBadge: "Trải nghiệm thực tế",
      demoTitle: "Mô phỏng luồng tự động chốt đơn & giao hàng 24/7",
      demoSubtitle:
        "Chính website bạn đang xem là hệ thống sống chạy trên hạ tầng miễn phí vĩnh viễn của Google & GitHub — tốn 0 token AI để vận hành.",
      simHeading: "Kịch bản: Khách mua Aprica Flow OS — Bản Pro lúc 02:15 sáng",
      simRunBtn: "Chạy thử luồng tự động",
      simRunning: "Đang chạy...",
      simS1Title: "Khách đặt hàng",
      simS1Desc: "Chọn gói trên Web hoặc Telegram, hệ thống tạo mã AFS-XXXXXX và lưu vào Sheets.",
      simS2Title: "Sinh VietQR động",
      simS2Desc: "Tự điền sẵn số tiền 299.000đ và đúng nội dung chuyển khoản chỉ với 1 lần quét.",
      simS3Title: "Đối soát 3 lớp",
      simS3Desc: "SePay Webhook (3s) + Quét Gmail ngân hàng (1p) + Nút duyệt 1 chạm Telegram.",
      simS4Title: "Tự giao & Báo doanh thu",
      simS4Desc: "Gửi link tải qua Email + Telegram cho khách và cập nhật KPI về máy bạn ngay.",
      simReady: 'Sẵn sàng: Bấm "Chạy thử luồng tự động" để xem từng bước xử lý.',
      prodBadge: "Sản phẩm số tải ngay",
      prodTitle: "Aprica Flow OS — Bộ công cụ bán hàng 0đ phí duy trì",
      prodSubtitle: "Dành cho chủ shop online, freelancer và studio nhỏ muốn ngừng trả phí phần mềm thuê bao mỗi tháng.",
      liteBadge: "Lead Magnet • Miễn phí",
      liteName: "Aprica Flow OS — Bản Lite",
      liteDesc: "Phiên bản khởi đầu gọn nhẹ để bạn trải nghiệm ngay quy trình quản lý đơn hàng và tạo VietQR tự động.",
      liteDelivery: "Tải ngay sau khi nhập email",
      liteF1: "Hướng dẫn thiết lập Google Sheets quản lý đơn & thu chi cơ bản",
      liteF2: "Công thức tự sinh ảnh mã VietQR động theo từng dòng đơn hàng",
      liteF3: "Checklist tối ưu quy trình chốt đơn 0đ phí server",
      liteF4: "Tài liệu hướng dẫn song ngữ Việt / Anh",
      liteBtn: "Nhận Bản Lite Miễn Phí",
      proBadge: "Bán chạy nhất • Tự giao 24/7",
      proName: "Aprica Flow OS — Bản Pro",
      proDesc: "Trọn bộ Google Sheets 5 tab + mã nguồn Bot Telegram chốt đơn + đối soát VietQR/Gmail 3 lớp + tự giao hàng Email.",
      proDelivery: "Tự động giao hàng 24/7 trong 3–60 giây",
      proF1: "Template Google Sheets 5 tab: Dashboard KPI, Orders (tự sinh VietQR), CRM, Cashflow, Config",
      proF2: "Bot Telegram bán hàng (CustomerBot.gs) chạy 24/7 trên Google Apps Script miễn phí",
      proF3: "Đối soát tự động 3 lớp: SePay Webhook + Gmail biến động số dư + Nút duyệt 1 chạm",
      proF4: "Vận hành bằng code thuần (0 tốn token AI) — hỗ trợ tùy chọn gắn Gemini API Free",
      proF5: "Hướng dẫn cài đặt chi tiết 5 phút (VI & EN) + quyền sử dụng trọn đời",
      proBtn: "Mua Bản Pro — Tự Giao 24/7",
      srvBadge: "Dịch vụ đóng gói trọn gói",
      srvTitle: "Cần chúng tôi dựng sẵn & chạy mượt cho bạn?",
      srvSubtitle: "Giá cố định minh bạch, không phí ẩn, bàn giao mã nguồn sạch và bảo hành kỹ thuật sau khi lên sóng.",
      srv1Tag: "Khởi động nhanh",
      srv1Name: "Starter Automation Setup",
      srv1Desc: "Cài đặt trọn gói Google Sheets CRM + Bot Telegram chốt đơn + đối soát thanh toán VietQR/Email riêng cho shop của bạn.",
      srv1Delivery: "Bàn giao trong 24 giờ",
      srv1F1: "Tùy biến 100% theo sản phẩm, giá và ngân hàng của bạn",
      srv1F2: "Cấu hình Bot Telegram + Menu tương tác + Duyệt 1 chạm",
      srv1F3: "Test thực tế đơn hàng giả lập & bàn giao tài liệu",
      srv2Tag: "Thiết kế & Code",
      srv2Name: "UI/UX Landing Page & Redesign",
      srv2Desc: "Thiết kế lại hoặc dựng mới Landing Page theo phong cách Bento / SaaS hiện đại, tối ưu mobile và tỷ lệ chuyển đổi.",
      srv2Delivery: "Bàn giao trong 24–48 giờ",
      srv2F1: "Giao diện Dark/Light sắc nét, chuẩn responsive desktop & mobile",
      srv2F2: "Tích hợp form nhận khách, SEO meta & tốc độ tải tức thì",
      srv2F3: "Deploy miễn phí lên GitHub Pages hoặc Cloudflare Pages",
      srv3Tag: "Phổ biến nhất",
      srv3Name: "Pro Launchpad (Full System)",
      srv3Desc: "Trọn bộ cỗ máy bán hàng 24/7 giống hệt trang này: Website song ngữ + Bot Telegram + VietQR tự đối soát + CRM + Auto-Email.",
      srv3Delivery: "Bàn giao hoàn chỉnh trong 48 giờ",
      srv3F1: "Website bán hàng/portfolio song ngữ VI/EN + Modal thanh toán",
      srv3F2: "Bot Telegram + Đối soát 3 lớp (SePay/Gmail/1-chạm) + Tự giao hàng",
      srv3F3: "Gmail Auto-Responder + Báo cáo KPI 21:00 mỗi ngày",
      srvBtn: "Đặt gói dịch vụ",
      srvBtnBest: "Đặt Pro Launchpad",
      arch1Title: "100% bạn sở hữu mã nguồn",
      arch1Desc: "Chạy thẳng trên Google Drive & GitHub của bạn. Không lo bị khóa tài khoản nền tảng trung gian.",
      arch2Title: "Chạy 24/7 không phụ thuộc quota AI",
      arch2Desc: "Hệ thống cốt lõi dùng code thuần ổn định tuyệt đối. Chỉ dùng AI miễn phí như tùy chọn mở rộng.",
      arch3Title: "Hỗ trợ cả VN & Quốc tế",
      arch3Desc: "Thu tiền nội địa qua VietQR/MoMo về thẳng tài khoản bạn; quốc tế qua Gumroad/Lemon Squeezy/Payoneer.",
      briefBadge: "Tư vấn & đặt lịch nhanh",
      briefTitle: "Gửi mô tả nhu cầu — nhận đề xuất & timeline trong 2 giờ",
      briefDesc: "Chỉ cần mô tả ngắn sản phẩm bạn đang bán hoặc giao diện bạn muốn làm lại. Chúng tôi sẽ gửi phương án kỹ thuật rõ ràng trước khi nhận cọc 50%.",
      fName: "Họ tên / Tên shop",
      fContact: "Email hoặc Telegram",
      fPackage: "Gói quan tâm",
      fTimeline: "Thời gian mong muốn",
      fMessage: "Mô tả ngắn yêu cầu của bạn",
      fSubmit: "Gửi yêu cầu dự án",
      faqBadge: "Câu hỏi thường gặp",
      faqTitle: "Giải đáp nhanh trước khi bắt đầu",
      q1: "Hệ thống có thật sự miễn phí 0đ/tháng vĩnh viễn không?",
      a1: "Có. Website chạy trên GitHub Pages, bộ máy xử lý chạy trên Google Apps Script và dữ liệu lưu trên Google Sheets cá nhân của bạn — tất cả đều có gói miễn phí vĩnh viễn đủ dùng cho hàng nghìn đơn hàng/tháng.",
      q2: "Tôi không biết lập trình thì có dùng được Bản Pro không?",
      a2: "Được. Bản Pro đi kèm bảng Config 1 trang và hướng dẫn từng cú click trong 5 phút (bằng tiếng Việt & tiếng Anh). Bạn chỉ cần sao chép file Sheets, dán mã vào và điền số tài khoản/Token Telegram của riêng bạn.",
      q3: "Khách quốc tế không có tài khoản ngân hàng VN thì thanh toán thế nào?",
      a3: "Chúng tôi hỗ trợ thanh toán quốc tế qua Gumroad / Lemon Squeezy (thẻ Visa/Mastercard, Apple Pay) hoặc xuất hóa đơn trực tiếp qua Payoneer / Wise / PayPal. Tiền VNĐ nội địa luôn hỗ trợ quét VietQR tự động 3 giây.",
      q4: "Nếu AI hết quota hoặc tôi tắt máy tính thì hệ thống có ngừng hoạt động không?",
      a4: "Không. Toàn bộ luồng chốt đơn, sinh VietQR, đối soát 3 lớp, lưu CRM và giao file đều chạy bằng code thuần trên server đám mây của Google & GitHub — hoạt động 24/7 kể cả khi máy bạn tắt và không tiêu tốn 1 token AI nào.",
      footerTag: "Hệ thống Tự động hóa & UI/UX 0đ phí duy trì",
      tabVn: "Việt Nam (VietQR)",
      tabIntl: "International (USD)",
      mName: "Tên của bạn",
      mEmail: "Email nhận sản phẩm / hóa đơn",
      mTelegram: "Telegram username (không bắt buộc)",
      liteUnlockBtn: "Mở khóa link tải ngay",
      liteUnlockedText: "Đã ghi nhận! Bấm nút dưới để tải gói Aprica Flow OS — Lite:",
      genQrBtn: "Tạo mã VietQR thanh toán",
      qrScanHint: "Mở app ngân hàng và quét mã VietQR dưới đây:",
      qrDemoWarn: "Chế độ xem trước: chủ studio chưa điền STK ngân hàng thật trong docs/config.js. Khi triển khai, mã QR sẽ trỏ trực tiếp về tài khoản của bạn.",
      qrBank: "Ngân hàng / STK:",
      qrAmount: "Số tiền:",
      qrMemo: "Nội dung CK:",
      qrAfterNote: "Sau khi chuyển đúng nội dung trên, hệ thống tự đối soát và gửi link tải qua Email/Telegram trong 3–60 giây (24/7 kể cả khi offline).",
      copiedToast: "Đã sao chép!",
      briefSuccessLocal: "Đã tạo bản nháp yêu cầu! Bấm gửi email nếu Web App chưa kết nối, hoặc liên hệ Telegram để xử lý ngay.",
      briefSuccessLive: "Đã gửi yêu cầu thành công! Chúng tôi đã lưu vào CRM và sẽ phản hồi trong vòng 2 giờ.",
      intlEmailLabel: "Yêu cầu hóa đơn qua Email (Payoneer / Wise / Card)",
      intlTgLabel: "Đặt hàng qua Bot Telegram",
      intlPayLabel: "Thanh toán ngay qua Gumroad / Lemon Squeezy",
      intlPaySoon: "Yêu cầu link thanh toán USD (tức thì)",
    },
    en: {
      navDemo: "Demo",
      navProducts: "Products",
      navServices: "Services",
      navContact: "Hire Us",
      navFaq: "FAQ",
      navCta: "Get Pro OS",
      heroBadge: "$0/month hosting • Runs 24/7 even while you're offline",
      heroTitleA: "Automate sales, payments & instant delivery 24/7",
      heroTitleB: "with $0 server cost.",
      heroSubtitle:
        "Turnkey Google Sheets + Telegram Bot + 3-layer payment verification and conversion-first UI/UX landing pages delivered in 24–48 hours.",
      heroCtaPrimary: "Get Free Lite Edition",
      heroCtaSecondary: "Try Live Demo",
      metric1: "Monthly server cost",
      metric2: "Auto-verify & delivery",
      metric3: "Service turnaround",
      heroVisualTag: "Live System",
      demoBadge: "Interactive Preview",
      demoTitle: "Simulate the 24/7 order-to-delivery automation flow",
      demoSubtitle:
        "This exact storefront runs permanently free on GitHub Pages + Google Apps Script — using zero AI tokens to operate.",
      simHeading: "Scenario: Customer buys Aprica Flow OS — Pro at 02:15 AM",
      simRunBtn: "Simulate Order Flow",
      simRunning: "Simulating...",
      simS1Title: "Order Created",
      simS1Desc: "Buyer picks a tier on Web or Telegram; unique code AFS-XXXXXX is logged in Sheets.",
      simS2Title: "Dynamic Payment Link / QR",
      simS2Desc: "Exact amount & order memo generated automatically (VietQR for VN / Checkout for Global).",
      simS3Title: "3-Layer Verification",
      simS3Desc: "Webhook (3s) + Gmail alert parser (1m) + 1-Tap Telegram Admin approval.",
      simS4Title: "Auto-Delivery & KPI Alert",
      simS4Desc: "Buyer receives download link via Email/Telegram; dashboard updates live.",
      simReady: 'Ready: Click "Simulate Order Flow" to watch every automated step.',
      prodBadge: "Instant Digital Products",
      prodTitle: "Aprica Flow OS — Zero-Cost Business Automation Kit",
      prodSubtitle: "Built for solo founders, online shops, and freelancers tired of paying monthly SaaS subscriptions.",
      liteBadge: "Lead Magnet • Free",
      liteName: "Aprica Flow OS — Lite Edition",
      liteDesc: "A lightweight starter kit to experience automated order tracking and dynamic QR payment links.",
      liteDelivery: "Instant download after email",
      liteF1: "Quickstart guide for Google Sheets order & cashflow tracking",
      liteF2: "Dynamic QR payment URL formula for every order row",
      liteF3: "$0 server-cost sales workflow checklist",
      liteF4: "Bilingual documentation (EN & VI)",
      liteBtn: "Get Free Lite Edition",
      proBadge: "Most Popular • 24/7 Auto-Delivery",
      proName: "Aprica Flow OS — Pro Edition",
      proDesc: "Complete 5-tab Google Sheets OS + Telegram Sales Bot source + 3-layer payment verification + automated email delivery.",
      proDelivery: "Instant 24/7 delivery after payment",
      proF1: "5-tab Google Sheets OS: KPI Dashboard, Orders, CRM, Cashflow & 1-page Config",
      proF2: "Turnkey Telegram Sales Bot (CustomerBot.gs) running free on Google Apps Script",
      proF3: "3-layer auto-verification: SePay Webhook + Gmail parser + 1-Tap Telegram approval",
      proF4: "Pure deterministic code (0 AI tokens needed) + optional free Gemini API hook",
      proF5: "Step-by-step 5-minute setup guide (EN & VI) + lifetime license",
      proBtn: "Get Pro OS — $19",
      srvBadge: "Productized Services",
      srvTitle: "Want us to build & launch it for you?",
      srvSubtitle: "Fixed transparent pricing, zero hidden fees, clean owned source code, and fast 24–48h delivery.",
      srv1Tag: "Quick Launch",
      srv1Name: "Starter Automation Setup",
      srv1Desc: "We configure your private Google Sheets CRM + Telegram Sales Bot + automated payment verification.",
      srv1Delivery: "Delivered in 24 hours",
      srv1F1: "Customized 100% for your products, pricing & payout account",
      srv1F2: "Telegram Bot menu + instant alerts + 1-tap approval",
      srv1F3: "End-to-end sandbox test + clean handoff guide",
      srv2Tag: "UI/UX Craft",
      srv2Name: "UI/UX Landing Page & Redesign",
      srv2Desc: "High-converting Bento / modern SaaS landing page design & responsive frontend build.",
      srv2Delivery: "Delivered in 24–48 hours",
      srv2F1: "Crisp dark/light visual hierarchy across desktop & mobile",
      srv2F2: "Lead intake form, SEO metadata & sub-second static speed",
      srv2F3: "Free deployment to GitHub Pages or Cloudflare Pages",
      srv3Tag: "Best Value",
      srv3Name: "Pro Launchpad (Full System)",
      srv3Desc: "Everything you see here: bilingual site + Telegram bot + auto payment verification + CRM + auto-email.",
      srv3Delivery: "Delivered complete in 48 hours",
      srv3F1: "Bilingual storefront/portfolio with smart checkout modal",
      srv3F2: "Telegram bot + 3-layer payment verification + auto-delivery",
      srv3F3: "Gmail auto-responder + daily 21:00 KPI digest",
      srvBtn: "Book this package",
      srvBtnBest: "Book Pro Launchpad",
      arch1Title: "100% you own the code",
      arch1Desc: "Runs on your own GitHub & Google Drive accounts. Zero vendor lock-in or monthly fees.",
      arch2Title: "Zero AI quota dependency",
      arch2Desc: "Core sales & delivery run on pure code 24/7. Free AI API is strictly optional.",
      arch3Title: "Vietnam & Global ready",
      arch3Desc: "Accept global payments via Gumroad / Lemon Squeezy / Payoneer / Wise, and VN via instant VietQR.",
      briefBadge: "Fast Project Intake",
      briefTitle: "Send your brief — get a clear plan & timeline in 2 hours",
      briefDesc: "Tell us what you sell, what you want to automate, or share a page you want redesigned before any 50% deposit.",
      fName: "Your Name / Brand",
      fContact: "Email or Telegram",
      fPackage: "Selected Package",
      fTimeline: "Target Timeline",
      fMessage: "Short project description",
      fSubmit: "Send Project Brief",
      faqBadge: "FAQ",
      faqTitle: "Common questions before getting started",
      q1: "Is hosting really $0/month forever?",
      a1: "Yes. GitHub Pages hosts the frontend, Google Apps Script runs the backend automation, and Google Sheets stores your CRM — all on permanent free tiers sufficient for thousands of orders/month.",
      q2: "Do I need to know how to code to use Pro OS?",
      a2: "No. Pro OS includes a 1-page Config sheet and a 5-minute click-by-click setup guide (EN & VI). Copy the Sheet, paste the script, add your own details, and launch.",
      q3: "How can international buyers pay without a Vietnamese bank?",
      a3: "International orders support Gumroad / Lemon Squeezy (Cards, Apple Pay) or direct invoice via Payoneer / Wise / PayPal. Local VN buyers use instant VietQR.",
      q4: "What happens if AI quotas run out or my laptop is offline?",
      a4: "Nothing breaks. Order intake, QR generation, 3-layer payment verification, CRM logging, and delivery run purely in the cloud on zero AI tokens.",
      footerTag: "Zero-Cost Automation & UI/UX Systems",
      tabVn: "Vietnam (VietQR)",
      tabIntl: "International (USD)",
      mName: "Your Name",
      mEmail: "Email for delivery / invoice",
      mTelegram: "Telegram username (optional)",
      liteUnlockBtn: "Unlock Download Link",
      liteUnlockedText: "You're in! Click below to download Aprica Flow OS — Lite:",
      genQrBtn: "Generate VietQR Code",
      qrScanHint: "Open any Vietnamese banking app and scan the QR code below:",
      qrDemoWarn: "Preview mode: studio bank account is not configured yet in docs/config.js. Once deployed, QR codes route directly to your account.",
      qrBank: "Bank / Account:",
      qrAmount: "Amount:",
      qrMemo: "Transfer Memo:",
      qrAfterNote: "After transferring with the exact memo above, the system verifies & delivers automatically within 3–60 seconds (24/7).",
      copiedToast: "Copied to clipboard!",
      briefSuccessLocal: "Brief drafted! Click the email link if Apps Script Web App is not connected yet, or message Telegram for instant reply.",
      briefSuccessLive: "Brief received! Saved to our CRM — we will reply within 2 hours.",
      intlEmailLabel: "Request Invoice via Email (Payoneer / Wise / Card)",
      intlTgLabel: "Order via Telegram Bot",
      intlPayLabel: "Pay Now (Gumroad / Lemon Squeezy)",
      intlPaySoon: "Request Instant USD Checkout Link",
    },
  };

  let currentLang = detectInitialLang();
  let currentProductId = "pro";
  let simTimer = null;
  let lastOrderRaw = { acc: "", amount: "" };

  function detectInitialLang() {
    try {
      const saved = localStorage.getItem("aprica_lang");
      if (saved === "vi" || saved === "en") return saved;
    } catch (_) {}
    const navLang = (navigator.language || "vi").toLowerCase();
    return navLang.startsWith("vi") ? "vi" : "en";
  }

  function getUtmParams() {
    const p = new URLSearchParams(window.location.search);
    return {
      utm_source: p.get("utm_source") || "direct",
      utm_medium: p.get("utm_medium") || "",
      utm_campaign: p.get("utm_campaign") || "",
    };
  }

  function formatVnd(n) {
    if (!n) return "0đ";
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "đ";
  }

  function generateOrderCode() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const prefix = CFG.orderPrefix || "AFS";
    let code = "";
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return `${prefix}-${code}`;
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function applyLanguage(lang) {
    currentLang = lang;
    try {
      localStorage.setItem("aprica_lang", lang);
    } catch (_) {}
    document.documentElement.lang = lang;

    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (dict[key]) node.textContent = dict[key];
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });

    updatePriceDisplays();
    updateContactLinks();
  }

  function updatePriceDisplays() {
    Object.keys(CATALOG).forEach((id) => {
      const item = CATALOG[id];
      const mainEl = document.querySelector(`[data-price="${id}-main"]`);
      const altEl = document.querySelector(`[data-price="${id}-alt"]`);
      if (mainEl) {
        mainEl.textContent = currentLang === "vi" ? formatVnd(item.vnd) : item.usd === 0 ? "Free" : `$${item.usd}`;
      }
      if (altEl) {
        altEl.textContent =
          currentLang === "vi"
            ? item.usd === 0
              ? "Free ($0)"
              : `~$${item.usd} USD`
            : item.vnd === 0
              ? "0đ VN"
              : `${formatVnd(item.vnd)} VN`;
      }
    });
  }

  function updateContactLinks() {
    const email = CFG.contactEmail || "ntu877743@gmail.com";
    const tg = (CFG.telegramBotUsername || "ApricaFlowBot").replace(/^@/, "");
    const e1 = document.getElementById("directEmailLink");
    const e2 = document.getElementById("footerEmailLink");
    const t1 = document.getElementById("directTelegramLink");
    if (e1) {
      e1.href = `mailto:${email}`;
      e1.textContent = email;
    }
    if (e2) {
      e2.href = `mailto:${email}`;
      e2.textContent = email;
    }
    if (t1) {
      t1.href = `https://t.me/${tg}`;
      t1.textContent = `@${tg}`;
    }
  }

  async function postToBackend(payload) {
    const url = (CFG.appsScriptWebAppUrl || "").trim();
    if (!url) return { ok: false, mode: "preview" };
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ ...payload, source: "web", ...getUtmParams() }),
      });
      if (!res.ok) return { ok: false, mode: "error" };
      const data = await res.json().catch(() => ({ ok: true }));
      return { ok: true, mode: "live", data };
    } catch (_) {
      return { ok: false, mode: "network_fallback" };
    }
  }

  /* Interactive Simulator */
  function setupSimulator() {
    const btn = document.getElementById("runSimBtn");
    const steps = Array.from(document.querySelectorAll("#simSteps .sim-step"));
    const log = document.getElementById("simLogText");
    const tag = document.getElementById("simStatusTag");
    const codeEl = document.getElementById("simOrderCode");
    if (!btn || !steps.length) return;

    const logs = {
      vi: [
        ["[02:15:01] Tạo đơn %CODE% (299.000đ) -> ghi vào Google Sheets Orders...", "CREATED"],
        ["[02:15:02] Sinh mã VietQR động kèm nội dung chuyển khoản %CODE%...", "WAITING_PAY"],
        ["[02:15:24] SePay Webhook xác nhận +299.000đ khớp %CODE% -> Status = PAID!", "VERIFIED"],
        ["[02:15:25] Đã gửi link tải Bản Pro qua Email & Telegram • KPI Dashboard +$12!", "DELIVERED"],
      ],
      en: [
        ["[02:15:01] Order %CODE% ($19) created -> logged to Google Sheets Orders...", "CREATED"],
        ["[02:15:02] Dynamic QR / Checkout memo %CODE% generated for buyer...", "WAITING_PAY"],
        ["[02:15:24] Payment verified automatically for %CODE% -> Status = PAID!", "VERIFIED"],
        ["[02:15:25] Pro download link sent via Email & Telegram • Dashboard updated!", "DELIVERED"],
      ],
    };

    btn.addEventListener("click", () => {
      if (simTimer) clearInterval(simTimer);
      const demoCode = generateOrderCode();
      codeEl.textContent = `ORDER: ${demoCode}`;
      steps.forEach((s) => s.classList.remove("active", "done"));
      btn.disabled = true;
      btn.textContent = I18N[currentLang].simRunning;

      let idx = 0;
      const tick = () => {
        if (idx > 0) {
          steps[idx - 1].classList.remove("active");
          steps[idx - 1].classList.add("done");
        }
        if (idx >= steps.length) {
          clearInterval(simTimer);
          simTimer = null;
          btn.disabled = false;
          btn.textContent = I18N[currentLang].simRunBtn;
          return;
        }
        steps[idx].classList.add("active");
        const entry = logs[currentLang][idx];
        log.textContent = entry[0].replaceAll("%CODE%", demoCode);
        tag.textContent = entry[1];
        idx++;
      };

      tick();
      simTimer = setInterval(tick, 1250);
    });
  }

  /* Smart Checkout Modal */
  function openCheckout(productId) {
    const item = CATALOG[productId] || CATALOG.pro;
    currentProductId = item.id;
    const modal = document.getElementById("checkoutModal");
    const title = document.getElementById("checkoutTitle");
    const priceLabel = document.getElementById("checkoutPriceLabel");
    const badge = document.getElementById("checkoutBadge");
    const tabs = document.getElementById("checkoutTabs");
    const litePanel = document.getElementById("litePanel");
    const vnPanel = document.getElementById("vnPanel");
    const intlPanel = document.getElementById("intlPanel");
    const qrResult = document.getElementById("qrResultPanel");
    const liteSuccess = document.getElementById("liteSuccess");

    title.textContent = currentLang === "vi" ? item.nameVi : item.nameEn;
    priceLabel.textContent =
      item.vnd === 0 ? "0đ / $0 USD (Free)" : `${formatVnd(item.vnd)} / $${item.usd} USD`;
    badge.textContent = item.type === "service" ? "Service Order" : item.vnd === 0 ? "Free Download" : "Instant Delivery";

    if (qrResult) qrResult.classList.add("hidden");
    if (liteSuccess) liteSuccess.classList.add("hidden");

    if (item.id === "lite") {
      tabs.classList.add("hidden");
      litePanel.classList.remove("hidden");
      vnPanel.classList.add("hidden");
      intlPanel.classList.add("hidden");
    } else {
      tabs.classList.remove("hidden");
      litePanel.classList.add("hidden");
      configureIntlPanel(item);
      switchPayTab(currentLang === "vi" ? "vn" : "intl");
    }

    modal.classList.add("open");
  }

  function closeCheckout() {
    document.getElementById("checkoutModal")?.classList.remove("open");
  }

  function switchPayTab(tab) {
    document.querySelectorAll(".tab-btn").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-paytab") === tab);
    });
    document.getElementById("vnPanel")?.classList.toggle("hidden", tab !== "vn");
    document.getElementById("intlPanel")?.classList.toggle("hidden", tab !== "intl");
  }

  function configureIntlPanel(item) {
    const links = CFG.intlLinks || {};
    const map = {
      pro: links.proUrl,
      starter: links.starterUrl,
      uiux: links.uiuxUrl,
      launchpad: links.launchpadUrl,
    };
    const directUrl = (map[item.id] || "").trim();
    const noteEl = document.getElementById("intlNoteText");
    const primaryBtn = document.getElementById("intlPrimaryBtn");
    const emailBtn = document.getElementById("intlEmailBtn");
    const tgBtn = document.getElementById("intlTelegramBtn");
    const email = CFG.contactEmail || "ntu877743@gmail.com";
    const tg = (CFG.telegramBotUsername || "ApricaFlowBot").replace(/^@/, "");
    const subject = encodeURIComponent(`[${CFG.brandName}] Order: ${item.nameEn} ($${item.usd})`);
    const body = encodeURIComponent(
      `Hi Aprica Flow Studio,\n\nI'd like to order: ${item.nameEn} ($${item.usd} USD).\nPlease send my checkout link / invoice (Gumroad, Lemon Squeezy, Payoneer, or Wise).\n\nThanks!`
    );

    if (noteEl) {
      noteEl.textContent = currentLang === "vi" ? links.directNoteVi : links.directNoteEn;
    }
    if (primaryBtn) {
      if (directUrl) {
        primaryBtn.href = directUrl;
        primaryBtn.textContent = `${I18N[currentLang].intlPayLabel} — $${item.usd}`;
      } else {
        primaryBtn.href = `mailto:${email}?subject=${subject}&body=${body}`;
        primaryBtn.textContent = `${I18N[currentLang].intlPaySoon} — $${item.usd}`;
      }
    }
    if (emailBtn) {
      emailBtn.href = `mailto:${email}?subject=${subject}&body=${body}`;
      emailBtn.textContent = I18N[currentLang].intlEmailLabel;
    }
    if (tgBtn) {
      tgBtn.href = `https://t.me/${tg}?start=${item.id}`;
      tgBtn.textContent = I18N[currentLang].intlTgLabel;
    }
  }

  function setupCheckoutEvents() {
    document.querySelectorAll("[data-open-checkout]").forEach((btn) => {
      btn.addEventListener("click", () => openCheckout(btn.getAttribute("data-open-checkout")));
    });

    document.getElementById("closeModalBtn")?.addEventListener("click", closeCheckout);
    document.getElementById("checkoutModal")?.addEventListener("click", (e) => {
      if (e.target.id === "checkoutModal") closeCheckout();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeCheckout();
    });

    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchPayTab(btn.getAttribute("data-paytab")));
    });

    // Lite free form
    document.getElementById("liteForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("liteName").value.trim();
      const email = document.getElementById("liteEmail").value.trim();
      if (!name || !email) return;

      await postToBackend({
        action: "capture_lead",
        product: "lite",
        name,
        email,
        lang: currentLang,
      });

      const dlUrl = (CFG.intlLinks?.liteUrl || CFG.liteDownloadUrl || "#").trim();
      document.getElementById("liteDownloadAnchor").href = dlUrl;
      document.getElementById("liteSuccess").classList.remove("hidden");
      showToast(currentLang === "vi" ? "Đã mở khóa bản Lite!" : "Lite Edition unlocked!");
    });

    // VN VietQR order form
    document.getElementById("vnOrderForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const item = CATALOG[currentProductId] || CATALOG.pro;
      const name = document.getElementById("vnName").value.trim();
      const email = document.getElementById("vnEmail").value.trim();
      const telegram = document.getElementById("vnTelegram").value.trim();
      if (!name || !email) return;

      const orderCode = generateOrderCode();
      const vq = CFG.vietqr || {};
      const bankId = vq.bankId || "MB";
      const isPlaceholder = !vq.accountNo || vq.accountNo === "YOUR_ACCOUNT_NO";
      const accNo = isPlaceholder ? "0000000000" : vq.accountNo;
      const accName = encodeURIComponent(isPlaceholder ? "APRICA FLOW DEMO" : vq.accountName || "");
      const template = vq.template || "compact2";
      const qrUrl = `https://img.vietqr.io/image/${encodeURIComponent(bankId)}-${encodeURIComponent(accNo)}-${encodeURIComponent(template)}.svg?amount=${item.vnd}&addInfo=${encodeURIComponent(orderCode)}&accountName=${accName}`;

      lastOrderRaw = { acc: isPlaceholder ? "DEMO-ACCOUNT" : vq.accountNo, amount: String(item.vnd) };

      await postToBackend({
        action: "create_order",
        orderCode,
        productId: item.id,
        productName: item.nameVi,
        currency: "VND",
        amount: item.vnd,
        customerName: name,
        customerEmail: email,
        customerTelegram: telegram,
        lang: currentLang,
      });

      document.getElementById("qrImage").src = qrUrl;
      document.getElementById("qrBankText").textContent = `${bankId} • ${lastOrderRaw.acc}`;
      document.getElementById("qrAmountText").textContent = formatVnd(item.vnd);
      document.getElementById("qrMemoText").textContent = orderCode;
      document.getElementById("qrDemoWarning").classList.toggle("hidden", !isPlaceholder);
      document.getElementById("qrResultPanel").classList.remove("hidden");
    });

    // Copy buttons
    document.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const target = btn.getAttribute("data-copy-target");
        let text = "";
        if (target === "qrAccRaw") text = lastOrderRaw.acc;
        else if (target === "qrAmountRaw") text = lastOrderRaw.amount;
        else text = document.getElementById(target)?.textContent?.trim() || "";
        if (!text) return;
        try {
          await navigator.clipboard.writeText(text);
          showToast(I18N[currentLang].copiedToast);
        } catch (_) {
          showToast(text);
        }
      });
    });
  }

  /* Service Brief Intake Form */
  function setupBriefForm() {
    const form = document.getElementById("briefForm");
    const result = document.getElementById("briefResult");
    if (!form) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("briefName").value.trim();
      const contact = document.getElementById("briefContact").value.trim();
      const pkg = document.getElementById("briefPackage").value;
      const timeline = document.getElementById("briefTimeline").value;
      const message = document.getElementById("briefMessage").value.trim();
      if (!name || !contact || !message) return;

      const btn = document.getElementById("briefSubmitBtn");
      btn.disabled = true;

      const res = await postToBackend({
        action: "service_request",
        name,
        contact,
        packageId: pkg,
        timeline,
        message,
        lang: currentLang,
      });

      btn.disabled = false;
      result.classList.remove("hidden");

      if (res.ok) {
        result.textContent = I18N[currentLang].briefSuccessLive;
        form.reset();
      } else {
        const subject = encodeURIComponent(`[Aprica Flow Studio] Brief: ${pkg} — ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nContact: ${contact}\nPackage: ${pkg}\nTimeline: ${timeline}\n\n${message}`);
        const mailto = `mailto:${CFG.contactEmail || "ntu877743@gmail.com"}?subject=${subject}&body=${body}`;
        result.innerHTML = "";
        const span = document.createElement("span");
        span.textContent = I18N[currentLang].briefSuccessLocal + " ";
        const link = document.createElement("a");
        link.href = mailto;
        link.style.textDecoration = "underline";
        link.style.fontWeight = "700";
        link.textContent = "Email ->";
        result.appendChild(span);
        result.appendChild(link);
      }
    });
  }

  /* Init */
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang")));
  });

  applyLanguage(currentLang);
  setupSimulator();
  setupCheckoutEvents();
  setupBriefForm();
})();
