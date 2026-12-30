# Aprica Flow OS — Bản Lite (Miễn Phí • Tiếng Việt)

Chào mừng bạn đến với **Aprica Flow Studio**! Bản Lite giúp bạn tự tạo bảng quản lý đơn hàng + sinh mã **VietQR động** hoàn toàn miễn phí trên Google Sheets.

## 1. Công thức tự sinh mã VietQR động trên Google Sheets
Giả sử:
- Ô `A2`: Mã đơn hàng (VD: `AFS-001`)
- Ô `B2`: Số tiền VNĐ (VD: `299000`)
- Ô `Config!B2`: Mã ngân hàng (`MB`, `VCB`, `TCB`, `ACB`, `TPB`...)
- Ô `Config!B3`: Số tài khoản của bạn
- Ô `Config!B4`: Tên chủ tài khoản (IN HOA KHÔNG DẤU)

Dán công thức sau vào ô `C2` để tạo link QR, hoặc ô `D2` để hiện ảnh QR ngay trong bảng:
```excel
C2 = "https://img.vietqr.io/image/"&Config!$B$2&"-"&Config!$B$3&"-compact2.png?amount="&B2&"&addInfo="&ENCODEURL(A2)&"&accountName="&ENCODEURL(Config!$B$4)
D2 = IMAGE(C2)
```

## 2. Cấu trúc 4 cột cơ bản khuyên dùng
| Mã đơn | Khách hàng | Số tiền | Trạng thái | Link VietQR |
| :--- | :--- | :---: | :---: | :--- |
| `AFS-001` | Minh Anh | `299000` | `PENDING` | Công thức ở trên |

## 3. Checklist 0đ phí server
- [x] Lưu dữ liệu đơn hàng trên Google Sheets miễn phí
- [x] Sinh VietQR động điền sẵn số tiền & nội dung chuyển khoản
- [ ] Nâng cấp **Bản Pro (299.000đ / $19)** để có sẵn: Dashboard 5 tab, Bot Telegram chốt đơn 24/7, Tự đối soát SePay + Gmail 3 lớp và Tự gửi file giao hàng lúc nửa đêm!

👉 Xem chi tiết & đặt bản Pro tại: https://ntu877743-ai.github.io/aprica-flow-studio/
