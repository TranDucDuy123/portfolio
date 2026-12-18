# Phân loại 118 URL 404 trong sitemap solaranvui.vn: cần 301 (link cũ) hay cần gỡ khỏi sitemap (mục MỚI đang ẩn).
# Chạy: python -I scripts/sinh-301.py raw/crawl.json de-xuat-301.csv
import csv, json, re, sys

src, out = sys.argv[1], sys.argv[2]
bad = [x['u'].replace('https://solaranvui.vn/', '') for x in json.load(open(src, encoding='utf-8')) if x.get('code') == 404]

# Link cũ -> trang thay thế (theo cay-danh-muc.md, mục "ẨN + 301", và trang đang sống gần nghĩa nhất)
MAP = {
 'dien-mat-troi-ho-gia-dinh': 'lap-dat-tron-goi',
 'dien-mat-troi-ho-gia-dinh-tron-goi': 'dien-mat-troi-hoa-luoi-tron-goi',
 'dien-mat-troi-hybrid-tron-goi': 'dien-mat-troi-co-luu-tru-tron-goi',
 'he-thong-dien-mat-troi-3kw': 'he-thong-hoa-luoi-3kw',
 'he-thong-dien-mat-troi-5kw': 'he-thong-hoa-luoi-5kw',
 'he-thong-dien-mat-troi-10kw': 'he-thong-hoa-luoi-10kw',
 'dien-mat-troi-ho-gia-dinh-co-luu-tru': 'dien-mat-troi-co-luu-tru-cho-gia-dinh',
 'dien-mat-troi-ho-gia-dinh-hybrid': 'dien-mat-troi-hybrid',
 'thiet-ke-he-thong': 'thiet-ke-he-thong-dien-mat-troi',
 'thi-cong-lap-dat': 'thiet-ke-thi-cong',
 'khao-sat-tu-van': 'khao-sat-cong-trinh',
 'thiet-ke-he-thong-hoa-luoi': 'thiet-ke-he-thong-dien-mat-troi',
 'dien-mat-troi-van-phong': 'dien-mat-troi-cong-ty',
 'dien-mat-troi-showroom': 'dien-mat-troi-cua-hang',
 'dien-mat-troi-co-luu-tru-cho-doanh-nghiep': 'dien-mat-troi-co-luu-tru-cho-doanh-nghiep-luu-tru',
 'hybrid-cho-ho-gia-dinh': 'dien-mat-troi-co-luu-tru-cho-gia-dinh',
 'hybrid-cho-doanh-nghiep': 'dien-mat-troi-doanh-nghiep',
 'hybrid-co-pin-luu-tru': 'dien-mat-troi-hybrid',
 'hybrid-ket-hop-luoi-dien': 'dien-mat-troi-hybrid',
 'dien-mat-troi-hoa-luoi-ho-gia-dinh': 'dien-mat-troi-hoa-luoi-tron-goi',
 'dien-mat-troi-hoa-luoi-doanh-nghiep': 'dien-mat-troi-doanh-nghiep',
 'pin-luu-tru-dien-mat-troi': 'pin-luu-tru-nang-luong',
 'he-thong-luu-tru-hybrid': 'dien-mat-troi-hybrid',
 'he-thong-du-phong-khi-mat-dien': 'hybrid-du-phong-khi-mat-dien',
 'pin-lithium-luu-tru': 'pin-luu-tru-nang-luong',
 'giai-phap-luu-tru-dien': 'pin-luu-tru-nang-luong',
 'bien-tan-hybrid-ap-cao': 'bien-tan-hybrid-deye-ap-cao',
 'lap-dat-dien-mat-troi-nong-nghiep': 'dien-mat-troi-nong-nghiep',
 'bom-nuoc-nang-luong-mat-troi-cho-trang-trai': 'solar-pump-cho-trang-trai',
 'bom-nuoc-gieng-bang-nang-luong-mat-troi-tiet-kiem': 'bom-nuoc-gieng-bang-nang-luong-mat-troi',
 'may-bom-tuoi-cay-nang-luong-mat-troi': 'tuoi-cay-bang-nang-luong-mat-troi',
 'he-thong-tuoi-cho-trang-trai': 'solar-pump-cho-trang-trai-nong-nghiep',
 'solar-pump-cho-khu-dat-san-xuat': 'solar-pump-cho-trang-trai',
 'tinh-cot-ap': 'tinh-toan-luu-luong',
 'cong-trinh-nong-nghiep': 'cong-trinh-trang-trai',
 'du-an-nha-xuong': 'du-an-doanh-nghiep',
 'du-an-tieu-bieu-cua-cb-energy': 'du-an',
 'quat-nang-luong-mat-troi-1': 'quat-nang-luong-mat-troi',
 'quat-nang-luong-mat-troi-chan-quy-18-inch': 'quat-nang-luong-mat-troi',
}
# Mục MỚI theo cay-danh-muc.md: đang ẩn vì chưa có bài -> không 301, phải gỡ khỏi sitemap (hoặc viết bài rồi bật)
MOI = {
 'tam-pin-ja-solar', 'tam-pin-aiko-solar', 'tam-pin-astronergy', 'bien-tan-saj', 'bien-tan-huawei', 'bien-tan-chisage',
 'bien-tan-sofar', 'pin-luu-tru-deye', 'pin-luu-tru-eenovance', 'san-luong-hoan-von-dien-mat-troi-theo-tinh',
 'lap-dien-mat-troi-tra-gop', 'he-thong-hoa-luoi-15kw', 'he-thong-hybrid-6kw', 'he-thong-hybrid-8kw',
 'he-thong-hybrid-20kw-3-pha', 'he-thong-luu-tru-10kwh', 'he-thong-luu-tru-16kwh', 'thu-tuc-phap-ly-dau-noi-dien-mat-troi',
 've-sinh-tam-pin-nang-luong-mat-troi', 'sua-loi-inverter-dien-mat-troi', 'dien-mat-troi-trang-trai-chan-nuoi',
 'dien-mat-troi-ao-tom-suc-khi', 'dien-mat-troi-nha-kinh-nha-mang', 'dien-mat-troi-say-kho-lanh-nong-san',
 'bang-gia-solar-pump-tron-goi', 'du-an-nong-nghiep-solar-pump', 'du-an-dien-mat-troi-theo-khu-vuc',
 'goi-dien-mat-troi-doanh-nghiep', 'goi-dien-mat-troi-nha-xuong', 'goi-bao-tri-ve-sinh-dien-mat-troi',
}
DEN = [('den-op-tran', 'den-op-tran'), ('den-pha', 'den-pha'), ('san-vuon', 'den-san-vuon'), ('den-duong', 'den-duong'),
       ('cong-trinh', 'den-cong-trinh'), ('lien-the', 'den-lien-the'), ('ban-chai', 'den-ban-chai'), ('jindian', 'den-jindian')]

