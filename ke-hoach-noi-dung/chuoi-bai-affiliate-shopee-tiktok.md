# Sườn chuỗi bài: Affiliate Shopee & TikTok cho người mới

> Bản kế hoạch nội dung, chưa phải bài đăng. Thư mục này không commit (repo public).
> Lập ngày 17/11/2026.

## 1. Mục tiêu

- **SEO**: chiếm cụm từ khoá "shopee affiliate", "tiktok affiliate" trên duyweb.info.vn bằng mô hình 1 trang trụ cột + nhiều bài vệ tinh, link chéo chặt.
- **Giúp thật**: mỗi bài làm theo được ngay, có ảnh chụp màn hình từng bước và video quay màn hình.
- **PR cho hệ thống của Duy** (nhẹ, cuối bài, không chèn giữa hướng dẫn):
  - Người làm affiliate → **website / trang link riêng** để giữ khách, không phụ thuộc một sàn, lên Google lâu dài.
  - Chủ shop, thương hiệu, coach → **hệ thống Affiliate CTV & hoa hồng trên website riêng** (đang nằm trong gói "Website Chuyên Gia Booking & E-Learning", xem `/bao-gia` và mẫu `/bao-gia/coach-tran-cong`).

## 2. Cấu trúc chuỗi (hub & spoke)

```
                 [TRỤ CỘT] /kien-thuc/affiliate-shopee-tiktok
                 Cẩm nang Affiliate Shopee & TikTok từ A–Z
                 /                 |                    \
     Nhánh SHOPEE (S1–S6)   Bài cầu nối (C1–C2)   Nhánh TIKTOK (T1–T6)
                 \                 |                    /
                  Bài PR: P1 (người làm affiliate) · P2 (chủ shop/thương hiệu)
```

- Trụ cột làm dạng **Cẩm nang** (`src/data/guides.ts`, giống `birdAffiliateGuide.ts`) vì có mục lục, thẻ, khối bước, hợp làm trang tổng.
- Bài vệ tinh là **Blog** (`content/blog/`), bài khái niệm ngắn là **Cafe Số** (`content/cafe-so/`).
- Mỗi bài vệ tinh: link lên trụ cột ở đoạn mở + link sang 1–2 bài cùng nhánh + 1 bài nhánh kia khi so sánh.
- Bài đã có `/blog/luat-choi-shopee-affiliate-va-bi-quyet-giu-hoa-hong` thành **S5**, cần soát lại số liệu (cookie 7 ngày, last click, ghi đè livestream) theo điều khoản hiện hành rồi cập nhật `date`.

## 3. Quy ước chung cho mọi bài

**Tài liệu (nguồn trích)**: chỉ dùng nguồn chính thức, ghi link cuối bài.
- Shopee: trang chương trình affiliate.shopee.vn, Điều khoản Shopee Affiliate, Trung tâm trợ giúp Shopee.
- TikTok: TikTok Shop Academy / Seller Center VN, Trung tâm nhà sáng tạo (Creator Center), Hướng dẫn cộng đồng & Chính sách nội dung TikTok Shop.
- Thuế: văn bản Tổng cục Thuế về thu nhập từ affiliate / thuế TNCN khấu trừ.
- Điều kiện, % hoa hồng, ngưỡng rút tiền **thay đổi thường xuyên** → bài chỉ nêu khi đã kiểm tra trên trang chính thức ngày viết, ghi "cập nhật tháng MM/YYYY". Chưa chắc thì `[CẦN DUY XÁC NHẬN]`.

**Hình ảnh** (`public/blog-images/<slug>/`):
- Ảnh bìa theo bộ nhận diện: `node scripts/blog-image.mjs cover <slug> "<tiêu đề>" --kicker "Blog"`.
- 1–2 thẻ trích dẫn câu chốt: `node scripts/blog-image.mjs quote ...`.
- Ảnh chụp màn hình **do Duy tự chụp** từ tài khoản thật, đánh số theo bước (`buoc-1-....jpg`), có mũi tên/khung đỏ chỉ nút cần bấm. **Bắt buộc che**: tên thật, SĐT, email, CCCD, số tài khoản ngân hàng, số tiền hoa hồng thật (trừ khi Duy muốn khoe), ID affiliate.
- Nén bằng `node scripts/blog-photos.mjs <slug> <ảnh...> --name <gợi-ý>`.
- Alt ảnh mô tả đúng bước + từ khoá tự nhiên.

