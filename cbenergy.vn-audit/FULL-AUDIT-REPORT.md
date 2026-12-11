# Báo cáo audit SEO: cbenergy.vn

**Ngày audit:** 06/11/2026
**Công cụ:** Claude SEO v2.5.0 (crawl 450 URL, render trang chủ, đo hiệu năng bằng Chromium, kiểm tra sẵn sàng cho AI)
**Loại doanh nghiệp:** Dịch vụ địa phương kết hợp bán thiết bị (lắp đặt điện mặt trời trọn gói + phân phối tấm pin, biến tần, pin lưu trữ). Khu vực chính: Đức Linh (Bình Thuận cũ, nay là Lâm Đồng) và Hòa Hội (Vũng Tàu).

---

## Tóm tắt

### Điểm SEO tổng: **42/100** (Yếu)

| Hạng mục | Trọng số | Điểm |
|---|---|---|
| Kỹ thuật (Technical SEO) | 22% | 55 |
| Chất lượng nội dung | 23% | 55 |
| On-page SEO | 20% | 30 |
| Schema / dữ liệu có cấu trúc | 10% | 30 |
| Hiệu năng (Core Web Vitals) | 10% | 15 |
| Sẵn sàng cho tìm kiếm AI | 10% | 50 |
| Hình ảnh | 5% | 45 |

Nền tảng nội dung khá tốt: trang dài trung bình hơn 2.000 chữ, có nhiều sản phẩm và dự án thật, HTML render sẵn từ server. Điểm thấp chủ yếu do **lỗi cấu hình CMS** (gần một nửa số trang không có thẻ title) và **trang quá nặng**. Cả hai đều sửa được nhanh và sẽ có tác động lớn.

### 5 vấn đề nghiêm trọng nhất

1. **195/394 trang (49%) có thẻ `<title>` rỗng**, gồm cả trang Liên hệ, danh mục Pin lưu trữ, Hệ thống điện mặt trời, Bơm nước và các trang dự án. Google sẽ tự chế tiêu đề, và các trang này gần như không thể xếp hạng theo từ khóa.
2. **354/394 trang (90%) có meta description rỗng.**
3. **53 URL trong sitemap.xml trả về 404** (đèn năng lượng mặt trời, quạt, `san-pham-pin-1-*`...). Thêm vào đó, sitemap khai báo namespace sai (`https://www.sitemaps.org/...` thay vì `http://www.sitemaps.org/...`).
4. **Trang chủ rất nặng và chậm.** Bản desktop tải **24,8 MB** với 148 request. Ảnh sản phẩm tên `.png.webp` nhưng thực chất là PNG, khoảng 500 KB mỗi ảnh. Ảnh banner chính nặng 1,7 MB và lại gắn `loading="lazy"`. Đo lab trên mobile mạng chậm: LCP khoảng 33,6 giây.
5. **Trang chủ hiển thị ghi chú nội bộ cho khách xem:** dòng "(Đánh mạnh vào khách B2B/Nông nghiệp)" nằm ngay dưới ô "50+ Doanh nghiệp & Trang trại tin dùng". Đây là lỗi uy tín, nên gỡ ngay hôm nay.

### 5 việc làm nhanh có hiệu quả cao

1. Bật **fallback tiêu đề** trong CMS: nếu ô SEO title trống thì dùng tên trang + " | CB Energy". Một thay đổi code sửa được 195 trang.
2. Tương tự cho meta description: nếu trống thì lấy khoảng 150 ký tự đầu của mô tả hoặc nội dung.
3. Gỡ 53 URL 404 khỏi sitemap. Nếu sản phẩm đã đổi URL thì đặt redirect 301; sửa namespace; thêm dòng `Sitemap: https://cbenergy.vn/sitemap.xml` vào robots.txt.
4. Bỏ `loading="lazy"` ở ảnh banner đầu trang, thêm `fetchpriority="high"`, và nén lại ảnh banner xuống dưới 200 KB.
5. Sửa schema Organization: `addressLocality` đang là "Ho Chi Minh" trong khi địa chỉ thật ở Xã Đức Linh, Lâm Đồng; nên chuyển sang `LocalBusiness`.

---

## 1. Technical SEO (55/100)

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

## 2. Chất lượng nội dung / E-E-A-T (55/100)

**Điểm tốt**
- Không có trang mỏng: tất cả trang đều trên 300 chữ, trung vị 2.135 chữ.
- Có trải nghiệm thật: trạm kỹ thuật tại Hòa Hội và Đức Linh, cam kết có mặt sau 2–4 giờ, dự án theo loại (hộ gia đình, doanh nghiệp, nhà xưởng, lưu trữ), thương hiệu phân phối cụ thể.
- Có 13 bài blog đúng chủ đề người dùng tìm (chi phí lắp, cách tính công suất, hòa lưới vs hybrid).

**Vấn đề**

