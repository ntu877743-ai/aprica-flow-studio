/**
 * Aprica Flow Studio — 24/7 Zero-Cost Automation Engine (Google Apps Script)
 * --------------------------------------------------------------------------
 * Runs 100% free on Google servers even when your laptop is offline.
 * Consumes ZERO AI tokens for core order intake, QR, verification & delivery!
 *
 * Setup (5 minutes):
 * 1. Open Master CRM Google Sheet -> Extensions -> Apps Script.
 * 2. Paste this entire file into Code.gs and save.
 * 3. Project Settings -> Script Properties -> Add your keys:
 *      SPREADSHEET_ID         (ID from the Google Sheet URL)
 *      TELEGRAM_BOT_TOKEN     (from @BotFather)
 *      TELEGRAM_ADMIN_CHAT_ID (your personal numeric Telegram chat ID)
 *      VIETQR_BANK_ID         (e.g. MB, VCB, TCB, ACB, TPB)
 *      VIETQR_ACCOUNT_NO      (your VN bank account number)
 *      VIETQR_ACCOUNT_NAME    (UPPERCASE NO ACCENTS)
 *      LITE_DOWNLOAD_URL      (link to Aprica-Flow-OS-Lite.zip)
 *      PRO_DOWNLOAD_URL       (private Drive / release link to Aprica-Flow-OS-Pro.zip)
 *      STOREFRONT_URL         (https://ntu877743-ai.github.io/aprica-flow-studio/)
 *      INTL_PRO_URL           (optional Gumroad / Lemon Squeezy link)
 *      SEPAY_API_KEY          (optional API key set in SePay Webhook header)
 *      GEMINI_API_KEY         (optional free key from aistudio.google.com)
 * 4. Deploy -> New deployment -> Web app -> Execute as: Me -> Access: Anyone.
 * 5. Save the /exec URL into Script Properties as WEB_APP_URL (and into docs/config.js).
 * 6. Run setupStudioAutomation() and registerTelegramWebhook() once.
 */

const AFS_PREFIX = "AFS";
const GOAL_USD = 300;
const USD_VND_RATE = 25000;

const AFS_PRODUCTS = {
  lite: { nameVi: "Aprica Flow OS — Bản Lite", nameEn: "Aprica Flow OS — Lite", vnd: 0, usd: 0 },
  pro: { nameVi: "Aprica Flow OS — Bản Pro", nameEn: "Aprica Flow OS — Pro", vnd: 299000, usd: 19 },
  starter: { nameVi: "Starter Automation Setup", nameEn: "Starter Automation Setup", vnd: 1490000, usd: 69 },
  uiux: { nameVi: "UI/UX Landing Page & Redesign", nameEn: "UI/UX Landing Page & Redesign", vnd: 1990000, usd: 89 },
  launchpad: { nameVi: "Pro Launchpad (Full System)", nameEn: "Pro Launchpad (Full System)", vnd: 2990000, usd: 129 },
};

function getConfig_() {
  const props = PropertiesService.getScriptProperties();
  return {
    spreadsheetId: props.getProperty("SPREADSHEET_ID") || "",
    botToken: props.getProperty("TELEGRAM_BOT_TOKEN") || "",
    adminChatId: props.getProperty("TELEGRAM_ADMIN_CHAT_ID") || "",
    sepayApiKey: props.getProperty("SEPAY_API_KEY") || "",
    bankId: props.getProperty("VIETQR_BANK_ID") || "MB",
    accountNo: props.getProperty("VIETQR_ACCOUNT_NO") || "",
    accountName: props.getProperty("VIETQR_ACCOUNT_NAME") || "",
    liteUrl: props.getProperty("LITE_DOWNLOAD_URL") || "https://github.com/ntu877743-ai/aprica-flow-studio/raw/main/dist/Aprica-Flow-OS-Lite.zip",
    proUrl: props.getProperty("PRO_DOWNLOAD_URL") || "",
    intlProUrl: props.getProperty("INTL_PRO_URL") || "",
    storefrontUrl: props.getProperty("STOREFRONT_URL") || "https://ntu877743-ai.github.io/aprica-flow-studio/",
    webAppUrl: props.getProperty("WEB_APP_URL") || "",
    geminiApiKey: props.getProperty("GEMINI_API_KEY") || "",
  };
}

