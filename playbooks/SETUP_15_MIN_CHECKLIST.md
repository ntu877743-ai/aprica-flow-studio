# Checklist Kích Hoạt Hệ Thống Trong 15 Phút (Ngày 1)

Tất cả mã nguồn, Website sống, Google Sheets và file đóng gói đã được tôi xây dựng sẵn. Bạn chỉ cần thực hiện **1 lần duy nhất** các bước cần bàn tay con người xác minh dưới đây (~15 phút) để hệ thống **chạy tự động 24/7 kể cả khi bạn tắt máy**:

## Link Tài Nguyên Đã Tạo Sẵn Của Bạn
- **Website bán hàng sống (GitHub Pages):** https://ntu877743-ai.github.io/aprica-flow-studio/
- **GitHub Repository:** https://github.com/ntu877743-ai/aprica-flow-studio
- **Google Drive Folder (`Aprica Flow Studio`):** https://drive.google.com/drive/folders/1STZ5oZot2VHAkZuYi2kAmmfe9elOfx6z
- **Master CRM & \$300 Tracker (Sheet):** https://docs.google.com/spreadsheets/d/1x0qTfMNHwORo5csA7dYz4EFulsXxYgMFgN7HLGyj0js/edit
- **Aprica Flow OS — Pro Template (Sheet):** https://docs.google.com/spreadsheets/d/1ABfZ0lJ6_rrHWa4KHpBZZZCizFL1LQRHDwlkFsODp-Q/edit
- **File `Aprica-Flow-OS-Pro.zip` (riêng tư trên Drive):** https://drive.google.com/file/d/1GePa_Y8XYyHeE9nDs59D6KRNZ5fzTNEr/view
- **File `Aprica-Flow-OS-Lite.zip` (riêng tư trên Drive):** https://drive.google.com/file/d/1jfLR6vbfk316vlIEPBUCsgYM_dLQtcNo/view

---

## Phút 0–2: Tạo Bot Telegram & Lấy Chat ID
1. Mở Telegram -> tìm `@BotFather` -> gửi `/newbot` -> đặt tên `Aprica Flow Studio` -> username VD `ApricaFlowBot`.
2. Copy **HTTP API Token** (giữ bí mật, tuyệt đối không dán lên GitHub).
3. Mở `@userinfobot` -> bấm Start -> copy **Id** số của riêng bạn (đây là `TELEGRAM_ADMIN_CHAT_ID`).

## Phút 2–6: Kích Hoạt Bộ Não 24/7 (`StudioEngine.gs`)
1. Mở **Master CRM Sheet** ở link trên -> **Extensions -> Apps Script**.
2. Xóa code mẫu -> dán toàn bộ nội dung file [`automation/apps-script/StudioEngine.gs`](../automation/apps-script/StudioEngine.gs) -> bấm Save.
3. Vào **Project Settings (bánh răng) -> Script Properties -> Add script property** và điền:
   - `SPREADSHEET_ID`: `1x0qTfMNHwORo5csA7dYz4EFulsXxYgMFgN7HLGyj0js`
   - `TELEGRAM_BOT_TOKEN`: *(Token từ @BotFather)*
   - `TELEGRAM_ADMIN_CHAT_ID`: *(ID số của bạn)*
   - `VIETQR_BANK_ID`: Mã ngân hàng của bạn (VD: `MB`, `VCB`, `TCB`, `ACB`, `TPB`)
   - `VIETQR_ACCOUNT_NO`: Số tài khoản nhận tiền chính chủ của bạn
   - `VIETQR_ACCOUNT_NAME`: Tên chủ tài khoản **IN HOA KHÔNG DẤU**
   - `PRO_DOWNLOAD_URL`: Link tải file Pro (hoặc link Gumroad/Drive **chỉ chia sẻ cho người đã mua**)
   - `LITE_DOWNLOAD_URL`: `https://github.com/ntu877743-ai/aprica-flow-studio/raw/main/dist/Aprica-Flow-OS-Lite.zip`
   - `STOREFRONT_URL`: `https://ntu877743-ai.github.io/aprica-flow-studio/`
   - *(Tùy chọn)* `GEMINI_API_KEY`: Lấy miễn phí tại https://aistudio.google.com để Bot & Auto-Reply dùng AI miễn phí (không điền vẫn chạy mượt 0 token!).
