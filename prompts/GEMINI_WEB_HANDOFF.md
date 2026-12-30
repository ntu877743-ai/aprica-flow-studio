# Thư Viện Prompt Bàn Giao Sang Gemini Web (Chống Hết Quota 100%)

Khi gói Gemini Pro trên Antigravity sắp hết hoặc chạm giới hạn quota:
1. **Hệ thống bán hàng 24/7 KHÔNG bị ảnh hưởng** (Website GitHub Pages, Bot Telegram, Đối soát VietQR 3 lớp, Google Sheets CRM, Gmail Auto-Responder và Lead Radar GitHub Actions đều chạy bằng **code thuần — tốn 0 token AI**!).
2. **Khi có khách đặt gói dịch vụ (\$69 / \$89 / \$129)**, bạn chỉ cần mở **Gemini Web miễn phí** (`https://gemini.google.com`) trên máy cá nhân, copy đúng prompt dưới đây và dán yêu cầu của khách vào là có sản phẩm hoàn chỉnh giao ngay trong 24h!

---

## Mẹo kết hợp `qiaomu-ui-learn` trên máy cá nhân cho job UI/UX
Nếu bạn có cài sẵn dữ liệu `qiaomu-ui-learn` trên máy cá nhân, trước khi dán Prompt 1 vào Gemini Web, chạy lệnh sau để lấy recipe & tokens thiết kế chuẩn:
```bash
node ~/.gemini/skills/qiaomu-ui-learn/scripts/ui-learn-cli.mjs search "<từ khóa phong cách khách muốn, VD: bento saas>" --scope styles --limit 5
node ~/.gemini/skills/qiaomu-ui-learn/scripts/ui-learn-cli.mjs get "<slug-tìm-được>"
```
Dán kết quả nhận được vào mục `[UI REFERENCE]` của Prompt 1!

---

## Prompt 1: Làm job **UI/UX Landing Page & Redesign (\$89 / 1.990.000đ)**
```text
Bạn là Principal UI/UX Designer & Frontend Engineer của Aprica Flow Studio.
Hãy xây dựng 1 Landing Page hoàn chỉnh (3 file riêng biệt: index.html, styles.css, app.js) sẵn sàng deploy lên GitHub Pages / Cloudflare Pages với $0 phí server.

Thông tin khách hàng:
- Tên thương hiệu / sản phẩm: [ĐIỀN]
- Ngôn ngữ: [VI / EN / Song ngữ]
- Mục tiêu chính (CTA): [Thu lead email / Đặt lịch / Mua hàng]
- Bảng giá hoặc tính năng chính: [ĐIỀN]
- [UI REFERENCE từ qiaomu-ui-learn nếu có]: [DÁN]

Yêu cầu kỹ thuật bắt buộc:
- Thiết kế hiện đại, tương phản cao, Bento Grid hoặc SaaS style sắc nét, responsive hoàn hảo từ mobile (375px) đến desktop (1440px).
- Đầy đủ SEO meta tags, Open Graph tags, Google Fonts + fallback sạch, aria-labels đầy đủ, tôn trọng prefers-reduced-motion.
- Không dùng thư viện nặng hoặc build step phức tạp — mở index.html là chạy ngay, tốc độ tải tức thì.
- Code sạch, xuất đầy đủ nội dung từng file không cắt bớt dấu "...".
```

---

## Prompt 2: Tùy biến **Starter Automation Setup (\$69 / 1.490.000đ)**
```text
Bạn là Google Apps Script & Telegram Bot Specialist của Aprica Flow Studio.
Hãy chỉnh sửa file `CustomerBot.gs` đính kèm bên dưới để phục vụ riêng cho shop của khách hàng:

- Tên shop: [ĐIỀN]
- Danh sách sản phẩm & giá (VND/USD): [ĐIỀN]
- Cổng thanh toán: [VietQR (Bank ID/STK) hoặc Link Gumroad/Payoneer]
- Quy trình mong muốn sau khi khách chuyển khoản: [Gửi link tải / Báo admin giao tay / Ghi vào Google Sheets]

Yêu cầu:
- Giữ nguyên cơ chế đọc cấu hình từ tab Config (không hardcode Token/API Key).
- Đảm bảo kiểm tra số tiền >= giá đơn và chống giao hàng trùng lặp (idempotent).
- Trả về đầy đủ code `CustomerBot.gs` + danh sách các bước khách cần điền trong 5 phút.
```

---

## Prompt 3: Triển khai **Pro Launchpad Full System (\$129 / 2.990.000đ)**
```text
Bạn là Technical Architect của Aprica Flow Studio.
Khách hàng đặt gói Pro Launchpad (Website song ngữ + Bot Telegram + Đối soát thanh toán 3 lớp + Google Sheets CRM + Gmail Auto-Responder) với $0 phí server.

Yêu cầu của khách:
[DÁN BRIEF CỦA KHÁCH]

Hãy xuất trọn bộ theo 4 phần:
1. File `config.js` đã điền sẵn danh mục sản phẩm, giá và ngôn ngữ của khách.
2. Những thay đổi chính cho `index.html` & `app.js` (Hero, Demo, Bảng giá, Modal thanh toán).
3. Cấu trúc cột Google Sheets + các chỉnh sửa cho `StudioEngine.gs`.
4. Checklist bàn giao & kiểm thử 10 phút cho khách.
```

---

## Prompt 4: Viết Proposal / Chào hàng Quốc tế thắng đơn nhanh
```text
Bạn là freelancer hàng đầu đại diện Aprica Flow Studio.
Hãy viết 1 tin nhắn ứng tuyển (English, 4–5 câu, súc tích, không sáo rỗng, không dùng emoji thừa) cho job sau:
[DÁN BÀI ĐĂNG CỦA KHÁCH]

Đính kèm link portfolio sống: https://ntu877743-ai.github.io/aprica-flow-studio/
Nhấn mạnh: bàn giao bản nháp trong 24h, không phí server duy trì hàng tháng, có thể gửi phác thảo nhanh trước khi đặt cọc.
```