function getSpreadsheet_() {
  const cfg = getConfig_();
  return cfg.spreadsheetId ? SpreadsheetApp.openById(cfg.spreadsheetId) : SpreadsheetApp.getActiveSpreadsheet();
}

function getSheet_(name) {
  const ss = getSpreadsheet_();
  let sh = ss.getSheetByName(name);
  if (!sh) sh = ss.insertSheet(name);
  return sh;
}

/* =========================== HTTP ENTRYPOINTS =========================== */

function doGet() {
  return jsonResponse_({
    ok: true,
    service: "Aprica Flow Studio Engine",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
}

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    const data = JSON.parse(raw);

    // Route 1: SePay Free Webhook (Layer 1 — instant 3s auto-verify)
    if (data && data.transferType) {
      return handleSePayWebhook_(data, e);
    }

    // Route 2: Telegram Bot Webhook
    if (data && (data.message || data.callback_query)) {
      handleTelegramUpdate_(data);
      return jsonResponse_({ ok: true, route: "telegram" });
    }

    // Route 3: Web Storefront POST
    if (data && data.source === "web") {
      return handleWebPost_(data);
    }

    return jsonResponse_({ ok: true, route: "ignored" });
  } catch (err) {
    console.error("doPost error:", err);
    return jsonResponse_({ ok: false, error: String(err) });
  }
}

function jsonResponse_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/* =========================== WEB STOREFRONT =========================== */

function handleWebPost_(data) {
  const action = data.action || "";
  const now = new Date().toISOString();

  if (action === "capture_lead") {
    getSheet_("Leads").appendRow([
      now,
      data.name || "",
      data.email || "",
      data.telegram || "",
      data.product || "lite",
      data.lang || "vi",
      data.utm_source || "direct",
      "NEW",
    ]);
    notifyAdmin_(`🎯 <b>Lead mới (Tải Lite)</b>\nTên: ${escapeHtml_(data.name)}\nEmail: ${escapeHtml_(data.email)}\nNguồn: ${escapeHtml_(data.utm_source || "direct")}`);
    return jsonResponse_({ ok: true, action: "lead_saved" });
  }

  if (action === "service_request") {
    getSheet_("Service_Requests").appendRow([
      now,
      data.name || "",
      data.contact || "",
      data.packageId || "",
      data.timeline || "",
      data.message || "",
      data.utm_source || "direct",
      "NEW",
    ]);
    notifyAdmin_(
      `🛠 <b>Yêu cầu Dịch vụ mới!</b>\nKhách: ${escapeHtml_(data.name)}\nLiên hệ: ${escapeHtml_(data.contact)}\nGói: <b>${escapeHtml_(data.packageId)}</b> (${escapeHtml_(data.timeline)})\nMô tả: ${escapeHtml_(data.message)}`
    );
    return jsonResponse_({ ok: true, action: "service_saved" });
  }

  if (action === "create_order") {
    const orderCode = String(data.orderCode || generateOrderCode_()).toUpperCase();
    const productId = data.productId || "pro";
    const prod = AFS_PRODUCTS[productId] || AFS_PRODUCTS.pro;
    const currency = data.currency || "VND";
    const amount = Number(data.amount || (currency === "USD" ? prod.usd : prod.vnd));

    appendOrderRow_({
      createdAt: now,
      orderCode,
      productId,
      productName: data.productName || prod.nameVi,
      customerName: data.customerName || "",
      customerEmail: data.customerEmail || "",
      customerTelegram: data.customerTelegram || "",
      currency,
      amount,
      status: "PENDING",
      source: `web:${data.utm_source || "direct"}`,
      telegramChatId: "",
    });

    notifyAdminOrder_(orderCode, prod.nameVi, amount, currency, data.customerName, data.customerEmail, "Web");
    return jsonResponse_({ ok: true, orderCode });
  }

  return jsonResponse_({ ok: false, error: "UNKNOWN_ACTION" });
}

/* =========================== SEPAY LAYER 1 =========================== */

function handleSePayWebhook_(payload, e) {
  const cfg = getConfig_();
  if (cfg.sepayApiKey) {
    const authParam = (e && e.parameter && e.parameter.key) || "";
    if (authParam && authParam !== cfg.sepayApiKey) {
      return jsonResponse_({ ok: false, error: "UNAUTHORIZED" });
    }
  }

  if (String(payload.transferType || "").toLowerCase() !== "in") {
    return jsonResponse_({ ok: true, ignored: "outgoing" });
  }

  const text = [payload.content, payload.description, payload.code].filter(Boolean).join(" ");
  const orderCode = extractOrderCode_(text);
  const amount = Number(payload.transferAmount || 0);
  if (!orderCode || amount <= 0) {
    return jsonResponse_({ ok: true, ignored: "no_order_code" });
  }

  const result = verifyAndDeliverByCode_(orderCode, "VND", amount, `sepay:${payload.referenceCode || payload.id || ""}`);
  return jsonResponse_(result);
}