**Video**:
- 1 video YouTube dài (5–12 phút, quay màn hình + giọng Duy) cho mỗi bài hướng dẫn thao tác; 1–3 Short/TikTok cắt từ đó.
- Mô tả YouTube ghi `Đọc bài đầy đủ: https://duyweb.info.vn/blog/<slug>` để `src/data/videos.ts` tự nối video với bài; nhúng video vào bài.
- Có thể gom vào một seri mới trong `series` (vd `"affiliate"`: "Làm affiliate cùng Duy").

**Khung mỗi bài hướng dẫn**: Mở bài (vấn đề + từ khoá) → Chuẩn bị gì → Các bước (ảnh từng bước) → Video → Lưu ý / lỗi hay gặp → Câu hỏi thường gặp (3–5 câu, dễ ăn đoạn trích Google) → Bài liên quan → Lời mời nhẹ (P1/P2).

## 4. Chi tiết từng bài

### TRỤ CỘT · Cẩm nang Affiliate Shopee & TikTok từ A–Z
- URL: `/kien-thuc/affiliate-shopee-tiktok` · Từ khoá: *affiliate shopee tiktok, làm affiliate cho người mới, kiếm tiền affiliate*
- Mục: Affiliate là gì (1 đoạn + link C1) · Chọn Shopee hay TikTok (bảng so sánh, link C2) · Lộ trình 30 ngày đầu · Nhánh Shopee (tóm tắt + link S1–S6) · Nhánh TikTok (tóm tắt + link T1–T6) · Thuế & rút tiền · Giữ khách lâu dài bằng kênh riêng (P1) · FAQ.
- Hình: sơ đồ lộ trình 30 ngày, bảng so sánh dạng ảnh, ảnh bìa.
- Video: video tổng "Lộ trình làm affiliate Shopee & TikTok cho người mới" (10–15 phút).
- Làm **sau cùng** khi đã có ≥ 6 bài vệ tinh, để link thật.

### Bài cầu nối

**C1 · Cafe Số: Affiliate là gì? Giải thích bằng chuyện bán hộ hàng ngoài chợ**
- Từ khoá: *affiliate là gì, tiếp thị liên kết là gì* · 500–800 chữ · category `Tiếp thị`
- Ví dụ đời thường: giới thiệu khách cho tiệm quen, được tiệm chia phần trăm; link affiliate = "phiếu giới thiệu có tên mình".
- Hình: ảnh bìa + 1 sơ đồ (Người bán → Sàn → Bạn → Khách). Video: Short 60s.

**C2 · Blog: Shopee Affiliate hay TikTok Affiliate – người mới nên chọn cái nào?**
- Từ khoá: *shopee affiliate hay tiktok affiliate, so sánh shopee affiliate và tiktok affiliate*
- Bảng so sánh: điều kiện tham gia, cách ra đơn (link vs giỏ hàng trong video), kiểu nội dung, nhịp ra đơn, độ khó, rủi ro vi phạm, rút tiền. Kết: chọn theo thế mạnh (viết/review → Shopee; dám lên hình/quay → TikTok), làm song song thế nào.
- Hình: bảng so sánh dạng ảnh. Video: video so sánh 6–8 phút.

### Nhánh SHOPEE

**S1 · Đăng ký Shopee Affiliate từng bước (cập nhật 2026)**
- Từ khoá: *đăng ký shopee affiliate, cách tham gia shopee affiliate*
- Mục: Điều kiện · Chuẩn bị (tài khoản Shopee, kênh MXH, thông tin thanh toán, CCCD) · Các bước đăng ký (ảnh từng màn hình) · Chờ duyệt bao lâu, bị từ chối thì làm gì · Cài đặt thanh toán & thông tin thuế.
- Hình: 6–10 ảnh chụp màn hình đánh số. Video: quay màn hình trọn quy trình.
- Tài liệu: trang đăng ký + điều khoản chính thức.

**S2 · Cách lấy link affiliate Shopee và theo dõi đơn theo từng kênh**
- Từ khoá: *cách lấy link affiliate shopee, tạo link shopee affiliate, sub_id shopee*
- Mục: Lấy link trên app / trên web · Link sản phẩm, link shop, link chiến dịch · Gắn Sub ID để biết đơn đến từ Facebook, Zalo hay website · Rút gọn & đặt tên link dễ nhớ · Đọc báo cáo click và đơn.
- Hình: ảnh chụp app + web, ảnh bảng báo cáo (che số). Video: thao tác trên điện thoại.
- Móc PR P1: "đặt link trên trang của chính bạn thì tự đo được, không phụ thuộc bài đăng trôi".

