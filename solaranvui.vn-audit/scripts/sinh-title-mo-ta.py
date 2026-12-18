# Sinh tiêu đề (title) và mô tả (meta description) cho các trang solaranvui.vn đang trống.
# Đầu vào: raw/crawl.json (crawl sitemap). Đầu ra: de-xuat-title-mo-ta.csv
# Chạy: python -I scripts/sinh-title-mo-ta.py raw/crawl.json de-xuat-title-mo-ta.csv
import csv, json, re, sys

src, out = sys.argv[1], sys.argv[2]
rows = [x for x in json.load(open(src, encoding='utf-8')) if x.get('code') == 200]
BRAND = 'Solar An Vui'
KV = 'Đức Linh, TP.HCM, Vũng Tàu'
HOT = '0787 272 772'

# Trang ưu tiên: viết tay
TAY = {
 'lien-he': ('Liên Hệ Solar An Vui – Hotline 0787 272 772',
   'Liên hệ Solar An Vui để được tư vấn, khảo sát điện mặt trời tại Đông Thạnh (TP.HCM), Hòa Hội (Vũng Tàu cũ) và Đức Linh (Lâm Đồng). Hotline/Zalo 0787 272 772.'),
 'solar-pump': (None,
   'Bơm nước năng lượng mặt trời cho trang trại, giếng khoan, tưới nhỏ giọt. Solar An Vui khảo sát nguồn nước, tính cột áp, lắp đặt tại Đức Linh, Vũng Tàu, TP.HCM.'),
 'du-an': (None,
   'Công trình điện mặt trời Solar An Vui đã thi công: hệ hòa lưới, hybrid có pin lưu trữ cho gia đình, nhà xưởng, trang trại tại Đức Linh, Phan Thiết, TP.HCM.'),
 'bien-tan-inverter': ('Biến Tần Năng Lượng Mặt Trời – Hòa Lưới & Hybrid | Solar An Vui',
   'Biến tần (inverter) điện mặt trời hòa lưới và hybrid 1 pha, 3 pha: SolaX, Deye, Solis, Sungrow, Sigenergy. Tư vấn công suất theo tải, báo giá theo cấu hình.'),
 'pin-luu-tru-nang-luong': ('Pin Lưu Trữ Điện Mặt Trời Lithium 5–16kWh | Solar An Vui',
   'Pin lưu trữ lithium LiFePO4 cho hệ hybrid: SolaX, Dyness, Pylontech, LV Topsun, Gigabox… Tư vấn dung lượng theo tải ưu tiên và thời gian dự phòng mất điện.'),
 'tam-pin-nang-luong-mat-troi': ('Tấm Pin Năng Lượng Mặt Trời Chính Hãng | Solar An Vui',
   'Tấm pin năng lượng mặt trời LONGi, Jinko, Canadian, AE Solar, TCL 580–720W, 2 mặt kính. Tư vấn chọn tấm pin theo mái và công suất, lắp tại Đức Linh, TP.HCM.'),
 'he-thong-dien-mat-troi': ('Hệ Thống Điện Mặt Trời Trọn Bộ Theo kWp | Solar An Vui',
   'Hệ thống điện mặt trời trọn bộ 3–20kWp gồm tấm pin, inverter, phụ kiện. Chọn hòa lưới hoặc hybrid có lưu trữ, lắp đặt tại Đức Linh, TP.HCM, Vũng Tàu.'),
 'dien-mat-troi-nong-nghiep': ('Điện Mặt Trời Trang Trại, Ao Tôm, Nhà Kính | Solar An Vui',
   'Điện mặt trời cho trang trại chăn nuôi, ao tôm sục khí, nhà kính, sấy nông sản: hệ hybrid dự phòng khi cúp điện, bơm tưới solar. Khảo sát Đức Linh, Vũng Tàu.'),
 'giai-phap-dien-mat-troi-doanh-nghiep-nha-xuong': ('Điện Mặt Trời Doanh Nghiệp & Nhà Xưởng | Solar An Vui',
   'Giải pháp điện mặt trời cho nhà xưởng, văn phòng, cửa hàng, kho bãi: hòa lưới bám tải 3 pha, hybrid lưu trữ. Khảo sát tải, lập phương án, báo giá theo công trình.'),
 'tu-van-cong-suat-theo-hoa-don-dien': ('Chọn Công Suất Điện Mặt Trời Theo Tiền Điện | Solar An Vui',
   'Tiền điện 1–2 triệu, 3–5 triệu hay trên 10 triệu mỗi tháng nên lắp bao nhiêu kWp? Cách ước tính công suất theo hóa đơn và khung giờ dùng điện, kèm dự toán.'),
 'dien-mat-troi-hoa-luoi-tron-goi': ('Gói Điện Mặt Trời Hộ Gia Đình Không Lưu Trữ | Solar An Vui',
   'Gói điện mặt trời hòa lưới cho hộ gia đình 3–10kWp: cấu hình, sản lượng ước tính, báo giá theo công suất. Khảo sát mái miễn phí tại Đức Linh, TP.HCM, Vũng Tàu.'),
 'dien-mat-troi-co-luu-tru-tron-goi': ('Gói Điện Mặt Trời Hộ Gia Đình Có Pin Lưu Trữ | Solar An Vui',
   'Gói điện mặt trời hybrid có pin lưu trữ cho gia đình: dùng điện ban đêm, dự phòng khi cúp điện. Tư vấn dung lượng pin 5–16kWh theo tải, báo giá trọn gói.'),
 'bao-tri-bao-duong': ('Bảo Trì, Vệ Sinh Hệ Thống Điện Mặt Trời | Solar An Vui',
   'Bảo trì, vệ sinh tấm pin, kiểm tra inverter và đấu nối cho hệ điện mặt trời đang chạy. Nhận kiểm tra hệ do đơn vị khác lắp tại Đức Linh, TP.HCM, Vũng Tàu.'),
}

