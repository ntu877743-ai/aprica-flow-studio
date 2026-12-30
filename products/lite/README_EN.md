# Aprica Flow OS — Lite Edition (Free • English)

Welcome to **Aprica Flow Studio**! This free starter guide shows you how to build a zero-cost order tracker with dynamic QR payment URLs right inside Google Sheets.

## 1. Dynamic Payment QR Formula (Google Sheets)
Put your Order Code in `A2`, Amount in `B2`, and bank/account details in `Config!B2:B4`:
```excel
C2 = "https://img.vietqr.io/image/"&Config!$B$2&"-"&Config!$B$3&"-compact2.png?amount="&B2&"&addInfo="&ENCODEURL(A2)&"&accountName="&ENCODEURL(Config!$B$4)
D2 = IMAGE(C2)
```

## 2. Zero-Cost Automation Checklist
- [x] Track every order & status in Google Sheets ($0/month)
- [x] Generate pre-filled QR codes per row
- [ ] Upgrade to **Pro Edition ($19)** for the full 5-tab OS + turnkey Telegram Sales Bot + 3-layer payment verification (Webhook + Gmail + 1-Tap) + instant 24/7 auto-delivery!

👉 Explore Pro OS & Done-For-You Services: https://ntu877743-ai.github.io/aprica-flow-studio/
