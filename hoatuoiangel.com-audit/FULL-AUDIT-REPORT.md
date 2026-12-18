# Đánh giá hiệu quả website: hoatuoiangel.com

**Ngày kiểm tra:** 11/12/2026
**Cách làm:** tải HTML trang chủ, 85 trang danh mục, 1 trang sản phẩm mẫu; đọc robots.txt và sitemap; mở trang thật trên trình duyệt (desktop và mobile 375px) để đo tốc độ và xem giao diện.
**Giới hạn:** chưa có quyền xem Google Analytics / Search Console nên chưa biết lượng truy cập, từ khoá và số đơn thật. PageSpeed API hết lượt trong ngày, số tốc độ dưới đây đo trực tiếp trên trình duyệt (mạng nhanh), máy thật của khách sẽ chậm hơn.

**Loại hình:** shop hoa tươi tại 207 Nguyễn Thượng Hiền, Q.3 (Phường Bàn Cờ), giao trong TP.HCM. Khoảng 1.120 sản phẩm, 85 danh mục, 167 bài viết.

---

## Kết luận nhanh

### Điểm tổng: **52/100** (Trung bình)

| Hạng mục | Điểm | Nhận xét ngắn |
|---|---|---|
| Nền tảng kỹ thuật | 70 | HTTPS, redirect, 404, sitemap đều đúng |
| Nội dung sản phẩm và blog | 65 | Có giá, bài dài, blog cập nhật theo mùa |
| On-page SEO | 35 | Tên thương hiệu cài sai, mô tả trùng, tiêu đề danh mục trống thông tin |
| Chuyển đổi (khách bấm liên hệ, đặt hàng) | 40 | Không có nút gọi, nhiều chi tiết làm giảm tin tưởng |
| Tốc độ | 35 | Máy chủ phản hồi chậm, trang 4,2 MB |
| Đo lường | 30 | Chỉ có GA4, chưa thấy Pixel và theo dõi bấm Zalo/gọi |

Web có nền tốt: nhiều mẫu, có giá rõ, đánh giá khách thật, thông tin pháp lý đầy đủ, blog đều tay. Phần làm web bị hụt nằm ở **cấu hình và các chi tiết nhỏ làm khách mất tin**. Phần lớn sửa được trong 1–2 tuần mà không cần làm lại web.

### 3 vấn đề cần sửa ngay

1. **Tên thương hiệu đang cài là "Hoa Tươi Angel - Nhi Web 0582611569"**, xuất hiện **58 lần** trên trang chủ: thẻ H1, chữ mô tả (alt) của gần như mọi ảnh, schema WebSite và dòng bản quyền cuối trang. "Nhi Web" và số 0582611569 là bên làm web, không phải số của shop. Google đọc thấy tên này là tên website. Khách đọc chữ trên ảnh hoặc dùng trình đọc màn hình sẽ thấy một số điện thoại lạ.
2. **Các con số "tạo cảm giác đông khách" đang phản tác dụng:**
   - Trang sản phẩm ghi "Có 146 người đang xem cùng bạn". Tải lại trang thì thành 153, tức là số ngẫu nhiên. Ngay bên cạnh lại là **"Lượt mua: 0"**.
   - Popup góc dưới: "Bùi Thị Chi (Huyện Chiêm Hóa) đã mua…". Chiêm Hóa ở Tuyên Quang, trong khi shop chỉ giao TP.HCM. Popup này còn che lên cụm nút Messenger/Zalo.
   - Schema sản phẩm gắn đánh giá 5 sao do "Quản trị viên" tự viết. Google coi đây là tự đánh giá, có thể bị phạt mất sao trên kết quả tìm kiếm. Ngoài ra `offerCount` đang là 1.700.000, bị lấy nhầm từ giá.
3. **Không có nút bấm gọi điện ở đâu cả.** Trên toàn trang không có link `tel:` nào. Ba hotline chỉ là chữ thường. Cụm nút nổi gồm Messenger, Zalo và Facebook; nút Facebook chỉ mở fanpage chứ không nhắn được. Khách mua hoa thường cần gấp và đặt trên điện thoại, nên nút gọi là nút quan trọng nhất.

---

## 1. Điểm tốt nên giữ