rows, cnt = [], {'301': 0, 'go-sitemap': 0, 'kiem-tra': 0}
for s in bad:
    if s in MAP:
        rows.append((s, MAP[s], '301', 'Link cũ, chuyển sang mục thay thế'))
    elif s in MOI:
        rows.append((s, '', 'go-sitemap', 'Mục MỚI đang ẩn: gỡ khỏi sitemap, khi có bài thì bật lại'))
    elif s.startswith('den-'):
        dst = next((d for k, d in DEN if k in s), 'den-nang-luong-mat-troi')
        rows.append((s, dst, '301', 'Sản phẩm đèn đã gỡ, chuyển về danh mục đèn'))
    elif s.startswith('san-pham-pin-1'):
        rows.append((s, 'san-pham', 'kiem-tra', 'Danh sách sản phẩm cũ từ cbenergy.vn, chưa rõ nội dung; tạm 301 về /san-pham'))
    else:
        rows.append((s, '', 'kiem-tra', 'Chưa có trang thay thế rõ ràng'))
for r in rows: cnt[r[2]] += 1
with open(out, 'w', encoding='utf-8-sig', newline='') as f:
    w = csv.writer(f)
    w.writerow(['link_cu', 'chuyen_toi', 'viec', 'ghi_chu'])
    for s, d, v, n in rows:
        w.writerow(['https://solaranvui.vn/' + s, ('https://solaranvui.vn/' + d) if d else '', v, n])
print(cnt)