/* =========================== GMAIL LAYER 2 =========================== */

function checkBankAndPaypalEmails() {
  const label = getOrCreateLabel_("AFS/Verified");
  const query =
    'in:inbox newer_than:3d -label:AFS/Verified ("AFS-" OR "biến động số dư" OR "Vietcombank" OR "MB Bank" OR "Techcombank" OR "ACB" OR "TPBank" OR "Gumroad" OR "Lemon Squeezy" OR "Payhip" OR "PayPal" OR "Payoneer")';
  const threads = GmailApp.search(query, 0, 25);

  threads.forEach((thread) => {
    const msgs = thread.getMessages();
    const last = msgs[msgs.length - 1];
    const subject = last.getSubject() || "";
    const body = last.getPlainBody() || "";
    const from = last.getFrom() || "";

    const parsed = parseTransactionEmail_(subject, body, from);
    if (!parsed) return;

    if (parsed.orderCode) {
      const res = verifyAndDeliverByCode_(parsed.orderCode, parsed.currency, parsed.amount, `${parsed.provider}:${parsed.reference}`);
      if (res.ok) {
        thread.addLabel(label);
      } else if (res.reason === "UNDERPAID") {
        notifyAdmin_(`⚠️ <b>Chuyển thiếu tiền</b> cho đơn <code>${parsed.orderCode}</code>: nhận ${parsed.amount} ${parsed.currency}.`);
        thread.addLabel(label);
      }
    } else if (parsed.provider === "intl_email" && parsed.amount > 0) {
      notifyAdmin_(`💵 <b>Thanh toán Quốc tế mới</b>: $${parsed.amount} USD\nTừ: ${escapeHtml_(parsed.buyerEmail || from)}\nTiêu đề: ${escapeHtml_(subject)}`);
      thread.addLabel(label);
    }
  });
}

/* =========================== TELEGRAM BOT =========================== */

function handleTelegramUpdate_(update) {
  const cfg = getConfig_();
  if (!cfg.botToken) return;

  if (update.callback_query) {
    handleTelegramCallback_(update.callback_query);
    return;
  }

  const msg = update.message;
  if (!msg || !msg.chat) return;
  const chatId = String(msg.chat.id);
  const text = String(msg.text || "").trim();
  const userName = [msg.from && msg.from.first_name, msg.from && msg.from.last_name].filter(Boolean).join(" ") || "Khách";

  if (text.startsWith("/start")) {
    sendTelegramMenu_(chatId, userName);
    return;
  }

  // Capture email if user is in Lite flow
  if (/^[\w.+-]+@[\w-]+\.[\w.-]+$/.test(text)) {
    getSheet_("Leads").appendRow([
      new Date().toISOString(),
      userName,
      text,
      msg.from && msg.from.username ? `@${msg.from.username}` : "",
      "lite_tg",
      "vi",
      "telegram",
      "DELIVERED",
    ]);
    sendTelegram_(
      chatId,
      `✅ Cảm ơn ${escapeHtml_(userName)}!\n\nĐây là link tải <b>Aprica Flow OS — Bản Lite (Miễn phí)</b>:\n${cfg.liteUrl}\n\nMuốn nâng cấp <b>Bản Pro (299.000đ / $19)</b> tự chốt đơn 24/7? Bấm nút bên dưới bất cứ lúc nào!`
    );
    notifyAdmin_(`🎯 <b>Lead mới từ Telegram</b>\nTên: ${escapeHtml_(userName)}\nEmail: ${escapeHtml_(text)}`);
    return;
  }

  // Optional Free Gemini API Q&A (falls back to 0-token deterministic menu)
  if (cfg.geminiApiKey && text.length > 5) {
    const aiReply = callGeminiFreeApi_(
      "Bạn là trợ lý bán hàng ngắn gọn, lịch sự của Aprica Flow Studio. Sản phẩm: Bản Lite (Free), Bản Pro (299.000đ / $19 - Google Sheets 5 tab + Telegram Bot + VietQR 3 lớp), Dịch vụ Starter Setup (1.490k / $69 - 24h), UI/UX Landing Page (1.990k / $89), Pro Launchpad (2.990k / $129 - 48h). Website: " + cfg.storefrontUrl + ". Trả lời tối đa 4 câu.",
      text
    );
    if (aiReply) {
      sendTelegram_(chatId, escapeHtml_(aiReply));
      return;
    }
  }

  sendTelegramMenu_(chatId, userName);
}