- http → https, www → không www đều chuyển 301 đúng; trang không tồn tại trả 404 thật.
- robots.txt gọn, có khai báo sitemap; sitemap index chia nhóm rõ (trang, danh mục, sản phẩm, bài viết).
- Tiêu đề và mô tả trang chủ tốt: "Shop Hoa Tươi Uy Tín TP.HCM, Giao Nhanh 2H", có lời hứa giao 2 giờ, miễn phí giao quận trung tâm.
- Giá hiển thị rõ ở danh mục và sản phẩm (ví dụ 600.000đ–2.800.000đ). Nhiều shop hoa không công khai giá, nên đây là lợi thế.
- Trang sản phẩm có nội dung dài (khoảng 3.800 chữ), có bảng giá, so sánh, câu hỏi thường gặp, có schema Product.
- Trên trang chủ có 8 nhận xét đọc rất thật ("ba chị chở em qua viện, đừng book làm gì"). Đây là tài sản tốt nhất của web.
- Chân trang có đủ thông tin hộ kinh doanh, người đại diện, số giấy phép, tài khoản ngân hàng đứng tên hộ kinh doanh, nên khách chuyển khoản dễ tin.
- Blog đang chạy đều và đúng mùa: ngày 02/12 có 8 bài về hoa tổng kết cuối năm.

## 2. On-page SEO (35/100)

| Mức | Vấn đề | Bằng chứng |
|---|---|---|
| Critical | Tên site cài kèm tên và số của bên làm web | H1 trang chủ = "Hoa Tươi Angel - Nhi Web 0582611569"; 58 lần trong HTML |
| High | Trang chủ không có thẻ H2 nào | Các khối "Mẫu hoa mới", "Khuyến mãi / Bán chạy", "Tin tức" đều không phải heading |
| High | 57/85 danh mục dùng chung mô tả của trang chủ | Ví dụ `/hoa-sinh-nhat` có mô tả "chuyên thiết kế hoa khai trương, sinh nhật…" giống hệt trang chủ |
| High | Tiêu đề danh mục chính quá trống | `HOA SINH NHẬT`, `HOA HỘP`, `KỆ HOA CHIA BUỒN`… không có "TP.HCM", không có tên shop; 45/85 tiêu đề dưới 30 ký tự |
| Medium | Mô tả sản phẩm bị dán nguyên khối HTML | Mô tả của `/hop-hoa-lan-vu-nu` chứa `&aacute;`, `&nbsp;`, link và cả khối địa chỉ, hotline |
| Medium | Trang sản phẩm có 3–4 thẻ H1 | gồm tên sản phẩm, tiêu đề bài, và "CHÍNH SÁCH CHUNG – HOA TƯƠI ANGEL" |
| Medium | 27 danh mục dạng "99 mẫu…/Top 50…" đè lên danh mục chính | ví dụ `/99-mau-bo-hoa-hong-do-…` và danh mục con "Bó Hoa Hồng Đỏ" cùng nhắm một từ khoá, dễ tự cạnh tranh nhau |
| Low | `/trang-chu` là bản sao trang chủ nhưng vẫn nằm trong sitemap | canonical đã trỏ về trang chủ, chỉ cần gỡ khỏi sitemap |
| Low | `lastmod` của mọi URL trong sitemap luôn bằng giờ hiện tại | Google sẽ bỏ qua tín hiệu này |
| Low | 17/80 ảnh trang chủ thiếu alt; phần còn lại đa số alt = tên site sai | |

## 3. Chuyển đổi: khách có dễ đặt không? (40/100)

**Trên mobile (375px)**
- Màn hình đầu là banner và **4 ô "Hoa luôn tươi / Đặt hàng trực tuyến / Giao hàng nhanh / Check hình trước" mỗi ô chiếm gần nửa màn hình**. Khách phải cuộn khoảng 1,5 màn hình mới thấy mẫu hoa đầu tiên. Trang chủ dài khoảng 13.600px.
- Chữ trên banner (địa chỉ, hotline, nút "Đặt hoa ngay") nằm trong ảnh nên rất nhỏ, không bấm được.
- Cụm nút nổi: Messenger, Zalo, Facebook. **Thiếu nút Gọi**; nút Facebook không có tác dụng chốt đơn.
- Popup "ai đó vừa mua" bật lên che nút Messenger và Zalo đúng lúc khách định bấm.

**Trang sản phẩm**
- Có đủ nút Chat Zalo, Messenger, "Liên hệ ngay", Thêm vào giỏ, Mua ngay. Hơi nhiều lựa chọn nhưng chấp nhận được. Nên để 1 nút chính nổi bật nhất là Zalo hoặc Gọi.
- "Lượt mua: 0" và "Lượt xem: 5.772" hiện công khai. Khách sẽ hiểu là chưa ai mua mẫu này. Nên ẩn.
- Phần đầu mô tả bị lặp khối địa chỉ/hotline và một link dạng chữ thô `https://hoatuoiangel.com/hoa-sinh-nhat`, trông như dán vội.
- Thiếu các thông tin khách hoa hay hỏi ngay cạnh nút mua: giao trong bao lâu, phí ship theo quận, có gửi ảnh trước khi giao không, có ghi thiệp/băng rôn không. "Check hình trước" là điểm mạnh nhưng hiện chỉ nằm ở trang chủ.

