# Hiệu năng (15/100)

> PageSpeed Insights từ chối vì máy chưa cấu hình Google API key, nên **chưa có số liệu thực tế từ người dùng (CrUX)**. Số dưới đây là đo lab bằng Chromium, chạy một lần. Kết quả mỗi lần đo có thể dao động, nhưng chênh lệch so với ngưỡng tốt là quá lớn để thay đổi kết luận.

| Chỉ số | Mobile (4G chậm, CPU x4) | Desktop | Ngưỡng tốt |
|---|---|---|---|
| LCP | ~33,6 s | ~5,7 s | ≤ 2,5 s |
| CLS | 0,08 | **0,70** | ≤ 0,1 |
| Dung lượng tải | 5,6 MB (trước khi cuộn hết) | **24,8 MB** | < 2–3 MB |
| Số request | 94 | 148 | |
| Số phần tử DOM | 3.190 | 3.219 | < 1.500 |

Phần tử LCP là ảnh banner `slider-1770108413.webp.webp`.

**Nguyên nhân chính**
- **Ảnh sản phẩm giả WebP:** URL `.png.webp` nhưng server trả `Content-Type: image/png`, mỗi ảnh 260–720 KB. 46 file trên 150 KB, cộng lại khoảng 22,6 MB.
- **Ảnh banner 1,7 MB** (WebP lossless) lại bị lazy-load nên trình duyệt tải muộn.
- 16 file CSS (~1,25 MB) và 21 script; reCAPTCHA (~350 KB) tải ngay trên trang chủ.
- Trang chủ có 155 ảnh.