function handleTelegramCallback_(cb) {
  const cfg = getConfig_();
  const chatId = String(cb.message && cb.message.chat && cb.message.chat.id);
  const data = String(cb.data || "");
  const name = [cb.from && cb.from.first_name, cb.from && cb.from.last_name].filter(Boolean).join(" ") || "Khách";
  answerCallback_(cb.id);

  // Admin 1-Tap Approve (Layer 3)
  if (data.startsWith("approve:")) {
    if (chatId !== String(cfg.adminChatId)) {
      sendTelegram_(chatId, "⛔ Chỉ Admin mới có quyền duyệt đơn.");
      return;
    }
    const orderCode = data.replace("approve:", "").trim();
    const res = verifyAndDeliverByCode_(orderCode, null, null, "telegram_admin_1tap", true);
    sendTelegram_(chatId, res.ok ? `✅ Đã duyệt & giao hàng tự động cho đơn <code>${orderCode}</code>!` : `ℹ️ Không thể duyệt <code>${orderCode}</code>: ${res.reason}`);
    return;
  }

  if (data === "get_lite") {
    sendTelegram_(chatId, "🎁 Vui lòng gửi <b>địa chỉ Email</b> của bạn ngay tại đây để bot gửi link tải <b>Aprica Flow OS — Bản Lite</b> miễn phí!");
    return;
  }

  if (data === "buy_pro_vn" || data === "buy_starter_vn" || data === "buy_uiux_vn" || data === "buy_launchpad_vn") {
    const productId = data.replace("buy_", "").replace("_vn", "");
    const prod = AFS_PRODUCTS[productId] || AFS_PRODUCTS.pro;
    const orderCode = generateOrderCode_();

    appendOrderRow_({
      createdAt: new Date().toISOString(),
      orderCode,
      productId,
      productName: prod.nameVi,
      customerName: name,
      customerEmail: "",
      customerTelegram: cb.from && cb.from.username ? `@${cb.from.username}` : "",
      currency: "VND",
      amount: prod.vnd,
      status: "PENDING",
      source: "telegram",
      telegramChatId: chatId,
    });

    const accNo = cfg.accountNo || "0000000000";
    const accName = encodeURIComponent(cfg.accountName || "APRICA FLOW STUDIO");
    const qrUrl = `https://img.vietqr.io/image/${encodeURIComponent(cfg.bankId)}-${encodeURIComponent(accNo)}-compact2.png?amount=${prod.vnd}&addInfo=${encodeURIComponent(orderCode)}&accountName=${accName}`;
    const caption = `🧾 <b>Đơn hàng: ${prod.nameVi}</b>\nMã đơn: <code>${orderCode}</code>\nSố tiền: <b>${prod.vnd.toLocaleString("vi-VN")}đ</b>\nNội dung CK: <code>${orderCode}</code>\n\n⚡ Sau khi chuyển khoản đúng nội dung, bot tự đối soát & giao hàng trong 3–60 giây!`;

    sendTelegramPhoto_(chatId, qrUrl, caption);
    notifyAdminOrder_(orderCode, prod.nameVi, prod.vnd, "VND", name, chatId, "Telegram");
    return;
  }

  if (data === "buy_intl") {
    const linkLine = cfg.intlProUrl ? `\nLink thanh toán USD: ${cfg.intlProUrl}` : `\nGửi email yêu cầu hóa đơn USD về: ${Session.getActiveUser().getEmail()}`;
    sendTelegram_(chatId, `🌍 <b>International Checkout (USD)</b>\n• Pro OS: $19\n• Starter Setup: $69\n• UI/UX Landing Page: $89\n• Pro Launchpad: $129${linkLine}`);
    return;
  }
}

