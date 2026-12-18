# Kế hoạch sửa: hoatuoiangel.com

Điểm hiện tại: **52/100**. Mỗi việc có cột "Xong khi" để tự kiểm tra.

## Tuần 1: sửa ngay (ảnh hưởng uy tín và đơn hàng)

| # | Việc | Công sức | Xong khi |
|---|---|---|---|
| 1 | Đổi tên site trong cấu hình CMS từ "Hoa Tươi Angel - Nhi Web 0582611569" thành "Hoa Tươi Angel" | 15 phút | Tìm "Nhi Web" trong mã nguồn trang chủ ra 0 kết quả |
| 2 | Thêm nút **Gọi ngay** (`tel:0777990286`) vào cụm nút nổi, đặt trên cùng; bỏ nút Facebook (fanpage) khỏi cụm này | 30 phút | Trên mobile bấm được gọi từ mọi trang |
| 3 | Ẩn "Có X người đang xem", "Lượt mua", "Lượt xem" trên trang sản phẩm | 15 phút | Trang sản phẩm không còn các dòng này |
| 4 | Tắt popup "… vừa mua". Nếu muốn giữ thì chỉ dùng đơn thật ở TP.HCM và không cho che nút liên hệ | 15 phút | Popup không còn che Zalo/Messenger |
| 5 | Schema sản phẩm: bỏ review "Quản trị viên"; sửa `offerCount` về 1 | 1 giờ | Rich Results Test không báo lỗi, không còn review tự viết |
| 6 | Biến 3 hotline ở đầu và chân trang thành link bấm gọi | 15 phút | Có link `tel:` trong HTML |

## Tuần 2–3: SEO trên trang

| # | Việc | Công sức | Xong khi |
|---|---|---|---|
| 7 | H1 trang chủ: "Shop Hoa Tươi Angel – Giao Hoa Nhanh 2H Tại TP.HCM"; đổi tiêu đề các khối (Mẫu hoa mới, Bán chạy, Tin tức) thành H2 | 1 giờ | Trang chủ có 1 H1 chứa "hoa tươi TP.HCM" và có các H2 |
| 8 | Viết tiêu đề và mô tả riêng cho 10 danh mục chính, ví dụ "Hoa Sinh Nhật Đẹp Giao Nhanh 2H TP.HCM \| Hoa Tươi Angel" | 0,5 ngày | 10 danh mục có tiêu đề 50–60 ký tự và mô tả riêng |
| 9 | Cài mặc định trong CMS: danh mục không có mô tả SEO thì lấy đoạn đầu phần giới thiệu danh mục, không lấy mô tả trang chủ | 1–2 giờ | 0 danh mục trùng mô tả với trang chủ (hiện 57) |
| 10 | Mô tả SEO sản phẩm: lọc bỏ HTML và khối địa chỉ/hotline, giữ ~150 ký tự | 1–2 giờ | Mô tả không còn `&aacute;`, `&nbsp;` |
| 11 | Trang sản phẩm chỉ giữ 1 H1 (tên sản phẩm); "Chính sách chung" và tiêu đề bài đổi thành H2 | 1 giờ | Mỗi sản phẩm có đúng 1 H1 |
| 12 | Thêm 4 dòng ngay dưới giá sản phẩm: giao 2H nội thành, phí ship theo quận, gửi ảnh trước khi giao, ghi thiệp/băng rôn miễn phí | 1 giờ | Hiện trên mọi trang sản phẩm |

## Tuần 3–4: tốc độ và giao diện mobile

| # | Việc | Xong khi |
|---|---|---|
| 13 | Font Awesome: chỉ nạp 1 kiểu (solid) hoặc thay bằng icon SVG | Trang chủ < 2,5 MB |
| 14 | Chỉ nạp reCAPTCHA khi khách bấm vào form | Không còn file recaptcha khi mới vào trang |
| 15 | Bỏ `loading="lazy"` ở logo và banner đầu, thêm `fetchpriority="high"` cho banner | LCP desktop < 2,5 s |
| 16 | Bật cache trang trên LiteSpeed (LSCache) hoặc kiểm tra lại gói hosting | TTFB < 0,8 s |
| 17 | Mobile: thu 4 ô cam kết thành 1 hàng icon nhỏ (hoặc 2×2), để mẫu hoa hiện ngay màn hình đầu | Thấy sản phẩm khi chưa cuộn |
| 18 | Dọn chân trang: bỏ "Hỗ trợ trả góp", "Tài khoản", đăng ký nhận tin; sửa © 2025 → năm hiện tại | |

## Tháng 2: đo lường và nội dung

| # | Việc | Xong khi |
|---|---|---|
| 19 | Gắn sự kiện GA4 cho bấm Gọi, Zalo, Messenger, Mua ngay | Thấy sự kiện trong GA4 → Báo cáo → Sự kiện |
| 20 | Nếu chạy quảng cáo: cài Meta Pixel / Google Ads tag, lấy chính các sự kiện trên làm chuyển đổi | Trình quản lý quảng cáo nhận sự kiện |
| 21 | Xin quyền Search Console + GA4 để đo từ khoá và đơn thật, lập báo cáo tháng | Có số lượt bấm và từ khoá top 10 |
| 22 | Rà 27 danh mục "99 mẫu…": gộp hoặc chuyển 301 về danh mục chính nếu cùng từ khoá | Mỗi từ khoá chỉ có 1 trang nhắm tới |
| 23 | Sitemap: gỡ `/trang-chu`; `lastmod` lấy ngày sửa thật | |
| 24 | Đưa thêm nhận xét khách (kèm ảnh khách nhận hoa) vào trang danh mục và sản phẩm, không chỉ trang chủ | |
| 25 | Gộp 13 bài "hoa chia buồn quận 3 / chùa Vĩnh Nghiêm" thành 1–2 trang mạnh, chuyển 301 các bài còn lại; xoá 2 cặp bài trùng tiêu đề | Mỗi từ khoá chỉ còn 1 trang |
| 26 | Thêm khối nút Zalo + Gọi cuối mỗi bài viết (hiện chỉ 14/167 bài có) | 167/167 bài có nút |
| 27 | Sửa link icon thanh trên: YouTube (`href=""`), Zalo (`href="0777990286"` → `https://zalo.me/0777990286`) | Bấm icon mở đúng trang |
| 28 | Nhờ bên hosting/bên làm web xem log lỗi PHP `unserialize()` / `foreach()`; trang lỗi phải trả mã 500 chứ không phải 200 | Tải liên tục 167 bài không còn trang lỗi |
| 29 | Kế hoạch bài: tăng nhóm sinh nhật và doanh nghiệp, chuẩn bị bài cho Valentine, 8/3, 20/10, 20/11 trước 4–6 tuần; đăng đều 1–2 bài/tuần thay vì dồn 8 bài/ngày | |
| 30 | Nhúng đánh giá Google Maps (5.0 sao, 173 lượt) lên trang chủ và trang sản phẩm thay cho số liệu giả | Có khối đánh giá Google trên web |
