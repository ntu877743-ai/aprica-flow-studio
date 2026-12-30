# Aprica Flow Studio

> **Zero-Cost 24/7 Automated Storefront, Telegram Sales Bot, 3-Layer VietQR Verification, UI/UX Landing Pages & Automated Lead Radar.**

- **Live Storefront (GitHub Pages):** https://ntu877743-ai.github.io/aprica-flow-studio/
- **Operating Cost:** **$0 / month** (GitHub Pages + GitHub Actions + Google Apps Script + Google Sheets + Gmail)
- **AI Quota Risk:** **Zero** — core sales, QR generation, payment verification, delivery & lead radar run on pure deterministic code. Optional free Google AI Studio key supported.

## Repository Structure
| Path | Description |
| :--- | :--- |
| `docs/` | Bilingual (VI/EN) Dark Obsidian + Warm Apricot Bento storefront & interactive simulator (GitHub Pages). |
| `automation/apps-script/StudioEngine.gs` | 24/7 Google Apps Script backend: Telegram Sales Bot, SePay Webhook (Layer 1), Gmail Parser (Layer 2), 1-Tap Admin Approve (Layer 3), Auto-Delivery, Auto-Responder & Daily KPI Summary. |
| `automation/apps-script/payment_parser.js` | Standalone testable payment parsing & order-matching logic + `payment_parser.test.js`. |
| `products/lite/` & `products/pro/` | Source guides & `CustomerBot.gs` for **Aprica Flow OS** (Lite & Pro digital products). |
| `scripts/lead_radar.py` | Zero-dependency Python RSS/Atom Lead Radar + `.github/workflows/lead-radar.yml` (runs every 2 hours). |
| `prompts/GEMINI_WEB_HANDOFF.md` | Quota-proof prompts for free Gemini Web + `qiaomu-ui-learn` workflow for client UI/UX projects. |
| `playbooks/SETUP_15_MIN_CHECKLIST.md` | 15-minute launch checklist (includes non-PayPal international payout setup). |
| `playbooks/15_DAY_EXECUTION_PLAYBOOK.md` | 15-day \$300 revenue execution plan with ready-to-post VN/EN copy & closing scripts. |

## Local Verification
```bash
# Payment parser unit tests
node --test automation/apps-script/payment_parser.test.js

# Lead radar unit tests & dry-run
python3 -m unittest discover -s scripts -p "test_*.py"
python3 scripts/lead_radar.py --dry-run
```

> **Security Note:** Never commit `TELEGRAM_BOT_TOKEN`, `SEPAY_API_KEY`, `GEMINI_API_KEY`, real bank tokens, or `dist/Aprica-Flow-OS-Pro.zip` (ignored by `.gitignore`). Keep all secrets strictly in **Google Apps Script Properties** and **GitHub Actions Secrets**.