**S3 · Chọn sản phẩm Shopee Affiliate dễ ra đơn**
- Từ khoá: *chọn sản phẩm shopee affiliate, ngách affiliate shopee*
- Mục: Chọn theo kênh bạn đang có · Đọc % hoa hồng, hoa hồng Extra / Xtra, đánh giá shop · Sản phẩm nên tránh (hàng giả, hàng cấm, ngành bị loại trừ) · Bảng chấm điểm sản phẩm (tải về).
- Tài liệu kèm: file bảng chấm điểm (Google Sheets mẫu). Hình: ảnh minh hoạ cách đọc trang sản phẩm.

**S4 · Kênh kéo khách cho link Shopee: Facebook, Zalo, TikTok, website**
- Từ khoá: *cách chạy affiliate shopee, đăng link affiliate shopee ở đâu*
- Mục: Hội nhóm Facebook (link cẩm nang `/kien-thuc/affiliate-cam-chim-hoi-nhom`) · Zalo nhóm/OA · Video ngắn · Website/blog review lên Google · Vì sao kênh riêng bền nhất.
- Đây là bài **dẫn mạnh nhất sang P1**.

**S5 · (bài đã có) Luật chơi Shopee Affiliate: cookie, last click, ghi đè livestream**
- Việc cần làm: soát số liệu theo điều khoản hiện hành, đổi `###` mục lớn thành `##`, thêm link sang S1/S2/S6 và trụ cột, thêm FAQ.

**S6 · Lỗi khiến bị huỷ hoa hồng, khoá tài khoản Shopee Affiliate**
- Từ khoá: *shopee affiliate bị khoá, bị huỷ hoa hồng shopee, đơn không được ghi nhận*
- Mục: Tự mua qua link mình · Spam link, nội dung sai sự thật · Dùng thương hiệu/từ khoá cấm khi quảng cáo · Đơn hoàn/huỷ · Thông tin thanh toán không khớp · Cách khiếu nại · Rút tiền & thuế TNCN (khấu trừ thế nào) `[CẦN DUY XÁC NHẬN theo quy định hiện hành]`.
- Hình: thẻ trích dẫn "đọc điều khoản trước khi đăng link". Video: "5 lỗi mất hoa hồng".

### Nhánh TIKTOK

**T1 · TikTok Shop Affiliate là gì, điều kiện mở giỏ hàng**
- Từ khoá: *tiktok affiliate là gì, điều kiện mở giỏ hàng tiktok, cách mở giỏ hàng tiktok*
- Mục: Khác TikTok Shop người bán thế nào · Điều kiện hiện tại (tuổi, follower, tài khoản) `[kiểm tra ngày viết]` · Các bước đăng ký trong app (ảnh từng bước) · Chưa đủ điều kiện thì làm gì trước.
- Hình: 6–8 ảnh chụp app. Video: quay màn hình điện thoại.

**T2 · Tìm sản phẩm và xin mẫu trên TikTok Shop**
- Từ khoá: *chọn sản phẩm tiktok affiliate, xin mẫu tiktok shop, hoa hồng mục tiêu tiktok*
- Mục: Sàn sản phẩm (Product Marketplace) · Kế hoạch hoa hồng mở vs hợp tác mục tiêu · Cách xin mẫu, nhắn shop · Tiêu chí chọn sản phẩm hợp kênh.
- Hình: ảnh chụp app, mẫu tin nhắn xin hợp tác (tải về).

**T3 · Cách gắn giỏ hàng vào video TikTok và quay video bán hàng**
- Từ khoá: *cách gắn giỏ hàng tiktok, gắn link sản phẩm vào video tiktok*
- Mục: Gắn sản phẩm khi đăng video · 5 dạng video ra đơn (đập hộp, trước/sau, so sánh, mẹo dùng, review thật) · Kịch bản mẫu 30s (hook 3 giây) · Đo kết quả trong Creator Center.
- Hình: ảnh từng bước gắn giỏ. Video: video mẫu + quay thao tác. Tài liệu: file 10 kịch bản mẫu.

**T4 · Livestream bán hàng affiliate trên TikTok cho người mới**
- Từ khoá: *livestream tiktok affiliate, cách live bán hàng tiktok*
- Mục: Điều kiện live có giỏ · Thiết bị tối thiểu · Kịch bản phiên live 30 phút · Ghim sản phẩm · Lỗi hay bị ngắt live.
- Hình: sơ đồ bố trí góc live. Video: trích đoạn live thật của Duy (nếu có).