function sendTelegramMenu_(chatId, name) {
  const cfg = getConfig_();
  const payload = {
    chat_id: chatId,
    text: `Xin chào <b>${escapeHtml_(name)}</b>! 👋\nChào mừng đến với <b>Aprica Flow Studio</b> — hệ thống tự động hóa bán hàng & UI/UX <b>0đ phí duy trì/tháng</b>.\n\nChọn mục bạn quan tâm bên dưới:`,
    parse_mode: "HTML",
    reply_markup: {
      inline_keyboard: [
        [{ text: "🎁 Nhận Bản Lite (Miễn phí)", callback_data: "get_lite" }],
        [{ text: "🚀 Mua Bản Pro (299.000đ • Tự giao)", callback_data: "buy_pro_vn" }],
        [{ text: "🛠 Starter Setup (1.490k / 24h)", callback_data: "buy_starter_vn" }],
        [{ text: "🎨 UI/UX Landing Page (1.990k)", callback_data: "buy_uiux_vn" }],
        [{ text: "💎 Pro Launchpad Full (2.990k)", callback_data: "buy_launchpad_vn" }],
        [{ text: "🌍 International (USD)", callback_data: "buy_intl" }],
        [{ text: "🌐 Xem Website & Demo Sống", url: cfg.storefrontUrl }],
      ],
    },
  };
  telegramApi_("sendMessage", payload);
}

/* =========================== ORDER & DELIVERY =========================== */

function appendOrderRow_(o) {
  getSheet_("Orders").appendRow([
    o.createdAt,
    o.orderCode,
    o.productId,
    o.productName,
    o.customerName,
    o.customerEmail,
    o.customerTelegram,
    o.currency,
    o.amount,
    o.status,
    o.source,
    o.telegramChatId,
    "", // PaidAt
    "", // DeliveredAt
    "", // PaymentRef
  ]);
}

function verifyAndDeliverByCode_(orderCode, currency, amount, ref, skipAmountCheck) {
  const sh = getSheet_("Orders");
  const values = sh.getDataRange().getValues();
  const target = String(orderCode || "").toUpperCase();

  for (let i = 1; i < values.length; i++) {
    const row = values[i];
    const rowCode = String(row[1] || "").toUpperCase();
    if (rowCode !== target) continue;

    const status = String(row[9] || "").toUpperCase();
    if (status === "PAID" || status === "DELIVERED") {
      return { ok: false, reason: "ALREADY_PROCESSED" };
    }

    const expectedCurrency = String(row[7] || "VND").toUpperCase();
    const expectedAmount = Number(row[8] || 0);
    if (!skipAmountCheck) {
      if (currency && expectedCurrency !== currency) return { ok: false, reason: "CURRENCY_MISMATCH" };
      if (amount !== null && Number(amount) < expectedAmount) return { ok: false, reason: "UNDERPAID" };
    }

    const rowIdx = i + 1;
    const now = new Date().toISOString();
    sh.getRange(rowIdx, 10).setValue("PAID");
    sh.getRange(rowIdx, 13).setValue(now);
    sh.getRange(rowIdx, 15).setValue(ref || "");

    deliverOrder_(rowIdx, {
      orderCode: rowCode,
      productId: row[2],
      productName: row[3],
      customerName: row[4],
      customerEmail: row[5],
      currency: expectedCurrency,
      amount: expectedAmount,
      telegramChatId: row[11],
      paymentRef: ref || "",
    });

    return { ok: true, orderCode: rowCode };
  }

  return { ok: false, reason: "ORDER_NOT_FOUND" };
}

