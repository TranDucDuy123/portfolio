# Đánh giá thông tin và SEO: solaranvui.vn

**Ngày kiểm tra:** 17/12/2026
**Cách làm:** crawl toàn bộ 477 URL trong sitemap; mở trang chủ trên trình duyệt để đo tốc độ; đối chiếu thông tin trên web với hồ sơ khách (`C:\Content\CBEnergy\00-dinh-huong.md`) và cây danh mục đã chốt (`cay-danh-muc.md`); so với lần audit cbenergy.vn ngày 06/11/2026.
**Giới hạn:** Google chặn tìm kiếm tự động (CAPTCHA) nên chưa kiểm tra được thứ hạng. Chưa có quyền xem Search Console/GA4. PageSpeed API hết lượt; tốc độ đo trên trình duyệt desktop, mạng nhanh.

---

## Kết luận nhanh

### Điểm SEO: **48/100** (06/11 là 42/100)

| Hạng mục | 06/11 (cbenergy.vn) | 17/12 (solaranvui.vn) |
|---|---|---|
| Kỹ thuật | 55 | 50: chuyển tên miền chưa xong, 118 link chết trong sitemap |
| Thông tin doanh nghiệp | – | 45: có cam kết chưa căn cứ, khối dự án dùng số liệu mẫu, schema sai địa chỉ |
| On-page | 30 | 35: trang chủ, giới thiệu, lắp đặt đã có tiêu đề tốt; 159 trang vẫn trống tiêu đề |
| Nội dung | 55 | 55: bài viết và sản phẩm khá; 158 danh mục gần như không có nội dung riêng |
| Schema | 30 | 40: đã có Product, NewsArticle, Breadcrumb; Organization vẫn sai |
| Tốc độ | 15 | 45: TTFB 0,43 s (tốt); LCP 4,6 s; trang chủ 4,9 MB |

**Đã sửa từ lần trước:** gỡ dòng ghi chú nội bộ "(Đánh mạnh vào khách B2B/Nông nghiệp)", có nút gọi `tel:` và Zalo, tiêu đề các trang chính viết lại có từ khoá, phản hồi máy chủ nhanh hơn nhiều.

**Chưa sửa:** tiêu đề và mô tả rỗng, link 404 trong sitemap, namespace sitemap sai, thiếu dòng `Sitemap:` trong robots.txt, schema Organization sai địa chỉ, trang chủ không có H2.

---

## 1. Thông tin doanh nghiệp trên web

### Sai hoặc chưa có căn cứ (sửa ngay)

| # | Vấn đề | Ở đâu | Vì sao cần sửa |
|---|---|---|---|
| 1 | **"Hoàn vốn nhanh dưới 4 năm"** | Banner trang chủ và đoạn giới thiệu ("Cam kết… hoàn vốn nhanh dưới 4 năm… đồng hành 25 năm") | Hồ sơ khách ghi rõ không đăng khi chưa có căn cứ. Đây là cam kết tài chính; khách có thể đòi khi không đạt |
| 2 | **Khối "Dự án" trên trang chủ hiện số liệu mẫu** | Các thẻ "Tiền điện 3–4 triệu…", "Tiền điện 4–5 triệu…", "Dự án Điện Mặt Trời Có Lưu Trữ" ghi "Năm thi công 2018 · Công suất 100kWp · Sản lượng/năm 123kp" | Rõ ràng là dữ liệu điền thử. Các bài này là bài tư vấn chứ không phải dự án, nhưng lại nằm trong danh mục Dự án |
| 3 | Các thẻ dự án thật để trống "Năm thi công" và "Sản lượng/năm" | Dự án Đức Tài, Võ Xu, Nhà xe Út Vàng, Thủ Đức… | Đây là dự án thật, nên đây là bằng chứng mạnh nhất của web. Đang hiện nhãn mà không có số |
| 4 | Bốn ô thống kê "KWp đã lắp đặt / Doanh nghiệp tin dùng / Dự án đã triển khai / Tỉnh thành phủ sóng" | Trang chủ | Cần khách xác nhận con số; chưa có căn cứ thì bỏ |
| 5 | Schema Organization sai | `streetAddress` = "Bình Thuận ( Lâm Đồng mới ) : Số 3…", `addressLocality` = "Ho Chi Minh", `addressCountry` = "vi" | Google đọc ra địa chỉ ở TP.HCM, mã quốc gia sai; ảnh hưởng tìm kiếm địa phương. Đã soạn bản sửa |
| 6 | TikTok trong `sameAs` là `@vochongbanmangchua` | Schema | Cần xác nhận đây có phải kênh chính thức của Solar An Vui |
| 7 | Bộ đếm truy cập công khai ở chân trang | "Đang online: 2 · Ngày: 253 · Tổng truy cập: 17098" | Không giúp gì cho khách; có thể khiến web trông vắng. Nên ẩn |
| 8 | Sản phẩm sai tên | `/tam-pin-ae-580wp-2mk-38` có H1 "PIN-NANG-LUONG-AE SOLAR- 630W-2 MAT KINH" (slug ghi 580Wp); 3 sản phẩm Canadian 615W/710W/715W cùng tiêu đề "715W" | Khách và Google hiểu sai sản phẩm |

