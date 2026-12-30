# Aprica Flow OS — Bản Pro (Hướng Dẫn Cài Đặt 5 Phút • Tiếng Việt)

Cảm ơn bạn đã sở hữu **Aprica Flow OS — Bản Pro**! Toàn bộ hệ thống chạy **0đ phí server/tháng** trên Google Sheets & Apps Script của chính bạn, không tốn token AI.

## Thành phần trong gói
1. **`CustomerBot.gs`**: Mã nguồn Bot Telegram bán hàng + tạo VietQR động + đối soát SePay/Gmail + nút duyệt 1 chạm.
2. **Template Google Sheets 5 tab** (`Dashboard`, `Orders`, `CRM_Customers`, `Cashflow`, `Config`) — dùng link bản sao được cung cấp cùng đơn hàng.
3. **`cover_pro.jpg`**: Ảnh bìa tham khảo mẫu dashboard.

## 5 bước kích hoạt trong 5 phút
1. **Tạo bản sao Sheet:** Mở link Google Sheets Template -> chọn **Tệp (File) -> Tạo bản sao (Make a copy)** về Google Drive của bạn.
2. **Điền tab `Config`:** Nhập Tên shop, `BANK_ID` (MB/VCB/TCB/ACB/TPB...), `ACCOUNT_NO`, `ACCOUNT_NAME` (không dấu, in hoa), `TELEGRAM_BOT_TOKEN` (lấy từ `@BotFather`), `ADMIN_CHAT_ID` (lấy từ `@userinfobot`), `PRODUCT_NAME`, `DEFAULT_PRICE_VND`, và `DELIVERY_LINK`.
3. **Dán code Bot:** Trên Sheet chọn **Tiện ích mở rộng (Extensions) -> Apps Script** -> dán toàn bộ nội dung file `CustomerBot.gs` vào `Code.gs` -> bấm Lưu (Ctrl+S).
4. **Triển khai Web App:** Bấm **Triển khai (Deploy) -> Tùy chọn triển khai mới -> Ứng dụng web** -> Thực thi dưới dạng: **Tôi (Me)** -> Ai có quyền truy cập: **Bất kỳ ai (Anyone)** -> Copy URL kết thúc bằng `/exec` dán vào ô `WEB_APP_URL` trên tab `Config`.
5. **Bật Webhook & Trigger Gmail:** Quay lại Apps Script -> chọn hàm `registerWebhook` -> bấm **Chạy (Run)** (cấp quyền). Vào mục **Trình kích hoạt (Triggers)** -> thêm trigger chạy hàm `checkGmailPayments` mỗi **1–5 phút** để tự đọc email biến động số dư.

## Cần chúng tôi cài đặt hộ 100% trong 24h?
Xem gói **Starter Automation Setup (1.490k / $69)** hoặc **Pro Launchpad (2.990k / $129)** tại:
https://ntu877743-ai.github.io/aprica-flow-studio/
