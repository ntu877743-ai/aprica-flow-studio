/**
 * Aprica Flow Studio — Pure Payment Parsing & Order Matching Logic
 * -----------------------------------------------------------------
 * Shared design between StudioEngine.gs (Apps Script) and Node.js unit tests.
 * Supports:
 *  - SePay Free Webhook JSON payload (Layer 1 — instant 3s)
 *  - Vietnam Bank Email Alerts (VCB, MB, Techcombank, ACB, TPBank, BIDV, VPBank, MoMo)
 *  - International Checkout Email Alerts (Gumroad, Lemon Squeezy, Payhip, PayPal, Payoneer)
 */

const ORDER_CODE_REGEX = /\b(AFS-[A-Z0-9]{6})\b/i;

function extractOrderCode(text, prefix = "AFS") {
  if (!text || typeof text !== "string") return null;
  const re = new RegExp(`\\b(${prefix}[\\s_-]?[A-Z0-9]{6})\\b`, "i");
  const match = text.match(re);
  if (!match) return null;
  const raw = match[1].toUpperCase().replace(/[\s_]+/g, "-");
  if (raw.includes("-")) return raw;
  return `${raw.slice(0, prefix.length)}-${raw.slice(prefix.length)}`;
}

function parseVndAmount(text) {
  if (!text || typeof text !== "string") return 0;
  // Ignore debit/outgoing lines when checking credit alerts
  const patterns = [
    /\+\s*([\d.,]{4,})\s*(?:VND|VNĐ|đ|d)(?![a-zA-Z0-9])/i,
    /(?:số tiền|so tien|amount|nhận được|nhan duoc|cộng|chuyển khoản|credit)[:\s+]*([\d.,]{4,})\s*(?:VND|VNĐ|đ)?/i,
    /\b([\d]{1,3}(?:[.,][\d]{3})+)\s*(?:VND|VNĐ|đ)(?![a-zA-Z0-9])/i,
  ];
  for (const re of patterns) {
    const m = text.match(re);
    if (m) {
      const digits = m[1].replace(/[.,]/g, "");
      const num = parseInt(digits, 10);
      if (!Number.isNaN(num) && num >= 1000) return num;
    }
  }
  return 0;
}

function parseUsdAmount(text) {
  if (!text || typeof text !== "string") return 0;
  const patterns = [
    /\$\s*([\d,]+(?:\.\d{1,2})?)/,
    /([\d,]+(?:\.\d{1,2})?)\s*USD\b/i,
  ];
  for (const re of patterns) {
    const m = text.match(re);
    if (m) {
      const num = parseFloat(m[1].replace(/,/g, ""));
      if (!Number.isNaN(num) && num > 0) return num;
    }
  }
  return 0;
}

function parseSePayPayload(payload, prefix = "AFS") {
  if (!payload || typeof payload !== "object") return null;
  if (String(payload.transferType || "").toLowerCase() !== "in") return null;

  const combinedText = [payload.content, payload.description, payload.code]
    .filter(Boolean)
    .join(" ");
  const orderCode = extractOrderCode(combinedText, prefix);
  const amount = Number(payload.transferAmount || 0);
  if (!orderCode || amount <= 0) return null;

  return {
    provider: "sepay",
    orderCode,
    currency: "VND",
    amount,
    reference: String(payload.referenceCode || payload.id || ""),
  };
}

function parseTransactionEmail(subject, body, sender = "", prefix = "AFS") {
  const fullText = `${subject || ""}\n${body || ""}`;
  const lowerSender = String(sender || "").toLowerCase();
  const orderCode = extractOrderCode(fullText, prefix);

  // Detect outgoing/debit VN bank email and reject
  const isOutgoingOnly =
    /(?:biến động|giao dịch)\s*[:\-]?\s*-\s*[\d.,]+/i.test(fullText) &&
    !/\+\s*[\d.,]+/.test(fullText);
  if (isOutgoingOnly) return null;

  // International sale alert detection
  const isIntlProvider =
    /gumroad|lemonsqueezy|lemon squeezy|payhip|paypal|payoneer/.test(lowerSender) ||
    /new sale|you made a sale|payment received|sent you \$|you got paid/i.test(fullText);

  if (isIntlProvider) {
    const usdAmount = parseUsdAmount(fullText);
    const emailMatch = fullText.match(/[\w.+-]+@[\w-]+\.[\w.-]+/);
    if (usdAmount <= 0) return null;
    return {
      provider: "intl_email",
      orderCode,
      currency: "USD",
      amount: usdAmount,
      buyerEmail: emailMatch ? emailMatch[0].toLowerCase() : "",
      reference: String(subject || "").slice(0, 80),
    };
  }

  // VN bank credit alert
  const vndAmount = parseVndAmount(fullText);
  if (!orderCode || vndAmount <= 0) return null;

  return {
    provider: "vn_bank_email",
    orderCode,
    currency: "VND",
    amount: vndAmount,
    reference: String(subject || "").slice(0, 80),
  };
}

function matchOrderForPayment(payment, orders) {
  if (!payment || !Array.isArray(orders)) {
    return { matched: false, reason: "INVALID_INPUT" };
  }

  for (let i = 0; i < orders.length; i++) {
    const order = orders[i];
    const orderCode = String(order.orderCode || "").toUpperCase();
    const status = String(order.status || "").toUpperCase();

    if (payment.orderCode && orderCode === payment.orderCode.toUpperCase()) {
      if (status === "PAID" || status === "DELIVERED") {
        return { matched: false, reason: "ALREADY_PROCESSED", order, index: i };
      }
      if (String(order.currency || "VND").toUpperCase() !== payment.currency) {
        return { matched: false, reason: "CURRENCY_MISMATCH", order, index: i };
      }
      if (Number(payment.amount) < Number(order.amount)) {
        return { matched: false, reason: "UNDERPAID", order, index: i };
      }
      return { matched: true, reason: "EXACT_CODE_MATCH", order, index: i };
    }
  }

  return { matched: false, reason: "ORDER_NOT_FOUND" };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    ORDER_CODE_REGEX,
    extractOrderCode,
    parseVndAmount,
    parseUsdAmount,
    parseSePayPayload,
    parseTransactionEmail,
    matchOrderForPayment,
  };
}
