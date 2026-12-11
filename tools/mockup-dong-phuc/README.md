# Mockup đồng phục — đổi mẫu, thay logo bằng Python

Chạy hoàn toàn trên máy, **không tốn credit AI, không tốn token**. Thư viện: Pillow, numpy, OpenCV.

## Cài 1 lần

```powershell
cd C:\Projects\portfolio\tools\mockup-dong-phuc
py -3 -m venv .venv
.venv\Scripts\python.exe -m pip install -r requirements.txt
```

## 1. Tạo form áo trống (chỉ cần 1 lần)

```powershell
.venv\Scripts\python.exe mockup.py form
```

Tạo `forms/polo-truoc`, `polo-sau`, `thun-truoc`, `thun-sau`. Mỗi form có:
- `vung_*.png` — mặt nạ từng vùng: `than` (thân), `tay`, `bo_tay`, `co` (cổ), `nep` (nẹp polo), `trong` (lót cổ)
- `sang_toi.png` — nếp vải, bóng đổ (giữ lại khi đổ màu)
- `form.json` — vị trí đặt logo: `nguc_trai`, `nguc_phai`, `giua_nguc`, `tay_trai`, `tay_phai` (trước); `gay`, `lung_tren`, `lung_giua` (sau)
- `xem-truoc.png` — form trắng để xem

## 2. Đổi mẫu + gắn logo hàng loạt

Sửa file `cau-hinh-mau.json` rồi chạy:

```powershell
.venv\Scripts\python.exe mockup.py lam-mau cau-hinh-mau.json
```

Kết quả: `ket-qua/<ten-mau>-<form>.webp` + `ket-qua/00-xem-truoc.jpg`. 15 ảnh mất khoảng 30 giây.
Thêm `--ra "D:\thu muc khac"` để xuất thẳng vào thư mục bạn muốn, `--rong 1600` để đổi cỡ ảnh.

### Cách ghi màu / họa tiết cho từng vùng

| Kiểu | Ví dụ |
|---|---|
| Màu trơn | `"than": "#1d2b4f"` |
| Chuyển màu | `"than": {"kieu": "chuyen", "mau": ["#0ea5e9", "#22c55e", "#facc15"], "goc": 60}` |
| Sọc chéo | `"than": {"kieu": "soc", "mau": ["#ffffff", "#f9a8d4"], "rong": 70, "goc": 35}` |
| Chấm bi halftone | `"than": {"kieu": "cham", "mau": ["#1e40af", "#a3e635"], "co": 26, "goc": 90}` |
| Ảnh họa tiết riêng (in 3D) | `"than": {"kieu": "anh", "file": "hoa-tiet/song.png"}` — thêm `"lap": true, "o": 400` để lặp ô |

Vùng không ghi sẽ lấy màu vùng gần nó (`tay` → `than`, `bo_tay` → `co`, `nep` → `co`).

### Logo

```json
"logo": [
  {"file": "logo/lam-anh.png", "vi_tri": "nguc_trai", "rong": 150},
  {"file": "logo/lam-anh.png", "vi_tri": "lung_tren", "rong": 360, "mau": "#ffffff"},
  {"file": "logo/lam-anh.png", "vi_tri": [800, 900], "rong": 300, "xoay": -8}
]
```

- `mau`: đổi logo về 1 màu (vd logo trắng trên áo tối)
- `vi_tri`: tên vị trí hoặc tọa độ `[x, y]` trên khung 1600×1600
- `uon: false` để tắt hiệu ứng uốn theo nếp vải
- Logo đặt riêng cho 1 mẫu: thêm `"logo": [...]` ngay trong mẫu đó
- Vị trí không có trên form (vd `lung_tren` ở mặt trước) tự bỏ qua

**Logo nên là PNG nền trong suốt.** `logo/logo-tam.png` chỉ là logo tạm để thử — thay bằng logo thật của Lâm Anh.

## 3. Thay logo trên ảnh áo thật (ảnh của chính bạn)

```powershell
.venv\Scripts\python.exe mockup.py thay-logo --anh anh-goc.jpg --logo logo\lam-anh.png --vung 865,527,200,67 --ra da-thay.jpg
```

- `--vung x,y,rộng,cao`: khung logo cũ (đo bằng Paint: rê chuột góc trên-trái, xem tọa độ ở thanh dưới). Lặp `--vung` nhiều lần nếu có nhiều logo.
- Script xóa logo cũ (OpenCV inpaint), rồi gắn logo mới theo ánh sáng của vải.
- `--ti-le 1.2`: logo mới to/nhỏ so với khung; `--mau #ffffff`: logo 1 màu.
- Hợp nhất với logo nhỏ trên nền vải trơn. Logo to trên họa tiết phức tạp sẽ để lại vết mờ.

## 4. Đổi màu áo trên ảnh thật

```powershell
.venv\Scripts\python.exe mockup.py doi-mau-anh --anh da-thay.jpg --tu-mau "#1f8f4e" --mau "#7c3aed" --ra mau-tim.jpg
```

- `--tu-mau`: chỉ đổi những vùng mang màu này (logo và phần khác giữ nguyên). `--do-lech 20` nếu sót.
- Hoặc `--mask vung-ao.png` (ảnh trắng = vùng cần đổi) để kiểm soát chính xác.
- Áo trắng/xám không có sắc màu nên cần `--mask`.

## Lưu ý bản quyền

Lệnh `thay-logo` / `doi-mau-anh` dùng cho **ảnh do Lâm Anh chụp hoặc có quyền sử dụng**. Không dùng để gỡ logo trên ảnh của đơn vị khác rồi đăng như sản phẩm của mình.