function deliverOrder_(rowIdx, o) {
  const cfg = getConfig_();
  const sh = getSheet_("Orders");
  const isPro = String(o.productId) === "pro";
  const downloadLine = isPro && cfg.proUrl
    ? `<p><strong>Link tải Aprica Flow OS — Pro:</strong><br><a href="${cfg.proUrl}">${cfg.proUrl}</a></p>`
    : `<p>Đội ngũ Aprica Flow Studio đã xác nhận thanh toán và sẽ liên hệ bàn giao chi tiết trong 24–48 giờ.</p>`;

  if (o.customerEmail) {
    GmailApp.sendEmail(
      o.customerEmail,
      `[Aprica Flow Studio] Xác nhận thanh toán đơn ${o.orderCode}`,
      `Cảm ơn bạn đã đặt ${o.productName} (${o.orderCode}). Link: ${cfg.proUrl || cfg.storefrontUrl}`,
      {
        htmlBody: `
          <div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;padding:24px;border:1px solid #e5e7eb;border-radius:12px;">
            <h2 style="margin:0 0 8px;color:#111827;">Cảm ơn ${escapeHtml_(o.customerName || "bạn")}! 🎉</h2>
            <p style="color:#4b5563;">Thanh toán cho đơn <strong>${o.orderCode}</strong> (${escapeHtml_(o.productName)} — <strong>${o.amount} ${o.currency}</strong>) đã được xác nhận tự động.</p>
            ${downloadLine}
            <hr style="border:none;border-top:1px solid #e5e7eb;margin:20px 0;">
            <p style="font-size:13px;color:#6b7280;">Cần chúng tôi cài đặt hộ 100% trong 24h? Xem gói Starter Setup ($69 / 1.490k) tại <a href="${cfg.storefrontUrl}">${cfg.storefrontUrl}</a></p>
          </div>
        `,
      }
    );
  }

  if (o.telegramChatId) {
    const msg = isPro && cfg.proUrl
      ? `🎉 <b>Thanh toán thành công đơn ${o.orderCode}!</b>\n\nLink tải <b>${escapeHtml_(o.productName)}</b>:\n${cfg.proUrl}\n\nCần hỗ trợ cài đặt? Nhắn trực tiếp tại đây nhé!`
      : `🎉 <b>Thanh toán thành công đơn ${o.orderCode}!</b>\nAprica Flow Studio đã xác nhận và bắt đầu triển khai gói <b>${escapeHtml_(o.productName)}</b> cho bạn!`;
    sendTelegram_(String(o.telegramChatId), msg);
  }

  sh.getRange(rowIdx, 10).setValue("DELIVERED");
  sh.getRange(rowIdx, 14).setValue(new Date().toISOString());

  const totalUsd = computeTotalUsdRevenue_();
  const pct = Math.min(100, Math.round((totalUsd / GOAL_USD) * 100));
  notifyAdmin_(
    `💰 <b>TIỀN VỀ +${o.amount} ${o.currency}!</b>\nĐơn: <code>${o.orderCode}</code> (${escapeHtml_(o.productName)})\nRef: ${escapeHtml_(o.paymentRef)}\n\n📈 Tiến độ mục tiêu $${GOAL_USD}: <b>$${totalUsd.toFixed(2)} (${pct}%)</b>`
  );
}

/* =========================== AUTO-RESPONDER & SUMMARY =========================== */

function autoReplyInquiries() {
  const cfg = getConfig_();
  const label = getOrCreateLabel_("AFS/AutoReplied");
  const query = "in:inbox is:unread -from:noreply -from:no-reply -label:AFS/AutoReplied newer_than:2d";
  const threads = GmailApp.search(query, 0, 10);
  const intentRegex = /báo giá|mua|đặt hàng|dịch vụ|landing page|telegram bot|automation|ui\/ux|quote|price|pricing|hire|template/i;

  threads.forEach((thread) => {
    const msgs = thread.getMessages();
    const last = msgs[msgs.length - 1];
    const text = `${last.getSubject()} ${last.getPlainBody()}`;
    if (!intentRegex.test(text)) return;

    const isVi = /[ăâđêôơưàáạảãèéẹẻẽìíịỉĩòóọỏõùúụủũỳýỵỷỹ]/i.test(text);
    const fallbackReply = isVi
      ? `Chào bạn,\n\nCảm ơn bạn đã liên hệ Aprica Flow Studio! Bạn có thể xem demo trực tiếp và bảng giá đầy đủ tại:\n${cfg.storefrontUrl}\n\n- Aprica Flow OS Bản Pro: 299.000đ (tự giao 24/7)\n- Starter Automation Setup: 1.490.000đ (giao 24h)\n- UI/UX Landing Page & Redesign: 1.990.000đ (giao 24–48h)\n- Pro Launchpad (Full Web + Bot + VietQR + CRM): 2.990.000đ (giao 48h)\n\nBạn có thể trả lời email này kèm mô tả ngắn nhu cầu để nhận phương án triển khai ngay nhé!\n\nTrân trọng,\nAprica Flow Studio`
      : `Hi there,\n\nThanks for reaching out to Aprica Flow Studio! You can preview our live automation demo and pricing here:\n${cfg.storefrontUrl}\n\n- Aprica Flow OS Pro: $19 (instant delivery)\n- Starter Automation Setup: $69 (24h delivery)\n- UI/UX Landing Page & Redesign: $89 (24–48h delivery)\n- Pro Launchpad (Full System): $129 (48h delivery)\n\nReply with your short project brief and we will send back a clear plan & timeline.\n\nBest,\nAprica Flow Studio`;

    const aiReply = cfg.geminiApiKey
      ? callGeminiFreeApi_("Write a concise, friendly reply from Aprica Flow Studio answering this inquiry and linking to " + cfg.storefrontUrl, text.slice(0, 1200))
      : null;

    last.reply(aiReply || fallbackReply);
    thread.addLabel(label);
    notifyAdmin_(`📩 <b>Auto-Reply Email đã gửi</b>\nTừ: ${escapeHtml_(last.getFrom())}\nTiêu đề: ${escapeHtml_(last.getSubject())}`);
  });
}

