# Kế hoạch hành động SEO: cbenergy.vn

Điểm hiện tại: **42/100**. Mỗi việc có ghi cách kiểm tra là đã làm xong.

## Critical: làm ngay trong tuần 1

| # | Việc | Công sức | Kiểm tra xong khi |
|---|---|---|---|
| 1 | Gỡ dòng "(Đánh mạnh vào khách B2B/Nông nghiệp)" khỏi trang chủ | 5 phút | Tìm cụm này trong mã nguồn trang chủ không còn kết quả |
| 2 | Thêm fallback `<title>` trong template CMS: nếu ô SEO title trống thì dùng `{Tên trang} \| CB Energy` | 1–2 giờ | Crawl lại thấy 0 trang có title rỗng (hiện tại 195) |
| 3 | Thêm fallback meta description: lấy ~150 ký tự đầu của mô tả hoặc nội dung | 1–2 giờ | 0 trang có description rỗng (hiện tại 354) |
| 4 | Sitemap: gỡ 53 URL 404 (hoặc redirect 301 sang sản phẩm thay thế), sửa namespace về `http://www.sitemaps.org/schemas/sitemap/0.9`, thêm `Sitemap:` vào robots.txt | 2 giờ | Mọi URL trong sitemap trả 200; Search Console đọc sitemap không báo lỗi |
| 5 | Sửa link hỏng: link địa chỉ `/Bình Thuận ( Lâm Đồng mới )...`, `/dien-mat-troi-co-luu-tru`, `/giai-phap`, `/bien-tan-hybrid-ap-cao` | 1 giờ | Crawl lại không còn link nội bộ trỏ tới 404 |

## High: tuần 2–3

| # | Việc | Công sức | Kiểm tra xong khi |
|---|---|---|---|
| 6 | Ảnh banner: bỏ `loading="lazy"`, thêm `fetchpriority="high"` và alt; nén xuống < 200 KB, có bản mobile riêng | 1 giờ | LCP lab desktop < 2,5 s |
| 7 | Ảnh sản phẩm: chuyển sang WebP/AVIF thật (đang là PNG đặt tên .webp), resize đúng khung hiển thị | 0,5–1 ngày | Trang chủ < 3 MB; ảnh trả `Content-Type: image/webp` |
| 8 | Thêm width/height cho 23 ảnh thiếu; tìm phần tử gây CLS 0,70 trên desktop (slider/counter) | 2–4 giờ | CLS < 0,1 |
| 9 | Trang chủ: đổi H1 thành câu có từ khóa (ví dụ "Lắp Đặt Điện Mặt Trời Trọn Gói Tại Đức Linh – CB Energy"); đổi các tiêu đề section chính từ H3 sang H2 | 1 giờ | 1 H1 chứa "điện mặt trời"; có H2 |
| 10 | Viết title và description thủ công cho 20 trang quan trọng nhất: Trang chủ, Lắp đặt trọn gói, Dự toán kinh phí, Solar Pump, các danh mục Pin lưu trữ, Biến tần, Tấm pin, Liên hệ | 0,5 ngày | Mỗi trang có title 50–60 ký tự và description riêng |
| 11 | Schema: sửa Organization (địa phương, `addressCountry: "VN"`); thêm `LocalBusiness` cho 2 cơ sở Đức Linh và Hòa Hội | 2 giờ | Rich Results Test không báo lỗi |
| 12 | Sinh Product schema tự động cho mọi trang sản phẩm (name, image, brand, sku/model, offers nếu công khai giá) | 0,5 ngày | Search Console xuất hiện mục "Đoạn trích sản phẩm" |

## Medium: tháng 2

| # | Việc | Kiểm tra xong khi |
|---|---|---|
| 13 | Bài blog: thêm tác giả (kỹ sư CB Energy, kèm kinh nghiệm), ngày đăng/cập nhật, schema BlogPosting | Mỗi bài có byline và ngày |
| 14 | Viết lại bài "Chi phí lắp điện năng lượng mặt trời hết bao nhiêu tiền?" với bảng giá theo quy mô (3/5/10/15 kWp, hòa lưới và hybrid), thời gian hoàn vốn, và 1–2 dự án thật tại Đức Linh làm ví dụ | Bài có bảng giá và đoạn trả lời trực tiếp 40–60 chữ ở đầu bài |
| 15 | Đưa thông điệp banner ra HTML thật (không chỉ nằm trong ảnh) | Đọc được chữ khi tắt hiển thị ảnh |
| 16 | Trang phân trang `?page=N`: canonical tự trỏ về chính nó (không trỏ về trang 1) | Canonical trang 2 là `/san-pham?page=2` |
| 17 | Mỗi con số 5000+/50+/300+ gắn link tới trang dự án tương ứng, có ảnh và địa điểm | |
| 18 | Tạo trang dịch vụ theo địa phương có nội dung riêng: Đức Linh, Tánh Linh, Hòa Hội/Xuyên Mộc, Bà Rịa | Mỗi trang có dự án thật trong khu vực |
| 19 | Sửa header cache HTML mâu thuẫn; trả 301 cho URL có `/` cuối thay vì 403 | |

## Low: backlog

- Thêm `llms.txt`; bổ sung `sameAs` (Google Business Profile, Zalo OA, YouTube).
- Sửa `twitter:site` (đang là email).
- Trì hoãn tải reCAPTCHA tới khi người dùng mở form.
- Gom các file CSS và giảm số phần tử DOM của trang chủ (đang hơn 3.200).

## Theo dõi

- Kết nối Google Search Console và cấu hình API key PageSpeed để có số liệu thật (CrUX, tình trạng index, truy vấn).
- Crawl lại sau khi làm xong nhóm Critical để xác nhận điểm on-page tăng.
