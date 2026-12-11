# Schema / dữ liệu có cấu trúc (30/100)

**Hiện có:** Organization + BreadcrumbList trên hầu hết các trang; Product chỉ có ở **2** trang.

| Mức độ | Vấn đề | Đề xuất |
|---|---|---|
| High | Organization sai địa chỉ | `addressLocality: Ho Chi Minh`, `postalCode: 70000`, `addressCountry: "vi"` (phải là `"VN"`) trong khi địa chỉ ở Xã Đức Linh, Lâm Đồng |
| High | Không có LocalBusiness | thêm `LocalBusiness` (hoặc `HomeAndConstructionBusiness`) cho 2 cơ sở Đức Linh và Hòa Hội, kèm `telephone: +84787272772`, `geo`, `openingHours`, `areaServed` |
| High | Gần 200 sản phẩm không có Product schema | sinh tự động `Product` + `Offer` (hoặc chỉ `Product` + `brand` nếu không công khai giá) |
| Medium | Bài blog không có Article/BlogPosting | thêm `author`, `datePublished`, `dateModified` |
| Low | `sameAs` thiếu Zalo OA, YouTube, Google Business Profile | |