function sendDailySummary() {
  const totalUsd = computeTotalUsdRevenue_();
  const pct = Math.min(100, Math.round((totalUsd / GOAL_USD) * 100));
  const leadsCount = Math.max(0, getSheet_("Leads").getLastRow() - 1);
  const srvCount = Math.max(0, getSheet_("Service_Requests").getLastRow() - 1);
  const ordersCount = Math.max(0, getSheet_("Orders").getLastRow() - 1);

  notifyAdmin_(
    `📊 <b>Báo cáo Aprica Flow Studio (21:00)</b>\n• Tổng doanh thu quy đổi: <b>$${totalUsd.toFixed(2)} / $${GOAL_USD} (${pct}%)</b>\n• Tổng đơn hàng: ${ordersCount}\n• Tổng Leads Lite: ${leadsCount}\n• Yêu cầu dịch vụ: ${srvCount}`
  );
}

/* =========================== SETUP HELPERS =========================== */

function setupStudioAutomation() {
  const existing = ScriptApp.getProjectTriggers();
  existing.forEach((t) => ScriptApp.deleteTrigger(t));

  ScriptApp.newTrigger("checkBankAndPaypalEmails").timeBased().everyMinutes(1).create();
  ScriptApp.newTrigger("autoReplyInquiries").timeBased().everyMinutes(5).create();
  ScriptApp.newTrigger("sendDailySummary").timeBased().atHour(21).everyDays(1).inTimezone("Asia/Ho_Chi_Minh").create();
  console.log("✅ Triggers installed: Gmail parser (1m), Auto-responder (5m), Daily summary (21:00 VN).");
}

function registerTelegramWebhook() {
  const cfg = getConfig_();
  if (!cfg.botToken || !cfg.webAppUrl) {
    throw new Error("Missing TELEGRAM_BOT_TOKEN or WEB_APP_URL in Script Properties.");
  }
  const url = `https://api.telegram.org/bot${cfg.botToken}/setWebhook?url=${encodeURIComponent(cfg.webAppUrl)}`;
  const res = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
  console.log("Telegram setWebhook response:", res.getContentText());
}

/* =========================== UTILITIES =========================== */

function computeTotalUsdRevenue_() {
  const values = getSheet_("Orders").getDataRange().getValues();
  let vnd = 0;
  let usd = 0;
  for (let i = 1; i < values.length; i++) {
    const status = String(values[i][9] || "").toUpperCase();
    if (status !== "PAID" && status !== "DELIVERED") continue;
    const cur = String(values[i][7] || "VND").toUpperCase();
    const amt = Number(values[i][8] || 0);
    if (cur === "USD") usd += amt;
    else vnd += amt;
  }
  return usd + vnd / USD_VND_RATE;
}

function extractOrderCode_(text) {
  if (!text) return null;
  const re = new RegExp(`\\b(${AFS_PREFIX}[\\s_-]?[A-Z0-9]{6})\\b`, "i");
  const m = String(text).match(re);
  if (!m) return null;
  const raw = m[1].toUpperCase().replace(/[\s_]+/g, "-");
  return raw.includes("-") ? raw : `${raw.slice(0, AFS_PREFIX.length)}-${raw.slice(AFS_PREFIX.length)}`;
}

