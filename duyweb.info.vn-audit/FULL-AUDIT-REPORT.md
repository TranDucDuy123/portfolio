# Audit SEO duyweb.info.vn

Ngày audit: 09/11/2026
Nguồn dữ liệu: quét 44 URL (sitemap + vài trang menu) đọc HTML gốc như bot thấy; Google Search Console 90 ngày (07/08–06/11/2026); gợi ý tìm kiếm Google (tiếng Việt, VN); đo tải trang bằng trình duyệt. PageSpeed Insights hết hạn mức miễn phí trong ngày nên chưa có điểm Lighthouse; chưa có dữ liệu Core Web Vitals thực tế (CrUX) vì site còn ít lượt truy cập.

## Tóm tắt

**Điểm sức khoẻ SEO: 55/100**
**Loại site:** dịch vụ chuyên môn cá nhân (web, SEO, marketing đa kênh cho chủ doanh nghiệp nhỏ), có thư viện kiến thức. React SPA trên Vercel; bài viết có HTML sinh sẵn từ 08/11/2026.

| Hạng mục | Trọng số | Điểm |
|---|---|---|
| Kỹ thuật | 22% | 45 |
| Chất lượng nội dung | 23% | 55 |
| On-page | 20% | 50 |
| Schema | 10% | 70 |
| Hiệu năng | 10% | 70 |
| Sẵn sàng cho AI search | 10% | 45 |
| Hình ảnh | 5% | 75 |

**Search Console (90 ngày):** 25 lượt nhấp, 222 lượt hiển thị, vị trí trung bình 15,3. **Chỉ 7 trang được lập chỉ mục**, 4 trang bị loại (3 chuyển hướng, 1 lỗi 404); hơn 30 trang trong sitemap Google chưa xử lý. Truy vấn có hiển thị gần như chỉ là tên thương hiệu ("duy anh web", "đức duy computer"…) và "hosting doanh nghiệp" ở vị trí 90+. **Chưa bài viết nào có lượt hiển thị**: site chưa xếp hạng cho nỗi lo nào của chủ doanh nghiệp.

### 5 vấn đề nghiêm trọng nhất
1. **21 trang trả về HTML trang chủ, canonical trỏ về trang chủ** (/services, /about, /bao-gia, /solutions/*, /case-study/*, /projects, /resources, /videos, /connect…). Google coi là bản sao trang chủ. Trang chủ cũng không có H1, chữ, link trong HTML gốc.
2. **Link không tồn tại vẫn trả 200** (soft 404). Link cũ `/chien-luoc/tu-van-hosting.html` vẫn có lượt hiển thị.
3. **Mới 7/42 trang được lập chỉ mục.**
4. **12 tiêu đề bài dài 64–100 ký tự**, bị Google cắt.
5. **Tên thương hiệu chưa thống nhất**: logo "Duy Web", tiêu đề và schema "Đức Duy Web".

### 5 việc nhanh, hiệu quả cao
1. Mở rộng plugin `staticPages` cho 21 trang còn lại (khoảng 1 buổi).
2. 404 thật cho link lạ, 301 link cũ (1–2 giờ).
3. Rút gọn tiêu đề, bỏ đuôi thương hiệu khi tiêu đề > 50 ký tự (1 giờ).
4. Yêu cầu lập chỉ mục khoảng 10 trang quan trọng mỗi ngày.
5. Thêm `llms.txt`, header bảo mật (30 phút).

## Kỹ thuật (45)
**Tốt:** HTTPS + HSTS; http, www về `https://duyweb.info.vn/`; robots cho phép tất cả, có sitemap; sitemap 42 link, Google đọc thành công; 23 trang bài, danh sách có HTML sinh sẵn đúng canonical; phản hồi 33–350ms.

| Vấn đề | Mức | Bằng chứng | Sửa |
|---|---|---|---|
| 21 trang chung HTML trang chủ | Nghiêm trọng | Cùng title, canonical `/`, h1=0, 0 chữ | Sinh HTML riêng mọi route trong `App.tsx` |
| Soft 404 | Nghiêm trọng | `/khong-ton-tai-abc`, `/llms.txt` trả 200 HTML | Rewrite chỉ route có thật, trang 404 noindex |
| Link cũ trên Google | Cao | `/chien-luoc/tu-van-hosting.html` 9 hiển thị | 301 trong `vercel.json` |
| www chuyển hướng 307 | Thấp | Tạm thời | Đặt vĩnh viễn trong Vercel Domains |
| Thiếu header bảo mật | Thấp | Chỉ HSTS | Thêm X-Content-Type-Options, Referrer-Policy, Permissions-Policy, frame-ancestors |

## Nội dung (55)
**Tốt:** 18 bài + 2 cẩm nang dài có FAQ; giọng dễ hiểu, đúng tệp; bài tên miền có nguồn và kinh nghiệm thật.

| Vấn đề | Mức | Chi tiết |
|---|---|---|
| Không phủ nỗi lo chính | Cao | Chưa có bài về chi phí quảng cáo, quảng cáo không hiệu quả, AI, bắt đầu marketing online, ngân sách |
| Bài Cafe Số mỏng | Trung bình | 10/12 bài 420–540 chữ, định nghĩa chung |
| Hứa hẹn quá đà | Trung bình | "Top Google Maps 30 ngày", "nhân đôi doanh số", "luật chơi ngầm… xương máu" |
| E-E-A-T yếu | Trung bình | Không ghi tác giả, /about là SPA, chưa có dự án thật kèm kết quả |

## On-page (50)
- 21 trang trùng một tiêu đề.
- 12 bài tiêu đề > 60 ký tự (dài nhất 100).
- Mô tả: /blog 99 ký tự, 5 bài Cafe Số 93–119; trang chủ 170, cẩm nang affiliate 190.
- 17 bài cũ dùng `###` làm mục lớn, bỏ qua H2.
- 2 cẩm nang chỉ có 2 link nội bộ trong HTML; trang chủ 0 link.

## Schema (70)
**Có:** ProfessionalService, WebSite, BlogPosting, BreadcrumbList, CollectionPage, FAQPage, logo.
**Thiếu:** Person đầy đủ cho Đức Duy; Service + Offer cho /services, /bao-gia; địa chỉ ghi chung "Quận 1"; tên thực thể lệch logo.

## Hiệu năng (70)
Máy tính, mạng nhanh: TTFB 96ms, LCP 0,83s, CLS 0,001, 163 KB.
Rủi ro điện thoại: một gói JS 745 KB (216 KB nén) cho mọi trang; màn chào lần đầu che nội dung ít nhất 1,6 giây.
Nên: tách code theo trang (`React.lazy`), cân nhắc rút màn chào lần đầu.

## AI search (45)
**Tốt:** robots mở; bài có HTML sẵn, mục rõ, bảng so sánh.
**Thiếu:** `llms.txt`; trang dịch vụ, giới thiệu, báo giá phải chạy JS; tên thương hiệu lệch; ít số liệu gốc; ít hiện diện ngoài site.

## Hình ảnh (75)
Ảnh bìa có kích thước, nén ~160 KB. 1 ảnh thiếu alt. Ảnh dự án nằm trong SPA nên Google Images không thấy.
