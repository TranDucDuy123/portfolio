# Báo cáo tổng quan turn: trang nội bộ có tài khoản

Địa chỉ: `https://duyweb.info.vn/noi-bo/turn-bao-cao`

Repo đang để công khai. `noi-dung/` và `tai-khoan.json` nằm trong `.gitignore`, **không bao giờ commit**. Nhớ tự sao lưu hai thứ này.

| File | Commit? | Dùng để |
|---|---|---|
| `noi-dung/lay-so-lieu.py` | Không | Đọc bảng giá Excel, ghi `bao-cao.json` và bản sao Excel. Đường dẫn file Excel và ngày số liệu nằm ở đầu file |
| `noi-dung/so-sanh.json` | Không | Nhận xét từng sản phẩm, mẫu đối thủ, tiến độ và việc cần chốt (giá tính bằng nghìn đồng) |
| `noi-dung/goi.mjs` | Không | Khai báo nội dung được mã hóa và những chuỗi không được lọt ra ngoài |
| `tai-khoan.json` | Không | Tài khoản và mật khẩu |
| `khung.html`, `app.js` | Có | Giao diện, không chứa số liệu |
| `public/noi-bo/turn-bao-cao.html` | Có | Bản đã mã hóa, đưa lên web |

## Cập nhật báo cáo

1. Sửa và **lưu** file Excel; sửa `so-sanh.json` nếu nhận xét hoặc tiến độ thay đổi.
2. Chạy `python noi-bo-src/turn-bao-cao/noi-dung/lay-so-lieu.py`
3. Chạy `node scripts/noi-bo.mjs turn-bao-cao`
4. Commit `public/noi-bo/turn-bao-cao.html` rồi deploy như bình thường.

Mỗi lần dựng lại, khóa được tạo mới nên phải đăng nhập lại. Bản cũ trong lịch sử git vẫn mở được bằng mật khẩu cũ, nên mật khẩu phải đủ mạnh và không dùng lại ở nơi khác.

## Tài khoản

- Lần chạy đầu, script tự tạo tài khoản `duy` và mật khẩu, ghi vào `tai-khoan.json` và in ra màn hình.
- Vai `quan-tri` và `chu-tiem` xem được toàn bộ báo cáo, **gồm cả giá nhập và file Excel**. Vai `nhan-vien` không xem được.
- Đổi mật khẩu: để trống `mat_khau` rồi dựng lại.