function parseTransactionEmail_(subject, body, sender) {
  const full = `${subject}\n${body}`;
  const lowerFrom = String(sender || "").toLowerCase();
  const orderCode = extractOrderCode_(full);

  if (/(?:biến động|giao dịch)\s*[:\-]?\s*-\s*[\d.,]+/i.test(full) && !/\+\s*[\d.,]+/.test(full)) {
    return null;
  }

  const isIntl =
    /gumroad|lemonsqueezy|payhip|paypal|payoneer/.test(lowerFrom) ||
    /new sale|you made a sale|payment received|you got paid/i.test(full);

  if (isIntl) {
    const m = full.match(/\$\s*([\d,]+(?:\.\d{1,2})?)/) || full.match(/([\d,]+(?:\.\d{1,2})?)\s*USD\b/i);
    if (!m) return null;
    const emailMatch = full.match(/[\w.+-]+@[\w-]+\.[\w.-]+/);
    return {
      provider: "intl_email",
      orderCode,
      currency: "USD",
      amount: parseFloat(m[1].replace(/,/g, "")),
      buyerEmail: emailMatch ? emailMatch[0] : "",
      reference: subject.slice(0, 80),
    };
  }

  const vndMatch =
    full.match(/\+\s*([\d.,]{4,})\s*(?:VND|VNĐ|đ|d)(?![a-zA-Z0-9])/i) ||
    full.match(/(?:số tiền|so tien|amount|nhận được|nhan duoc|cộng)[:\s+]*([\d.,]{4,})/i);
  if (!orderCode || !vndMatch) return null;
  const vnd = parseInt(vndMatch[1].replace(/[.,]/g, ""), 10);
  if (isNaN(vnd) || vnd < 1000) return null;

  return { provider: "vn_bank_email", orderCode, currency: "VND", amount: vnd, reference: subject.slice(0, 80) };
}

function generateOrderCode_() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) code += chars.charAt(Math.floor(Math.random() * chars.length));
  return `${AFS_PREFIX}-${code}`;
}

function getOrCreateLabel_(name) {
  return GmailApp.getUserLabelByName(name) || GmailApp.createLabel(name);
}

function notifyAdmin_(htmlText) {
  const cfg = getConfig_();
  if (!cfg.botToken || !cfg.adminChatId) return;
  sendTelegram_(cfg.adminChatId, htmlText);
}

function notifyAdminOrder_(orderCode, productName, amount, currency, name, contact, channel) {
  const cfg = getConfig_();
  if (!cfg.botToken || !cfg.adminChatId) return;
  telegramApi_("sendMessage", {
    chat_id: cfg.adminChatId,
    text: `🛍 <b>Đơn hàng mới (${channel})</b>\nMã: <code>${orderCode}</code>\nGói: ${escapeHtml_(productName)}\nTiền: <b>${amount} ${currency}</b>\nKhách: ${escapeHtml_(name)} (${escapeHtml_(contact)})`,
    parse_mode: "HTML",
    reply_markup: {
      inline_keyboard: [[{ text: "✅ Duyệt & Giao Hàng (1-Chạm)", callback_data: `approve:${orderCode}` }]],
    },
  });
}

function sendTelegram_(chatId, htmlText) {
  telegramApi_("sendMessage", { chat_id: chatId, text: htmlText, parse_mode: "HTML" });
}

function sendTelegramPhoto_(chatId, photoUrl, caption) {
  telegramApi_("sendPhoto", { chat_id: chatId, photo: photoUrl, caption, parse_mode: "HTML" });
}

function answerCallback_(callbackQueryId) {
  telegramApi_("answerCallbackQuery", { callback_query_id: callbackQueryId });
}

function telegramApi_(method, payload) {
  const cfg = getConfig_();
  if (!cfg.botToken) return null;
  try {
    return UrlFetchApp.fetch(`https://api.telegram.org/bot${cfg.botToken}/${method}`, {
      method: "post",
      contentType: "application/json",
      payload: JSON.stringify(payload),
      muteHttpExceptions: true,
    });
  } catch (err) {
    console.error("Telegram API error:", err);
    return null;
  }
}

function callGeminiFreeApi_(systemPrompt, userText) {
  const cfg = getConfig_();
  if (!cfg.geminiApiKey) return null;
  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(cfg.geminiApiKey)}`;
    const res = UrlFetchApp.fetch(url, {
      method: "post",
      contentType: "application/json",
      payload: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: `${systemPrompt}\n\nKhách hỏi: ${userText}` }] }],
      }),
      muteHttpExceptions: true,
    });
    if (res.getResponseCode() !== 200) return null;
    const json = JSON.parse(res.getContentText());
    return json.candidates?.[0]?.content?.parts?.[0]?.text || null;
  } catch (_) {
    return null;
  }
}

function escapeHtml_(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