| Mức độ | Vấn đề | Chi tiết |
|---|---|---|
| Critical | Ghi chú nội bộ lộ ra trang chủ | "(Đánh mạnh vào khách B2B/Nông nghiệp)" |
| High | Bài blog không có tác giả, ngày đăng, ngày cập nhật | ví dụ bài "Chi phí lắp điện năng lượng mặt trời hết bao nhiêu tiền?" |
| High | Bài "chi phí bao nhiêu" không đưa ra con số cụ thể | 0 bảng giá, không có đơn giá/kWp; chữ "triệu" chỉ xuất hiện 2 lần. Đây đúng là thông tin người tìm từ khóa này cần, và đối thủ có bảng giá sẽ thắng |
| Medium | Thông điệp chính nằm trong ảnh | chữ "Giải pháp điện mặt trời trọn gói – CB ENERGY" trên banner là ảnh, Google không đọc được |
| Medium | Con số uy tín chưa có bằng chứng | "5000+", "50+", "300+" không kèm dự án, ảnh hay giấy tờ đối chiếu |
| Low | Mối quan hệ thương hiệu "Solar An Vui" và "CB Energy" dễ gây nhầm | được nhắc 11 lần trên trang chủ; nên gom về một trang giải thích rõ |

## 3. On-page SEO (30/100)

| Mức độ | Vấn đề | Số liệu |
|---|---|---|
| Critical | `<title>` rỗng | 195/394 trang (Liên hệ, các danh mục, dự án, combo, nhiều sản phẩm) |
| Critical | Meta description rỗng | 354/394 trang |
| High | H1 trang chủ là "CB Energy Technology" | không chứa từ khóa "điện mặt trời Đức Linh" mà title đang nhắm |
| High | Trang chủ không có H2 | toàn bộ cấu trúc dùng H3; 215/394 trang không có H2 |
| Medium | Title trùng lặp | "Tấm Pin & Thiết Bị Điện Mặt Trời – Inverter, Pin Lưu Trữ" dùng cho 9 trang (các trang phân trang) |
| Medium | 16 trang có 2 thẻ H1 | `/du-toan-kinh-phi`, `/giai-phap-dien-mat-troi-ho-gia-dinh`, `/solar-an-vui-duc-linh`... |
| Low | 20 title dài hơn 65 ký tự | |
| Low | `twitter:site` chứa địa chỉ email | phải là @handle hoặc bỏ |

## 4. Schema / dữ liệu có cấu trúc (30/100)

**Hiện có:** Organization + BreadcrumbList trên hầu hết các trang; Product chỉ có ở **2** trang.

| Mức độ | Vấn đề | Đề xuất |
|---|---|---|
| High | Organization sai địa chỉ | `addressLocality: Ho Chi Minh`, `postalCode: 70000`, `addressCountry: "vi"` (phải là `"VN"`) trong khi địa chỉ ở Xã Đức Linh, Lâm Đồng |
| High | Không có LocalBusiness | thêm `LocalBusiness` (hoặc `HomeAndConstructionBusiness`) cho 2 cơ sở Đức Linh và Hòa Hội, kèm `telephone: +84787272772`, `geo`, `openingHours`, `areaServed` |
| High | Gần 200 sản phẩm không có Product schema | sinh tự động `Product` + `Offer` (hoặc chỉ `Product` + `brand` nếu không công khai giá) |
| Medium | Bài blog không có Article/BlogPosting | thêm `author`, `datePublished`, `dateModified` |
| Low | `sameAs` thiếu Zalo OA, YouTube, Google Business Profile | |

## 5. Hiệu năng (15/100)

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

## 6. Hình ảnh (45/100)

- Alt text tốt: chỉ 8/7.202 ảnh thiếu alt. Ảnh thiếu alt duy nhất trên trang chủ chính là banner LCP.
- 23 ảnh trên trang chủ không khai báo width/height (gây CLS).
- Cần chuyển hẳn sang WebP/AVIF thật, nén lossy chất lượng khoảng 75–80, và resize đúng kích thước hiển thị (ảnh 800×800 đang hiển thị dạng thẻ nhỏ).

## 7. Sẵn sàng cho tìm kiếm AI (50/100)

**Điểm tốt:** server-side render; không chặn bot AI; 404 chuẩn; có header `Vary`.

**Cần làm**
- Nội dung chưa dễ trích dẫn: thiếu đoạn trả lời trực tiếp, thiếu bảng số liệu (giá/kWp, thời gian hoàn vốn theo quy mô), thiếu FAQ.
- Chưa có `llms.txt` (không bắt buộc; Google không dùng, nhưng một số công cụ AI có đọc).
- Tín hiệu thương hiệu: `sameAs` mới có Facebook và TikTok; nên bổ sung Google Business Profile và Zalo OA để AI nhận diện cùng một thực thể.

---

## Giới hạn của lần audit này

- Chưa có dữ liệu Google Search Console, GA4 hay CrUX (chưa cấu hình API key Google), nên không đánh giá được lưu lượng, từ khóa đang xếp hạng hay tình trạng index thực tế.
- Chưa phân tích backlink (chưa có API Moz/Bing).
- Chưa kiểm tra Google Business Profile.
- Số liệu hiệu năng là đo lab, chạy một lần.

Chi tiết từng hạng mục: thư mục `findings/`. Kế hoạch hành động: `ACTION-PLAN.md`.
