/**
 * Aprica Flow OS — Pro Edition: Turnkey Customer Telegram Bot & Auto-QR Engine
 * ---------------------------------------------------------------------------
 * Designed for non-coders: reads ALL settings directly from your "Config" sheet tab.
 *
 * 5-Minute Setup:
 * 1. Open your copy of "Aprica Flow OS — Pro Template".
 * 2. Fill out the "Config" tab (Bank ID, Account No, Account Name, Telegram Token, Download Link).
 * 3. Extensions -> Apps Script -> Paste this code into Code.gs -> Save.
 * 4. Deploy -> New deployment -> Web app -> Execute as: Me -> Who has access: Anyone.
 * 5. Run registerWebhook() once from the Apps Script toolbar.
 */

function readConfig_() {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Config");
  const rows = sh.getRange("A2:B15").getValues();
  const map = {};
  rows.forEach((r) => {
    if (r[0]) map[String(r[0]).trim()] = String(r[1] || "").trim();
  });
  return map;
}

function doGet() {
  return ContentService.createTextOutput(JSON.stringify({ ok: true, app: "Aprica Flow OS Pro" })).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const cfg = readConfig_();

    // 1. SePay incoming bank webhook
    if (data.transferType === "in") {
      const codeMatch = String(data.content || "").match(/\b([A-Z]{2,5}-?[A-Z0-9]{5,8})\b/i);
      if (codeMatch) verifyOrder_(codeMatch[1].toUpperCase(), Number(data.transferAmount || 0), "SePay", cfg);
      return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
    }

    // 2. Telegram Bot update
    if (data.message || data.callback_query) {
      handleBot_(data, cfg);
    }

    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    console.error(err);
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) })).setMimeType(ContentService.MimeType.JSON);
  }
}

function handleBot_(update, cfg) {
  const token = cfg.TELEGRAM_BOT_TOKEN;
  if (!token) return;
  const prefix = cfg.ORDER_PREFIX || "ORD";
  const price = Number(cfg.DEFAULT_PRICE_VND || 299000);
  const productName = cfg.PRODUCT_NAME || "Digital Product";

  if (update.callback_query) {
    const cb = update.callback_query;
    const chatId = String(cb.message.chat.id);
    const data = String(cb.data || "");
    tgCall_(token, "answerCallbackQuery", { callback_query_id: cb.id });

    if (data.startsWith("ok:")) {
      if (chatId !== String(cfg.ADMIN_CHAT_ID)) return;
      verifyOrder_(data.slice(3), null, "Admin1Tap", cfg, true);
      tgCall_(token, "sendMessage", { chat_id: chatId, text: "✅ Đã duyệt & giao hàng đơn " + data.slice(3) });
      return;
    }

    if (data === "buy") {
      const code = prefix + "-" + Math.random().toString(36).slice(2, 8).toUpperCase();
      const ss = SpreadsheetApp.getActiveSpreadsheet();
      const orders = ss.getSheetByName("Orders");
      const qr =
        "https://img.vietqr.io/image/" +
        encodeURIComponent(cfg.BANK_ID || "MB") +
        "-" +
        encodeURIComponent(cfg.ACCOUNT_NO || "") +
        "-compact2.png?amount=" +
        price +
        "&addInfo=" +
        encodeURIComponent(code) +
        "&accountName=" +
        encodeURIComponent(cfg.ACCOUNT_NAME || "");
      orders.appendRow([new Date().toISOString(), code, cb.from.first_name || "Khách", chatId, productName, price, "PENDING", qr, "", ""]);
      tgCall_(token, "sendPhoto", {
        chat_id: chatId,
        photo: qr,
        caption: "🧾 Mã đơn: <b>" + code + "</b>\nSố tiền: <b>" + price.toLocaleString("vi-VN") + "đ</b>\nNội dung CK: <code>" + code + "</code>",
        parse_mode: "HTML",
      });
      if (cfg.ADMIN_CHAT_ID) {
        tgCall_(token, "sendMessage", {
          chat_id: cfg.ADMIN_CHAT_ID,
          text: "🛍 Đơn mới: <b>" + code + "</b> — " + price.toLocaleString("vi-VN") + "đ",
          parse_mode: "HTML",
          reply_markup: { inline_keyboard: [[{ text: "✅ Duyệt & Giao ngay", callback_data: "ok:" + code }]] },
        });
      }
    }
    return;
  }

  const chatId = String(update.message.chat.id);
  tgCall_(token, "sendMessage", {
    chat_id: chatId,
    text: "Chào mừng bạn đến với <b>" + (cfg.SHOP_NAME || "Shop") + "</b>!\nBấm nút bên dưới để đặt mua <b>" + productName + "</b> (" + price.toLocaleString("vi-VN") + "đ):",
    parse_mode: "HTML",
    reply_markup: { inline_keyboard: [[{ text: "🛒 Đặt mua & Lấy VietQR", callback_data: "buy" }]] },
  });
}

