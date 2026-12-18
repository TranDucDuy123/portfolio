# Kế hoạch SEO: solaranvui.vn

Điểm hiện tại: **48/100**. File đi kèm:
- [de-xuat-title-mo-ta.csv](de-xuat-title-mo-ta.csv): tiêu đề và mô tả cho 314 trang.
- [de-xuat-301.csv](de-xuat-301.csv): 118 link chết, mỗi link ghi cách xử lý.
- [schema-solaranvui.html](schema-solaranvui.html): schema Organization và 3 chi nhánh.

## Tuần 1: thông tin sai và lỗi nặng

| # | Việc | Ở đâu (Nasani) | Xong khi |
|---|---|---|---|
| 1 | Đổi câu "hoàn vốn nhanh dưới 4 năm… 25 năm" thành: "Tính sản lượng và thời gian hoàn vốn theo hóa đơn điện thực tế của bạn, kèm dự toán chi tiết trước khi lắp." | Banner + đoạn giới thiệu trang chủ | Tìm "dưới 4 năm" trên web ra 0 kết quả |
| 2 | Gỡ các bài tư vấn ("Tiền điện 3–4 triệu…", "Tiền điện 4–5 triệu…", "Dự Án Điện Mặt Trời Có Lưu Trữ") khỏi danh mục Dự án, chuyển về Blog | Quản lý bài viết | Khối Dự án trang chủ không còn "2018 · 100kWp · 123kp" |
| 3 | Điền năm thi công, công suất, sản lượng thật cho các dự án thật; trường nào chưa có thì ẩn nhãn | Bài dự án | Không còn nhãn trống |
| 4 | SSL cho cbenergy.vn; 301 thẳng về `https://solaranvui.vn/` giữ nguyên đường dẫn | Hosting/DNS tên miền cũ | `https://cbenergy.vn/lien-he` → 301 một bước tới `https://solaranvui.vn/lien-he` |
| 5 | Thay schema Organization bằng [schema-solaranvui.html](schema-solaranvui.html) sau khi điền các chỗ cần xác nhận | Cấu hình › mã chèn head | Rich Results Test không lỗi, địa chỉ đúng |
| 6 | Ẩn bộ đếm truy cập ở chân trang | Giao diện | |

## Tuần 2: tiêu đề, mô tả, link chết

| # | Việc | Xong khi |
|---|---|---|
| 7 | Nhập 161 tiêu đề và 314 mô tả theo CSV. Làm 13 trang viết tay trước (liên hệ, danh mục tổng, gói hộ gia đình). Nếu Nasani có cách nhập hàng loạt thì dùng, không thì làm tay theo thứ tự ưu tiên | Crawl lại thấy 0 title rỗng |
| 8 | Nhờ Nasani bật mặc định: title trống thì lấy `{H1} \| Solar An Vui`, description trống thì lấy 155 ký tự đầu nội dung | Trang mới tạo không còn rỗng |
| 9 | Tạo 79 chuyển hướng 301 theo CSV (Công cụ SEO › Điều hướng link); 9 link `san-pham-pin-1*` tạm trỏ về /san-pham | Các link cũ trả 301 |
| 10 | Gỡ 30 mục MỚI đang ẩn khỏi sitemap (hoặc nhờ Nasani cho sitemap bỏ qua mục ẩn) | Mọi URL trong sitemap trả 200 |
| 11 | Sitemap: sửa namespace về `http://www.sitemaps.org/schemas/sitemap/0.9`; robots.txt thêm `Sitemap: https://solaranvui.vn/sitemap.xml` | Search Console đọc sitemap không lỗi |
| 12 | Sửa tên 3 sản phẩm Canadian (615/710/715W) và sản phẩm AE `2mk-38` | Mỗi sản phẩm một tên đúng công suất |

## Tuần 3–4: trang chủ và thương hiệu

| # | Việc | Xong khi |
|---|---|---|
| 13 | H1 trang chủ: "Lắp Điện Mặt Trời Trọn Gói – Solar An Vui"; đổi 6–8 tiêu đề khối chính từ H3 sang H2 (Giải pháp, Sản phẩm, Dự án, Quy trình, Blog) | 1 H1 có từ khoá, có H2 |
| 14 | Tiêu đề trang chủ bao cả 3 khu vực: "Lắp Điện Mặt Trời Trọn Gói Đức Linh, TP.HCM, Vũng Tàu" (giữ Đức Linh đứng đầu nếu đó là khu vực chính) | |
| 15 | Thống nhất tên hiển thị "Solar An Vui"; trang Giới thiệu đổi tiêu đề và H1, có 1 câu nói rõ quan hệ với CB Energy | og:site_name = "Solar An Vui" |
| 16 | Banner: ảnh công trình thật < 250 KB; nén 4 ảnh tấm pin trang chủ; chỉ nạp 1 bộ Font Awesome | Trang chủ < 2,5 MB, LCP < 2,5 s |
| 17 | Mỗi trang chỉ 1 H1 (16 trang đang nhiều H1) | |

## Tháng 2: nội dung

| # | Việc | Xong khi |
|---|---|---|
| 18 | Viết đoạn giới thiệu 150–300 chữ cho 20 danh mục ưu tiên (xem báo cáo mục 4) | Mỗi danh mục có đoạn riêng, có link sang bài tư vấn và dự án liên quan |
| 19 | Viết lần lượt 30 mục MỚI theo cây danh mục, mỗi tuần 2–3 mục; viết xong mục nào bật mục đó | |
| 20 | Xin quyền Search Console: khai báo đổi tên miền, gửi sitemap, theo dõi truy vấn | Có báo cáo từ khoá hằng tháng |
