# Email xác nhận hoàn tất khảo sát Travel Awards 2026

- `survey-success.html` dùng để gửi, với table và CSS inline.
- `survey-success.preview.html` dùng dữ liệu minh họa để xem trên trình duyệt.
- `survey-success.txt` dùng cho phần `text/plain` trong email.
- `assets/registration-banner.png` là banner Travel Awards 2026, kích thước 1270 × 400 px.

Subject đề xuất **Travel Awards 2026 — Hoàn tất khảo sát**.

Gửi sau khi hệ thống xác nhận khảo sát đã hoàn tất. Điền dữ liệu từ lần hoàn tất đó vào cả bản HTML và bản text. Hai mẫu dùng cú pháp Handlebars.

| Biến | Dữ liệu |
| --- | --- |
| `recipient_name` | Tên người nhận |
| `categories` | Danh sách nhóm đã hoàn tất, dạng `[{ name, profiles: [{ name }] }]` |
| `homepage_url` | URL HTTPS tuyệt đối của trang chủ khảo sát Travel Awards |
| `banner_url` | URL HTTPS công khai của banner trong thư mục `assets/`, hoặc CID khớp với ảnh nhúng của dịch vụ gửi |

Giữ escape mặc định của Handlebars khi render HTML. Với `text/plain`, dùng dữ liệu văn bản thuần và tắt HTML escaping riêng cho lần render bản text. Kiểm tra URL trước khi render.

Xem kết quả kiểm tra trình duyệt trong `QA.json`.