### Thương hiệu: nên thống nhất "Solar An Vui"

- Trang chủ có 18 lần "CB Energy" và 17 lần "Solar An Vui". H1 trang chủ, tên site trong og:site_name và schema là "Solar An Vui - CB Energy Technology". Trang Giới thiệu thì ghi tiêu đề và H1 là "CB Energy".
- Đề xuất: **tên hiển thị là Solar An Vui**. "CB Energy" chỉ xuất hiện ở phần pháp nhân (công ty, MST) và một câu "Solar An Vui là thương hiệu của CB Energy Technology". Schema mới đã làm theo cách này.

### Tên miền cũ cbenergy.vn: chuyển hướng chưa xong

- `http://cbenergy.vn/...` chuyển 301 đúng đường dẫn sang solaranvui.vn, nhưng phải đi vòng qua `http://www.solaranvui.vn/` rồi mới tới `https://solaranvui.vn/` (2 bước).
- **`https://cbenergy.vn` báo lỗi chứng chỉ** (chứng chỉ không đúng tên miền). Google đã lưu các trang cbenergy.vn ở dạng https, nên khách bấm từ Google sẽ thấy cảnh báo bảo mật và Google không chuyển được sức mạnh của tên miền cũ sang tên miền mới.
- Cần: cấp SSL cho cbenergy.vn (Let's Encrypt trên hosting) và cho 301 thẳng về `https://solaranvui.vn/<cùng đường dẫn>`. Sau đó khai báo "Thay đổi địa chỉ" trong Search Console.

### Điểm tốt

- Có đủ pháp nhân, MST, 3 địa chỉ ở chân trang; hotline và Zalo bấm được; có trang chính sách đầy đủ.
- Có dự án thật kèm địa danh cụ thể (Đức Tài, Võ Xu, Phan Thiết, Thủ Đức, Củ Chi, An Phú).
- Bài tư vấn đúng nhu cầu tìm kiếm: "Tiền điện 3–4 triệu nên lắp bao nhiêu kWp", "Chi phí lắp điện năng lượng mặt trời", "Pin lưu trữ 5kWh hay 10kWh".
- Trang sản phẩm mới làm (SolaX, LONGi) có schema Product đầy đủ (giá, giao hàng, đổi trả, đánh giá).

## 2. Kỹ thuật

| Mức | Vấn đề | Bằng chứng |
|---|---|---|
| Critical | 118/477 URL trong sitemap trả 404 | 79 link cũ cần 301; 30 mục MỚI đang ẩn nhưng sitemap vẫn liệt kê; 9 trang `san-pham-pin-1*` cần kiểm tra. Đã lập bảng xử lý |
| Critical | SSL tên miền cũ | xem mục 1 |
| High | Namespace sitemap sai | `xmlns="https://www.sitemaps.org/..."`, chuẩn là `http://` |
| Medium | robots.txt không có dòng `Sitemap:` | |
| Medium | `lastmod` mọi URL = giờ hiện tại; priority trang chủ = 0.1 (thấp nhất) | Google bỏ qua lastmod; priority ngược |
| Medium | 16 trang có nhiều H1 | gồm `/du-toan-kinh-phi`, các bài "Tiền điện 3–4/4–5 triệu…", `/lap-dat-dien-mat-troi-duc-linh` |

## 3. On-page

- **159 trang có thẻ `<title>` rỗng**, gồm `/lien-he`, toàn bộ danh mục sản phẩm (Tấm pin, Biến tần SolaX/Deye, Pin lưu trữ…), các gói Hòa lưới 3/5/10/20kW, Hybrid 5/10/15kW, toàn bộ nhánh Solar Pump, Quy trình, Chính sách.
- **314 trang không có meta description**, gồm `/solar-pump`, `/du-an` và gần như mọi trang sản phẩm.
- Trang chủ: H1 là "Solar An Vui - CB Energy Technology" (không có từ khoá); **0 thẻ H2**. Các tiêu đề khối đều là H3. Tiêu đề trang chủ chỉ nhắm "Điện mặt trời Đức Linh" trong khi shop có 3 điểm (Đông Thạnh, Hòa Hội, Đức Linh).
- `/bien-tan-inverter` có tiêu đề "Biến tần hybrid cao áp" nhưng nội dung là toàn bộ biến tần.

**Đã làm:** tiêu đề mới cho 161 trang và mô tả mới cho 314 trang, trong file [de-xuat-title-mo-ta.csv](de-xuat-title-mo-ta.csv). 13 trang quan trọng viết tay; phần còn lại sinh theo mẫu riêng cho từng loại (danh mục, quy trình, dự án, chính sách, biến tần, biến tần bơm, pin lưu trữ, tấm pin, cáp, combo, đèn, phụ kiện). Có sẵn cột độ dài. Tiêu đề ≤ 60 ký tự, mô tả khoảng 110–160 ký tự.

## 4. Nội dung

- **158 trang danh mục gần như không có nội dung riêng** (dưới 150 chữ ngoài phần khung chung). Ví dụ `/solar-pump` chỉ có 18 chữ riêng. Đây là các trang dễ lên Google nhất với từ khoá thương mại ("pin lưu trữ dyness", "solar pump 3hp", "hệ thống hòa lưới 5kw") nhưng hiện chỉ là lưới sản phẩm.
- Ưu tiên viết đoạn giới thiệu 150–300 chữ cho khoảng 20 danh mục có nhu cầu tìm kiếm lớn: Hòa lưới 5kW/10kW, Hybrid 5kW/10kW, Pin lưu trữ (tổng), Tấm pin (tổng), Biến tần (tổng), Solar Pump (tổng), Bơm nước giếng, Chọn công suất theo hóa đơn, Điện mặt trời nông nghiệp, Nhà xưởng, Bảo trì.
- Sau đó viết 30 mục MỚI đang ẩn theo cây danh mục (bảng giá theo tỉnh, trả góp, thủ tục đấu nối, vệ sinh tấm pin, ao tôm, nhà kính…). Viết xong mục nào thì bật mục đó lên.

## 5. Tốc độ (trang chủ, desktop)

| Chỉ số | Kết quả | Ngưỡng tốt |
|---|---|---|
| TTFB | 0,43 s | < 0,8 s ✓ |
| LCP | 4,6 s | < 2,5 s |
| CLS | 0,06 | < 0,1 ✓ |
| Dung lượng | 4,9 MB / 84 request | < 2,5 MB |

Nặng nhất là ảnh banner (1,24 MB, PNG đổi đuôi .webp), 4 ảnh tấm pin trên trang chủ (mỗi ảnh 0,5–0,65 MB) và 2 font Font Awesome (khoảng 0,7 MB). Ảnh banner là ảnh minh hoạ (nhà, xe điện), nên thay bằng ảnh công trình thật đã nén còn dưới 250 KB.

## 6. Việc tiếp theo cần thông tin từ khách

- Năm thi công, công suất, sản lượng thật cho các thẻ dự án.
- Bốn con số thống kê ở trang chủ, nếu muốn giữ.
- Căn cứ cho "hoàn vốn dưới 4 năm" (ví dụ một dự án có hóa đơn trước và sau). Không có thì đổi câu (xem kế hoạch).
- Giờ mở cửa, link logo, kênh TikTok chính thức (để điền schema).
- Quyền Search Console để đo thứ hạng và khai báo đổi tên miền.