def short(t, n=60):
    t = re.sub(r'\s+', ' ', t).strip()
    return t if len(t) <= n else t[:n].rsplit(' ', 1)[0]

def fix_case(t):
    # Tên viết thường toàn bộ hoặc slug viết hoa -> Title Case nhẹ
    if t.isupper() or t == t.lower():
        t = ' '.join(w.capitalize() for w in t.replace('-', ' ').split())
    return t

def loai(slug, x):
    ld = set(x['ld'])
    if 'NewsArticle' in ld: return 'bai-viet'
    if 'Product' in ld: return 'san-pham'
    if slug.startswith('chinh-sach'): return 'chinh-sach'
    if slug.startswith(('du-an', 'cong-trinh')): return 'du-an'
    if x['words'] - 1652 < 300: return 'danh-muc'
    return 'san-pham'

def title_for(h1, kind):
    h1 = fix_case(h1)
    t = f'{h1} | {BRAND}'
    if len(t) <= 60: return t
    return short(h1, 60)

def desc_for(h1, kind, slug):
    h1 = fix_case(h1)
    if kind == 'san-pham':
        if re.search(r'^Bi[eế]n T[aầ]n B[ơo]m', h1, re.I):
            d = f'{h1}: chạy bơm trực tiếp từ tấm pin, tự động theo nắng. Solar An Vui tư vấn chọn công suất theo bơm và cột áp, báo giá qua hotline {HOT}.'
        elif re.search(r'Bi[eế]n T[aầ]n|Inverter', h1, re.I):
            d = f'{h1} chính hãng: thông số kỹ thuật, ứng dụng, bảo hành. Solar An Vui tư vấn chọn inverter theo tải và báo giá, gọi {HOT}.'
        elif re.search(r'Pin L[ưu]u Tr[ữu]|Battery|BMS|Rack', h1, re.I):
            d = f'{h1}: thông số, số chu kỳ sạc, bảo hành, cách ghép với inverter hybrid. Solar An Vui tư vấn dung lượng và báo giá, gọi {HOT}.'
        elif re.search(r'T[aấ]m Pin|Pin N[aă]ng L[ưu]ợng', h1, re.I):
            d = f'{h1}: công suất, hiệu suất, kích thước, bảo hành. Solar An Vui tư vấn số tấm theo mái và báo giá, gọi {HOT}.'
        elif re.search(r'C[aá]p|D[aâ]y', h1, re.I):
            d = f'{h1} cho hệ điện mặt trời: tiết diện, chuẩn cách điện, ứng dụng. Solar An Vui báo giá theo mét và tư vấn chọn cỡ dây, gọi {HOT}.'
        elif re.search(r'Combo|G[oó]i T[ựu] L[aắ]p', h1, re.I):
            d = f'{h1}: danh sách thiết bị trong combo, sơ đồ đấu nối, hỗ trợ kỹ thuật khi tự lắp. Báo giá và tư vấn qua hotline {HOT}.'
        elif re.search(r'[ĐD][eè]n', h1, re.I):
            d = f'{h1}: công suất, thời gian sáng, pin và tấm pin đi kèm. Solar An Vui tư vấn chọn đèn theo vị trí lắp, báo giá qua {HOT}.'
        else:
            d = f'{h1} cho lắp đặt điện mặt trời: quy cách, vật liệu, cách dùng. Solar An Vui có sẵn hàng và báo giá theo số lượng, gọi {HOT}.'
    elif kind == 'danh-muc' and re.match(r'(khao-sat|tinh-|thiet-ke|lap-dat-|kiem-tra|tu-van-giai|nang-cap)', slug):
        d = f'{h1} trong quy trình lắp điện mặt trời của Solar An Vui: việc cần làm, thời gian, lưu ý kỹ thuật. Áp dụng tại {KV}.'
    elif kind == 'danh-muc':
        d = f'{h1}: mẫu, thông số và cách chọn. Solar An Vui tư vấn, khảo sát, lắp đặt điện mặt trời tại {KV}. Gọi {HOT}.'
    elif kind == 'du-an':
        d = f'{h1} do Solar An Vui thi công: cấu hình, công suất, hình ảnh thực tế. Xem thêm công trình tại {KV}.'
    elif kind == 'chinh-sach':
        d = f'{h1} của Solar An Vui (CÔNG TY TNHH CÔNG NGHỆ NĂNG LƯỢNG CB VIỆT NAM): phạm vi áp dụng, điều kiện và cách liên hệ hỗ trợ.'
    else:
        d = f'{h1}. Solar An Vui tư vấn điện mặt trời tại {KV}, hotline {HOT}.'
    if len(d) > 160:
        d = f'{h1}: thông số, bảo hành, báo giá tại Solar An Vui. Gọi {HOT}.'
    if len(d) > 160:
        d = f'{h1}. Báo giá: {HOT}.'
    return d