**Chi tiết sót lại từ giao diện mẫu:** chân trang có "Hỗ trợ trả góp", "TÀI KHOẢN", ô đăng ký nhận tin và dòng "© 2025". Với shop hoa, những mục này không dùng tới và trông thiếu chăm chút.

## 4. Tốc độ (35/100)

Đo trên trình duyệt desktop, mạng nhanh:

| Chỉ số | Kết quả | Ngưỡng tốt |
|---|---|---|
| Máy chủ phản hồi (TTFB) | 1,3–1,7 s | < 0,8 s |
| Hiện nội dung chính (LCP) | 6,1 s | < 2,5 s |
| Dung lượng trang chủ | 4,2 MB / 96 request | < 2 MB |
| Số phần tử HTML | 2.615 | < 1.500 |

Nguyên nhân chính:
- **Bộ icon Font Awesome nạp 4 kiểu chữ (light, thin, solid, sharp), tổng khoảng 1,5 MB**, trong khi trang chỉ dùng vài icon.
- reCAPTCHA (361 KB) nạp ngay khi vào trang, dù khách chưa mở form.
- 61/80 ảnh gắn `loading="lazy"`, kể cả logo và ảnh trên màn hình đầu.
- Máy chủ trả HTML chậm: có thể đang không bật cache trang hoặc hosting yếu (LiteSpeed nhưng TTFB vẫn trên 1 s).

Trên điện thoại 4G thật, thời gian chờ có thể gấp 2–3 lần số trên.

## 5. Đo lường (30/100)

- Có Google Analytics 4 (`G-HP9MH6JVJE`).
- **Chưa thấy Meta Pixel, Google Ads tag hay TikTok Pixel.** Nếu shop đang chạy quảng cáo Facebook/Google trỏ về web thì hiện không đo được đơn từ quảng cáo.
- Đơn của shop chủ yếu chốt qua Zalo và Messenger, nên cần đếm **lượt bấm Zalo, Messenger, Gọi** thành sự kiện trong GA4. Nếu không, web sẽ luôn trông như "không ra đơn" dù thật ra có ra.

## 6. Từ khoá và nội dung: web đã đủ làm kênh tương tác chính chưa?

### Kết luận: **chưa**

Web đang làm tốt vai trò **"kho mẫu + được tìm thấy trên Google"**, nhưng chưa phải nơi khách tương tác. Khách thực sự trò chuyện và chốt đơn qua Zalo, Messenger, điện thoại và Google Maps; web chỉ đẩy khách sang đó, và đẩy chưa tốt. Hướng hợp lý không phải biến web thành kênh chính mà là **làm web thành cửa vào số 1 dẫn khách tới Zalo/gọi**, có đo được.

### Kho nội dung (167 bài viết, ~1.120 sản phẩm, 85 danh mục)

| Nhóm chủ đề | Số bài | Nhận xét |
|---|---|---|
| Hoa chia buồn, tang lễ | 59 | Quá dày. Riêng "hoa chia buồn quận 3 / chùa Vĩnh Nghiêm" có 13 bài, 2 cặp trùng nguyên tiêu đề |
| Khai trương, chúc mừng, sự kiện | 23 | Ổn |
| Trang theo quận/phường | 22 | Kiểu "Shop hoa tươi quận 1, 4, 5, 7, 8, 10…" viết cùng khuôn, cùng 1–2 ngày (20/01/2025) |
| Ý nghĩa các loài hoa | 19 | Có lượt tìm nhưng ít khi ra đơn; có 2 bài trùng ("Cẩm tú cầu xanh dương") |
| Sinh nhật | 11 | **Quá ít** so với nhu cầu tìm hằng ngày lớn nhất của shop hoa |
| Doanh nghiệp, tổng kết cuối năm | 5 + 8 mới | Hướng mới (10–12/2026) rất đúng: khách công ty đặt lặp lại, giá trị đơn cao |
| Valentine, 20/11, 8/3 | 2 | Gần như bỏ trống các mùa cao điểm |

- Độ dài tốt: trung vị ~1.170 chữ/bài, 128/167 bài trên 800 chữ.
- Nhịp đăng không đều: 2026 có tháng 13 bài, có tháng 0 bài (2, 4, 11). Hay đăng dồn 8 bài trong 1 ngày.
- **Chỉ 14/167 bài có nút Zalo hoặc gọi ngay trong thân bài.** Người đọc xong bài muốn đặt phải tự tìm cụm nút nổi.
- Bài viết cũng có 3 thẻ H1, và thanh bên có danh sách "khách vừa đặt hàng" giống popup ở trang chủ.
- **Lỗi máy chủ chập chờn:** khi tải liên tục, khoảng 10/167 bài (tỉ lệ đổi theo lần chạy) trả về lỗi PHP (`unserialize()`, `foreach()`) nhưng vẫn báo mã 200. Người xem bình thường ít gặp, nhưng Googlebot cũng tải liên tục như vậy, nên có thể lưu nhầm trang lỗi vào chỉ mục.
- Link mạng xã hội ở thanh trên cùng bị hỏng: icon YouTube trỏ `href=""`, icon Zalo trỏ `href="0777990286"` (thiếu `https://zalo.me/`).