4. Bấm **Deploy -> New deployment -> Web app** -> Execute as: **Me** -> Who has access: **Anyone** -> Deploy -> cấp quyền -> copy URL kết thúc bằng `/exec`.
5. Dán URL `/exec` đó vào thêm 1 Script Property tên `WEB_APP_URL`.
6. Ở thanh công cụ Apps Script, chọn chạy lần lượt 2 hàm:
   - `setupStudioAutomation` *(bật trigger quét Gmail 1p, auto-reply 5p, báo cáo 21:00)*
   - `registerTelegramWebhook` *(kết nối Telegram Bot chạy 24/7)*

## Phút 6–8: Cập Nhật `docs/config.js` Trên GitHub
Mở file `docs/config.js` ngay trên web GitHub (nút cây bút ✏️) và sửa 4 dòng công khai:
- `telegramBotUsername`: username bot vừa tạo (không có `@`)
- `appsScriptWebAppUrl`: URL `/exec` vừa deploy
- `vietqr.bankId`, `vietqr.accountNo`, `vietqr.accountName`: thông tin nhận tiền VN
- `intlLinks.*`: dán link sản phẩm Gumroad / Lemon Squeezy sau bước dưới

## Phút 8–12: Mở Kênh Thu Tiền Quốc Tế (KHÔNG Cần PayPal Chính Chủ!)
1. **Khuyên dùng số 1 — Gumroad hoặc Lemon Squeezy:**
   - Đăng ký tài khoản bằng email `ntu877743@gmail.com`.
   - Cả hai hỗ trợ **rút tiền thẳng về Ngân hàng Việt Nam hoặc Payoneer/Wise chính chủ** (không cần PayPal!).
   - Upload file `Aprica-Flow-OS-Pro.zip` từ Google Drive + ảnh bìa `docs/assets/cover_pro.jpg`.
   - Giá đặt: **\$19** (bản Pro), tạo thêm gói dịch vụ \$69 / \$89 / \$129.
   - Copy link sản phẩm dán vào `docs/config.js` (`intlLinks.proUrl`, `starterUrl`, `uiuxUrl`, `launchpadUrl`) và Script Property `INTL_PRO_URL`.
2. **Nếu tạm dùng PayPal của bạn thân:**
   - Chỉ nhận tiền cho các đơn dịch vụ lớn (\$69–\$129) có **hóa đơn/mô tả dịch vụ rõ ràng** (hoặc dùng PayPal Invoice) và thống nhất trước phí rút tiền (~4% + chênh lệch tỷ giá).
   - **Lưu ý an toàn:** Không dùng PayPal của bạn để bán volume lớn tài khoản mới dễ bị PayPal tạm giữ tiền 21 ngày (hold). Ưu tiên Gumroad / Lemon Squeezy và Payoneer/Wise chính chủ!

## Phút 12–14: Bật Đối Soát Tự Động 3 Giây Với SePay Free (Khuyên Dùng)
1. Đăng ký tài khoản miễn phí tại https://sepay.vn và liên kết tài khoản ngân hàng VN của bạn.
2. Vào **Webhooks -> Thêm Webhook**:
   - URL: Dán `WEB_APP_URL` (`/exec`) của bạn.
   - Điều kiện: Tiền vào (`In`).
3. Nếu chưa đăng ký SePay, **Lớp 2 (quét Gmail biến động số dư mỗi 1 phút)** và **Lớp 3 (nút duyệt 1 chạm trên Telegram)** vẫn tự chạy bình thường!

## Phút 14–15: Bật Radar Săn Job Quốc Tế 24/7 Trên GitHub
Vào GitHub repo -> **Settings -> Secrets and variables -> Actions -> New repository secret**, thêm:
- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_ADMIN_CHAT_ID`
- *(Tùy chọn)* `GEMINI_API_KEY`

Sau đó vào tab **Actions -> Aprica Lead Radar (24/7) -> Run workflow** để nhận ngay các job `[Hiring]` đầu tiên về Telegram!
