const test = require("node:test");
const assert = require("node:assert/strict");
const {
  extractOrderCode,
  parseVndAmount,
  parseUsdAmount,
  parseSePayPayload,
  parseTransactionEmail,
  matchOrderForPayment,
} = require("./payment_parser");

test("extractOrderCode handles standard, lowercase, and missing dash formats", () => {
  assert.equal(extractOrderCode("Thanh toan don AFS-K9M2P4"), "AFS-K9M2P4");
  assert.equal(extractOrderCode("ck afs_ab12cd pro"), "AFS-AB12CD");
  assert.equal(extractOrderCode("MBVCB.123456.AFS99ZZ11.CT tu NGUYEN VAN A"), "AFS-99ZZ11");
  assert.equal(extractOrderCode("Chuyen tien mua cafe"), null);
});

test("parseVndAmount parses common Vietnamese bank alert formats", () => {
  assert.equal(parseVndAmount("So du TK +299,000 VND luc 02:15"), 299000);
  assert.equal(parseVndAmount("Số tiền: +1.490.000đ Nội dung: AFS-XY1234"), 1490000);
  assert.equal(parseVndAmount("Nhan duoc 2.990.000 VNĐ tu TECHCOMBANK"), 2990000);
  assert.equal(parseVndAmount("No amount here"), 0);
});

test("parseSePayPayload accepts incoming credit and ignores outgoing transfer", () => {
  const incoming = parseSePayPayload({
    id: 9876,
    transferType: "in",
    transferAmount: 299000,
    content: "MBVCB.8891.AFS-7K2M9Q.CT",
    referenceCode: "FT26364999123",
  });
  assert.deepEqual(incoming, {
    provider: "sepay",
    orderCode: "AFS-7K2M9Q",
    currency: "VND",
    amount: 299000,
    reference: "FT26364999123",
  });

  const outgoing = parseSePayPayload({
    transferType: "out",
    transferAmount: 299000,
    content: "AFS-7K2M9Q",
  });
  assert.equal(outgoing, null);
});

test("parseTransactionEmail supports VCB, MB, TCB, ACB, TPBank and rejects outgoing alerts", () => {
  const vcb = parseTransactionEmail(
    "Vietcombank: Biến động số dư",
    "TK 001100xxx +299,000 VND. ND: AFS-VCB123 Aprica Pro",
    "VCBDigibank@info.vietcombank.com.vn"
  );
  assert.equal(vcb.orderCode, "AFS-VCB123");
  assert.equal(vcb.amount, 299000);

  const mb = parseTransactionEmail(
    "MB Bank - Thong bao giao dich",
    "Tai khoan 8888xxx nhan duoc +1.490.000 VND. Noi dung: AFS-MBB456",
    "noreply@mbbank.com.vn"
  );
  assert.equal(mb.orderCode, "AFS-MBB456");
  assert.equal(mb.amount, 1490000);

  const tcb = parseTransactionEmail(
    "Techcombank Alert",
    "So tien: +2,990,000 VND. Chi tiet: AFS-TCB789",
    "alert@techcombank.com.vn"
  );
  assert.equal(tcb.amount, 2990000);

  const outgoing = parseTransactionEmail(
    "Biến động số dư",
    "Biến động: -299,000 VND. ND: AFS-OUT111",
    "noreply@acb.com.vn"
  );
  assert.equal(outgoing, null);
});

test("parseTransactionEmail parses Gumroad / Lemon Squeezy / PayPal alerts", () => {
  const gumroad = parseTransactionEmail(
    "You made a sale on Gumroad! ($19)",
    "Buyer john@example.com bought Aprica Flow OS Pro for $19.00 USD. Ref AFS-GLB999",
    "noreply@customers.gumroad.com"
  );
  assert.equal(gumroad.provider, "intl_email");
  assert.equal(gumroad.currency, "USD");
  assert.equal(gumroad.amount, 19);
  assert.equal(gumroad.orderCode, "AFS-GLB999");
  assert.equal(gumroad.buyerEmail, "john@example.com");

  assert.equal(parseUsdAmount("Payment received: $129.00 USD"), 129);
});

test("matchOrderForPayment enforces exact match, underpayment rejection, and idempotency", () => {
  const orders = [
    { orderCode: "AFS-AAA111", currency: "VND", amount: 299000, status: "PENDING" },
    { orderCode: "AFS-BBB222", currency: "VND", amount: 299000, status: "DELIVERED" },
  ];

  // Exact match
  const ok = matchOrderForPayment(
    { orderCode: "AFS-AAA111", currency: "VND", amount: 299000 },
    orders
  );
  assert.equal(ok.matched, true);
  assert.equal(ok.reason, "EXACT_CODE_MATCH");

  // Underpayment rejected
  const shortPay = matchOrderForPayment(
    { orderCode: "AFS-AAA111", currency: "VND", amount: 200000 },
    orders
  );
  assert.equal(shortPay.matched, false);
  assert.equal(shortPay.reason, "UNDERPAID");

  // Already delivered ignored (idempotent)
  const dup = matchOrderForPayment(
    { orderCode: "AFS-BBB222", currency: "VND", amount: 299000 },
    orders
  );
  assert.equal(dup.matched, false);
  assert.equal(dup.reason, "ALREADY_PROCESSED");

  // Unknown code ignored
  const missing = matchOrderForPayment(
    { orderCode: "AFS-ZZZ999", currency: "VND", amount: 299000 },
    orders
  );
  assert.equal(missing.matched, false);
  assert.equal(missing.reason, "ORDER_NOT_FOUND");
});