### Thứ hạng từ khoá (kiểm tra tay trên Google, 11/12/2026)

| Từ khoá | Kết quả | Đọc ra điều gì |
|---|---|---|
| hoa tươi angel | **#1**, chiếm gần hết trang 1 | Thương hiệu mạnh, người biết tên shop tìm ra ngay |
| hoa chia buồn quận 3 | **#2** (một bài Tin tức) | Cụm chia buồn có hiệu quả thật |
| shop hoa phường bàn cờ | Không có trong 9 kết quả web, nhưng **có trong khung bản đồ: 5.0 sao, 173 đánh giá** | Google Maps đang là kênh mạnh nhất |
| shop hoa tươi quận 3 | Không có trong 9 kết quả đầu, kể cả bản đồ | Có ít nhất 4 bài nhắm từ này nhưng không bài nào lên |
| kệ hoa chia buồn chùa vĩnh nghiêm | Không có trong 8 kết quả web | 4 bài cùng nhắm một từ, tự tranh nhau |

Google chặn bằng CAPTCHA sau 5 lần tìm nên chưa kiểm tra được "hoa sinh nhật tphcm", "kệ hoa khai trương" và các từ khoá doanh nghiệp. Kết quả cũng phụ thuộc vị trí người tìm. Muốn có số chắc chắn cần Search Console.

**Đọc chung:** web đang có hạng ở **tên thương hiệu và ngách chia buồn quận 3**, chưa có ở từ khoá rộng có nhiều đơn ("shop hoa tươi quận 3", hoa sinh nhật). Viết thêm bài cùng chủ đề không giúp lên hạng; cần gộp bài trùng thành 1 trang mạnh và làm sâu trang danh mục.

### Chấm web theo vai trò "kênh tương tác"

| Tiêu chí | Hiện trạng | Đạt? |
|---|---|---|
| Khách tìm thấy shop | Tên thương hiệu #1, có vài từ khoá ngách | Đạt một phần |
| Khách xem mẫu, giá | ~1.120 mẫu có giá | **Đạt tốt** |
| Khách tin shop | Có nhận xét thật và thông tin pháp lý, nhưng bị số giả, tên "Nhi Web" và "Lượt mua: 0" kéo xuống; chưa đưa 173 đánh giá Google lên web | Chưa |
| Khách liên hệ một chạm | Có Zalo/Messenger, không có nút gọi; popup che nút | Chưa |
| Khách đặt trực tiếp trên web | Có giỏ hàng nhưng "Lượt mua: 0" cho thấy gần như không ai dùng | Không |
| Shop nói chuyện lại với khách (chăm sóc sau bán) | Không có tài khoản, lịch nhắc dịp, mã khách quen; form nhận tin không có lý do để đăng ký | Không |
| Đo được web đem về bao nhiêu đơn | Không đếm lượt bấm Zalo/gọi | Không |

### Vai trò đề xuất cho từng kênh

- **Google Maps (5.0, 173 đánh giá):** kênh được tìm thấy mạnh nhất. Cần đăng ảnh mẫu mới hằng tuần và trả lời đánh giá.
- **Website:** cửa vào từ Google + kho mẫu có giá + nơi tạo tin tưởng. Mọi trang đều dẫn tới 1 hành động: nhắn Zalo hoặc gọi.
- **Zalo/Messenger/điện thoại:** nơi tư vấn, chốt đơn, gửi ảnh trước khi giao.
- **Fanpage (~3,6 nghìn theo dõi):** mẫu mới, feedback khách, nhắc các dịp lễ.

Khi các lỗi ở mục 2–5 đã sửa và web đã đếm được lượt bấm Zalo/gọi, có thể đặt mục tiêu dạng "web đem về X cuộc nhắn Zalo mỗi tháng". Khi đó web mới thật sự là kênh chính về **thu hút khách**, còn chốt đơn vẫn nằm ở Zalo.

## 7. Vì sao chưa đánh giá được hiệu quả kinh doanh

Muốn biết web đem về bao nhiêu khách cần các số sau. Cần shop cấp quyền xem:
- Google Search Console: từ khoá nào đang lên trang 1, có bao nhiêu lượt bấm.
- GA4: lượt truy cập theo kênh, trang nào được xem nhiều.
- Số đơn chốt qua Zalo/Messenger mỗi tháng có nguồn từ web (shop tự ghi hoặc đếm qua sự kiện bấm nút).

Có các số này thì có thể đổi điểm "nền tảng" ở trên thành con số "mỗi tháng web đem về bao nhiêu đơn".