function verifyOrder_(code, amount, ref, cfg, force) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Orders");
  const vals = sh.getDataRange().getValues();
  for (let i = 1; i < vals.length; i++) {
    if (String(vals[i][1]).toUpperCase() !== String(code).toUpperCase()) continue;
    if (vals[i][6] === "DELIVERED") return;
    if (!force && amount !== null && amount < Number(vals[i][5] || 0)) return;
    sh.getRange(i + 1, 7).setValue("DELIVERED");
    sh.getRange(i + 1, 9).setValue(new Date().toISOString());
    sh.getRange(i + 1, 10).setValue(ref);

    const cash = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Cashflow");
    if (cash) cash.appendRow([new Date().toISOString(), "THU", vals[i][4] + " (" + code + ")", vals[i][5], ref]);

    const buyerChat = String(vals[i][3] || "");
    if (buyerChat && cfg.TELEGRAM_BOT_TOKEN) {
      tgCall_(cfg.TELEGRAM_BOT_TOKEN, "sendMessage", {
        chat_id: buyerChat,
        text: "🎉 Thanh toán thành công đơn <b>" + code + "</b>!\nLink sản phẩm: " + (cfg.DELIVERY_LINK || "Liên hệ shop"),
        parse_mode: "HTML",
      });
    }
    return;
  }
}

function checkGmailPayments() {
  const cfg = readConfig_();
  const label = GmailApp.getUserLabelByName("AFOS/Done") || GmailApp.createLabel("AFOS/Done");
  const threads = GmailApp.search('in:inbox newer_than:2d -label:AFOS/Done ("biến động" OR "Vietcombank" OR "MB Bank" OR "Techcombank")', 0, 20);
  threads.forEach((t) => {
    const body = t.getMessages().slice(-1)[0].getPlainBody();
    const prefix = cfg.ORDER_PREFIX || "ORD";
    const m = body.match(new RegExp("\\b(" + prefix + "-?[A-Z0-9]{5,8})\\b", "i"));
    const a = body.match(/\+\s*([\d.,]{4,})/);
    if (m && a) {
      verifyOrder_(m[1].toUpperCase(), parseInt(a[1].replace(/[.,]/g, ""), 10), "GmailAlert", cfg);
      t.addLabel(label);
    }
  });
}

function registerWebhook() {
  const cfg = readConfig_();
  if (!cfg.TELEGRAM_BOT_TOKEN || !cfg.WEB_APP_URL) throw new Error("Hãy điền TELEGRAM_BOT_TOKEN và WEB_APP_URL trong tab Config!");
  const res = UrlFetchApp.fetch(
    "https://api.telegram.org/bot" + cfg.TELEGRAM_BOT_TOKEN + "/setWebhook?url=" + encodeURIComponent(cfg.WEB_APP_URL)
  );
  console.log(res.getContentText());
}

function tgCall_(token, method, payload) {
  UrlFetchApp.fetch("https://api.telegram.org/bot" + token + "/" + method, {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify(payload),
    muteHttpExceptions: true,
  });
}