**T5 · Vi phạm TikTok Shop Affiliate: điểm phạt và cách tránh**
- Từ khoá: *tiktok affiliate bị vi phạm, điểm vi phạm tiktok shop, bị khoá giỏ hàng tiktok*
- Mục: Nhóm lỗi hay gặp (nói quá công dụng, sản phẩm sức khoẻ/làm đẹp, dẫn link ra ngoài, nội dung không nguyên bản) · Cơ chế điểm vi phạm `[kiểm tra ngày viết]` · Khiếu nại · Checklist trước khi đăng.
- Tài liệu kèm: checklist tải về (PDF 1 trang).

**T6 · Hoa hồng, rút tiền và thuế khi làm TikTok Affiliate**
- Từ khoá: *rút tiền tiktok affiliate, thuế tiktok affiliate, hoa hồng tiktok shop*
- Mục: Khi nào hoa hồng được chốt · Liên kết ngân hàng · Đơn hoàn trả trừ ngược · Thuế TNCN `[CẦN DUY XÁC NHẬN]` · Sổ theo dõi thu nhập (mẫu Sheets).

### Bài PR (đăng sau khi đã có S1–S4, T1–T3)

**P1 · Làm affiliate bền: vì sao cần website / trang link của riêng bạn**
- Từ khoá: *website affiliate, làm web review affiliate, trang link bio affiliate*
- Mục: Rủi ro khi chỉ dựa vào Facebook/TikTok (bài trôi, khoá nick, đổi thuật toán) · Website review lên Google = khách tự tìm đến nhiều năm · Gom link Shopee + TikTok một chỗ, đo được bằng Sub ID · Giữ liên hệ khách (Zalo, email) · Ví dụ cấu trúc một web review ngách · Duy làm gì: dựng trang, chuẩn SEO, bàn giao code.
- CTA: nhắn Zalo / `/bao-gia`. Link nội bộ: `/cafe-so/website-khac-tiktok-the-nao`, `/cafe-so/website-khac-facebook-the-nao`, `/cafe-so/seo-la-gi`.

**P2 · Chủ shop, coach: tự chạy chương trình CTV/affiliate trên website riêng**
- Từ khoá: *hệ thống affiliate cho website, phần mềm quản lý cộng tác viên hoa hồng*
- Mục: Khi nào nên có chương trình CTV riêng thay vì chỉ trên sàn · Hệ thống cần gì (link riêng từng CTV, theo dõi đơn, tính hoa hồng, đối soát, rút tiền) · Ví dụ luồng trong báo giá mẫu `/bao-gia/coach-tran-cong` · Chi phí/gói `/bao-gia`.
- Hình: sơ đồ luồng CTV → link → đơn → hoa hồng. Video: demo bảng quản lý CTV (khi có bản demo).

## 5. Thứ tự đăng đề xuất (2 bài/tuần, ~8 tuần)

| Tuần | Bài | Lý do |
|---|---|---|
| 1 | C1, S1 | Khái niệm + bài thao tác có lượng tìm cao |
| 2 | T1, S2 | Mở nhánh TikTok, tiếp thao tác Shopee |
| 3 | C2, cập nhật S5 | So sánh để link chéo hai nhánh |
| 4 | T2, T3 | Hoàn thiện bước ra đơn TikTok |
| 5 | S3, S4 | S4 dẫn sang P1 |
| 6 | P1, S6 | PR khi đã có đủ bài dẫn vào |
| 7 | T5, T4 | |
| 8 | T6, P2, **Trụ cột** | Gom link toàn chuỗi, gửi lại sitemap |

Mỗi lần đăng: chạy theo skill `viet-bai` (IndexNow + Search Console, ưu tiên bài thao tác).

## 6. Duy cần chuẩn bị

- [ ] Tài khoản Shopee Affiliate và TikTok (đã/đang mở giỏ) để chụp màn hình thật.
- [ ] Quay màn hình điện thoại cho S1, S2, T1, T3 (bật "không làm phiền", che thông báo).
- [ ] Kinh nghiệm thật / số liệu có thể khoe (đơn đầu tiên, sản phẩm ra đơn) — tăng E-E-A-T.
- [ ] Quyết định có làm seri video "Làm affiliate cùng Duy" trên YouTube không.
- [ ] Bản demo hệ thống CTV (cho P2) hoặc ảnh chụp từ dự án Coach Trần Công nếu được phép.
