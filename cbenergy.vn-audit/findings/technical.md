# Technical SEO (55/100)

**Điểm tốt**
- HTTPS hoạt động; http→https và www→non-www đều redirect 301 về đúng `https://cbenergy.vn/`.
- URL thật không tồn tại trả về 404 thật (không bị soft-404).
- robots.txt không chặn nội dung quan trọng.
- Nội dung có sẵn trong HTML, không cần JavaScript mới đọc được (4.596 chữ khi tắt JS).
- 381/394 trang có canonical tự trỏ về chính nó.

**Vấn đề**

| Mức độ | Vấn đề | Bằng chứng |
|---|---|---|
| Critical | 53 URL trong sitemap trả 404 | ví dụ `/den-pha-nang-luong-mat-troi-500w-solar-light`, `/san-pham-pin-1-28`, `/quat-nang-luong-mat-troi-1` |
| High | Namespace sitemap sai | `xmlns="https://www.sitemaps.org/schemas/sitemap/0.9"`; chuẩn đúng là `http://` |
| High | Link nội bộ hỏng | link tới `/Bình Thuận ( Lâm Đồng mới ) : Số 3 đường số 27...` (địa chỉ bị gắn thành link), `/dien-mat-troi-co-luu-tru` (3 link trỏ vào), `/giai-phap` (3 link), `/bien-tan-hybrid-ap-cao` |
| Medium | robots.txt không khai báo sitemap | thiếu dòng `Sitemap:` |
| Medium | Trang phân trang canonical về trang 1 | `/san-pham?page=2..9` → canonical `/san-pham`, khiến Google có thể bỏ qua sản phẩm ở trang sau |
| Medium | Header cache HTML mâu thuẫn | `Cache-Control: no-store, no-cache, must-revalidate, max-age=31536000` + `Expires: 1981` |
| Low | Sitemap: priority trang chủ 0.1 (thấp nhất), mọi URL `changefreq=daily` | Google bỏ qua các trường này, nhưng nên làm sạch |
| Low | `https://cbenergy.vn//` trả 500; URL có dấu `/` cuối trả 403 thay vì 301 | |