n_t = n_d = 0
with open(out, 'w', encoding='utf-8-sig', newline='') as f:
    w = csv.writer(f)
    w.writerow(['url', 'loai', 'tieu_de_hien_tai', 'tieu_de_moi', 'mo_ta_moi', 'do_dai_tieu_de', 'do_dai_mo_ta', 'ghi_chu'])
    for x in rows:
        slug = x['u'].replace('https://solaranvui.vn/', '').strip('/')
        need_t, need_d = not x['title'], not x['desc']
        h1 = next((h for h in x['h1'] if h), '') or x['title']
        kind = loai(slug, x)
        note = ''
        # tiêu đề trùng sai (Canadian 615/710 đang mang tên 715W)
        if 'canadian-solar-615w' in slug or 'canadian-solar-710w' in slug:
            need_t, note = True, 'Tiêu đề đang ghi nhầm 715W'
        if slug == 'tam-pin-ae-580wp-2mk-38':
            note = 'H1 đang là "PIN-NANG-LUONG-AE SOLAR- 630W-2 MAT KINH", lệch với slug 580Wp: kiểm tra lại sản phẩm'
        if not (need_t or need_d) or not slug: continue
        t_tay, d_tay = TAY.get(slug, (None, None))
        t = (t_tay or title_for(h1, kind)) if need_t else ''
        if 'canadian-solar-' in slug and need_t:
            wp = re.search(r'(\d{3})w', slug).group(1)
            t = f'Tấm Pin Canadian Solar {wp}W 2 Mặt Kính | {BRAND}'
        d = (d_tay or desc_for(h1, kind, slug)) if need_d else ''
        n_t += bool(t); n_d += bool(d)
        w.writerow([x['u'], kind, x['title'], t, d, len(t) if t else '', len(d) if d else '', note])
print('tieu de moi', n_t, 'mo ta moi', n_d)
