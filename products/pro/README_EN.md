# Aprica Flow OS — Pro Edition (5-Minute Setup Guide • English)

Thank you for purchasing **Aprica Flow OS — Pro Edition**! Your entire storefront & sales automation runs on **$0/month server costs** inside your own Google account with zero AI token usage.

## What's Inside
1. **`CustomerBot.gs`**: Turnkey Google Apps Script for a 24/7 Telegram Sales Bot, dynamic VietQR/payment codes, Webhook + Gmail verification, and 1-tap Admin approval.
2. **5-Tab Google Sheets OS** (`Dashboard`, `Orders`, `CRM_Customers`, `Cashflow`, `Config`) — duplicate the template link provided with your order.
3. **`cover_pro.jpg`**: Reference preview graphic.

## 5-Step Setup (5 Minutes)
1. **Make a Copy:** Open the template link and choose **File -> Make a copy** to save it privately in your Google Drive.
2. **Fill the `Config` tab:** Add your shop name, bank/payment details, `TELEGRAM_BOT_TOKEN` (from `@BotFather`), `ADMIN_CHAT_ID` (from `@userinfobot`), product name, price, and `DELIVERY_LINK`.
3. **Paste `CustomerBot.gs`:** Go to **Extensions -> Apps Script**, paste the contents of `CustomerBot.gs` into `Code.gs`, and save.
4. **Deploy Web App:** Click **Deploy -> New deployment -> Web app** -> Execute as **Me** -> Access **Anyone** -> copy the `/exec` URL into `WEB_APP_URL` inside the `Config` tab.
5. **Activate Webhook & Gmail Parser:** Select `registerWebhook` in Apps Script and click **Run**. Then add a time-driven Trigger for `checkGmailPayments` every 1–5 minutes.

## Want Done-For-You Setup in 24 Hours?
Book **Starter Automation Setup ($69)** or **Pro Launchpad ($129)** at:
https://ntu877743-ai.github.io/aprica-flow-studio/
