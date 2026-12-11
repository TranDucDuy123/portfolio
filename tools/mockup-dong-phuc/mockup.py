#!/usr/bin/env python
"""Mockup đồng phục: tạo form áo trống, đổi mẫu (màu / họa tiết), gắn logo, thay logo trên ảnh thật.

Lệnh:
  form        Tạo bộ form áo trống (polo, áo thun; mặt trước + sau) vào thư mục forms/
  lam-mau     Đọc file cấu hình JSON, đổ màu/họa tiết + gắn logo, xuất WebP + bảng xem trước
  thay-logo   Ảnh áo thật: xóa logo cũ trong vùng chỉ định rồi gắn logo mới (dùng cho ảnh của chính bạn)
  doi-mau-anh Ảnh áo thật: đổi màu áo, giữ nguyên nếp vải
"""
import argparse
import json
import math
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

try:
    import cv2
except ImportError:  # OpenCV chỉ cần cho thay-logo và hiệu ứng uốn logo theo nếp vải
    cv2 = None

S = 1600          # kích thước form (px)
SS = 3            # vẽ to gấp 3 rồi thu nhỏ cho viền mịn
SHADE_SCALE = 1.25
HERE = Path(__file__).resolve().parent
ZONE_ORDER = ["than", "tay", "bo_tay", "co", "nep", "trong"]


# ----------------------------------------------------------------- tiện ích
def hex_rgb(h):
    h = h.strip().lstrip("#")
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    return np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)], dtype=np.float32) / 255


def mirror(pts):
    return [(S - x, y) for x, y in pts]


def draw_mask(polys=(), ell_add=(), ell_sub=(), circles=()):
    im = Image.new("L", (S * SS, S * SS), 0)
    d = ImageDraw.Draw(im)
    for p in polys:
        d.polygon([(x * SS, y * SS) for x, y in p], fill=255)
    for e in ell_add:
        d.ellipse([v * SS for v in e], fill=255)
    for e in ell_sub:
        d.ellipse([v * SS for v in e], fill=0)
    for (cx, cy, r) in circles:
        d.ellipse([(cx - r) * SS, (cy - r) * SS, (cx + r) * SS, (cy + r) * SS], fill=255)
    return np.asarray(im.resize((S, S), Image.LANCZOS), dtype=np.float32) / 255


def blur(arr, r):
    im = Image.fromarray(np.clip(arr * 255, 0, 255).astype(np.uint8))
    return np.asarray(im.filter(ImageFilter.GaussianBlur(r)), dtype=np.float32) / 255


def lines_map(lines, width, r):
    """lines: [((x1,y1),(x2,y2), +1 sáng / -1 tối)] -> bản đồ nếp gấp [-1..1]."""
    pos = Image.new("L", (S, S), 0)
    neg = Image.new("L", (S, S), 0)
    dp, dn = ImageDraw.Draw(pos), ImageDraw.Draw(neg)
    for a, b, sign in lines:
        (dp if sign > 0 else dn).line([a, b], fill=255, width=width)
    p = np.asarray(pos.filter(ImageFilter.GaussianBlur(r)), dtype=np.float32) / 255
    n = np.asarray(neg.filter(ImageFilter.GaussianBlur(r)), dtype=np.float32) / 255
    return p - n


def cuff(a, b, toward, depth):
    """Dải bo tay: cạnh a-b, đẩy vào trong theo hướng điểm toward."""
    mx, my = (a[0] + b[0]) / 2, (a[1] + b[1]) / 2
    vx, vy = toward[0] - mx, toward[1] - my
    n = math.hypot(vx, vy)
    ox, oy = vx / n * depth, vy / n * depth
    return [a, b, (b[0] + ox, b[1] + oy), (a[0] + ox, a[1] + oy)]


# ------------------------------------------------------------- tạo form trống
def build_form(kind, side):
    """kind: 'thun' | 'polo'; side: 'truoc' | 'sau'."""
    body = [(655, 300), (945, 300), (1130, 360), (1135, 640), (1150, 1420),
            (450, 1420), (465, 640), (470, 360)]
    sleeve_r = [(1130, 360), (1425, 640), (1300, 790), (1135, 640)]
    sleeve_l = mirror(sleeve_r)
    cuff_r = cuff((1425, 640), (1300, 790), (1132, 500), 46 if kind == "polo" else 30)
    cuff_l = mirror(cuff_r)

    z = {}
    extra_dark = []          # (mask, độ tối) cho nút áo, bóng...
    if kind == "thun":
        if side == "truoc":
            outer, inner = (636, 262, 964, 432), (662, 280, 938, 410)
            z["than"] = draw_mask([body], ell_sub=[outer])
            z["co"] = draw_mask(ell_add=[outer], ell_sub=[inner])
            z["trong"] = draw_mask(ell_add=[inner])
        else:  # mặt sau: chỉ thấy nửa dưới viền cổ, cong nhẹ
            ring = draw_mask(ell_add=[(640, 250, 960, 345)], ell_sub=[(664, 262, 936, 325)])
            ring[:296] = 0
            z["than"] = draw_mask([body]) * (1 - ring)
            z["co"] = ring
            z["trong"] = np.zeros((S, S), np.float32)
        z["nep"] = np.zeros((S, S), np.float32)
    else:  # polo
        if side == "truoc":
            neck_out = (668, 222, 932, 372)
            band = draw_mask(ell_add=[(640, 205, 960, 340)], ell_sub=[(676, 228, 924, 318)])
            flap_r = [(808, 352), (948, 282), (992, 346), (930, 452), (826, 402)]
            flaps = draw_mask([flap_r, mirror(flap_r)])
            z["than"] = draw_mask([body], ell_sub=[neck_out])
            z["nep"] = draw_mask([[(768, 352), (832, 352), (832, 610), (768, 610)]]) * (1 - flaps)
            # lòng cổ polo nhìn thấy phía sau = mặt trong cổ áo (cùng màu cổ, tối hơn)
            inside = draw_mask(ell_add=[(676, 228, 924, 352)]) * (1 - np.maximum(band, flaps))
            z["co"] = np.clip(np.maximum(band, flaps) + inside, 0, 1)
            z["trong"] = np.zeros((S, S), np.float32)
            extra_dark.append((inside, 0.45))
            buttons = draw_mask(circles=[(800, 445, 10), (800, 505, 10), (800, 565, 10)])
            extra_dark.append((buttons, 0.35))
            extra_dark.append((blur(np.roll(flaps, 14, axis=0) * (1 - flaps), 10), 0.30))
        else:
            collar = [(650, 250), (950, 250), (962, 338), (638, 338)]
            z["than"] = draw_mask([body])
            z["co"] = draw_mask([collar])
            z["nep"] = np.zeros((S, S), np.float32)
            z["trong"] = np.zeros((S, S), np.float32)
    z["tay"] = draw_mask([sleeve_r, sleeve_l])
    z["bo_tay"] = draw_mask([cuff_r, cuff_l])
    # vùng ưu tiên: vùng sau đè vùng trước
    z["tay"] = z["tay"] * (1 - z["bo_tay"])
    z["than"] = z["than"] * (1 - z["tay"] - z["bo_tay"]).clip(0, 1) * (1 - z["co"]) * (1 - z["nep"]) * (1 - z["trong"])

    alpha = np.clip(sum(z.values()), 0, 1)

    # ---- bản đồ sáng tối (giữ nếp vải khi đổ màu)
    edge = blur(alpha, 38)
    shade = 0.80 + 0.22 * np.sqrt(np.clip(edge, 0, 1))
    folds = lines_map([
        ((1120, 660), (990, 860), -1), ((480, 660), (610, 860), -1),
        ((700, 700), (690, 1360), -1), ((905, 660), (935, 1360), 1),
        ((540, 1250), (1060, 1280), 1), ((1200, 470), (1330, 690), 1),
        ((400, 470), (270, 690), 1), ((560, 420), (600, 620), 1),
    ], 34, 30)
    shade *= 1 + 0.13 * folds
    seams = lines_map([((1130, 360), (1135, 640), -1), ((470, 360), (465, 640), -1),
                       ((452, 1385), (1148, 1385), -1)], 5, 2)
    shade *= 1 + 0.35 * seams
    cuff_edge = blur(z["bo_tay"], 3) * (1 - z["bo_tay"])
    shade *= 1 - 0.35 * np.clip(cuff_edge * 3, 0, 1)
    collar_shadow = blur(np.roll(z["co"], 12, axis=0), 12) * (1 - z["co"])
    shade *= 1 - 0.28 * collar_shadow
    shade = np.where(z["trong"] > 0.5, shade * 0.74, shade)
    for m, k in extra_dark:
        shade *= 1 - k * m
    shade = np.clip(shade, 0, SHADE_SCALE)

    if side == "truoc":
        anchors = {"nguc_trai": [965, 560, 170], "nguc_phai": [635, 560, 170],
                   "giua_nguc": [800, 700, 420], "tay_trai": [1290, 590, 110],
                   "tay_phai": [310, 590, 110]}
    else:
        anchors = {"gay": [800, 400, 220], "lung_tren": [800, 520, 520],
                   "lung_giua": [800, 820, 560], "tay_trai": [310, 590, 110],
                   "tay_phai": [1290, 590, 110]}
    return z, alpha, shade, folds, anchors


def cmd_form(args):
    out = Path(args.thu_muc)
    for kind in ("polo", "thun"):
        for side in ("truoc", "sau"):
            name = f"{kind}-{side}"
            d = out / name
            d.mkdir(parents=True, exist_ok=True)
            z, alpha, shade, folds, anchors = build_form(kind, side)
            for k, m in z.items():
                Image.fromarray((m * 255).astype(np.uint8)).save(d / f"vung_{k}.png")
            Image.fromarray((shade / SHADE_SCALE * 255).astype(np.uint8)).save(d / "sang_toi.png")
            Image.fromarray(((folds + 1) / 2 * 255).astype(np.uint8)).save(d / "nep_gap.png")
            json.dump({"ten": name, "kich_thuoc": S, "vung": list(z), "vi_tri_logo": anchors},
                      open(d / "form.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
            render_one(load_form(d), {"than": "#f4f4f4", "co": "#e8e8e8"}, [], "#ffffff").save(d / "xem-truoc.png")
            print("form:", d)


def load_form(d):
    d = Path(d)
    meta = json.load(open(d / "form.json", encoding="utf-8"))
    z = {k: np.asarray(Image.open(d / f"vung_{k}.png"), dtype=np.float32) / 255 for k in meta["vung"]}
    shade = np.asarray(Image.open(d / "sang_toi.png"), dtype=np.float32) / 255 * SHADE_SCALE
    folds = np.asarray(Image.open(d / "nep_gap.png"), dtype=np.float32) / 255 * 2 - 1
    return {"meta": meta, "vung": z, "shade": shade, "folds": folds,
            "alpha": np.clip(sum(z.values()), 0, 1), "dir": d}


# ---------------------------------------------------------------- họa tiết
def make_fill(spec, h, w, base_dir):
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    if isinstance(spec, str):
        return np.broadcast_to(hex_rgb(spec), (h, w, 3))
    kind = spec.get("kieu")
    cols = [hex_rgb(c) for c in spec.get("mau", ["#ffffff", "#000000"])]
    ang = math.radians(spec.get("goc", 0))
    proj = xx * math.cos(ang) + yy * math.sin(ang)
    if kind == "chuyen":            # chuyển màu nhiều điểm
        t = (proj - proj.min()) / (np.ptp(proj) + 1e-6)
        n = len(cols) - 1
        idx = np.clip((t * n).astype(int), 0, n - 1)
        f = (t * n - idx)[..., None]
        c = np.stack(cols)
        return c[idx] * (1 - f) + c[idx + 1] * f
    if kind == "soc":               # sọc chéo
        width = spec.get("rong", 60)
        band = (np.floor(proj / width).astype(int) % len(cols))
        return np.stack(cols)[band]
    if kind == "cham":              # chấm bi halftone (to dần theo hướng góc)
        step = spec.get("co", 30)
        t = (proj - proj.min()) / (np.ptp(proj) + 1e-6)
        gx, gy = (xx % step) - step / 2, (yy % step) - step / 2
        r = step * 0.5 * np.clip(t * spec.get("manh", 1.0), 0, 1)
        dot = (np.hypot(gx, gy) < r)[..., None]
        return np.where(dot, cols[1], cols[0])
    if kind == "anh":               # ảnh họa tiết của bạn (lặp hoặc phủ kín)
        img = Image.open(base_dir / spec["file"]).convert("RGB")
        if spec.get("lap"):
            tile = np.asarray(img.resize((spec.get("o", 400), spec.get("o", 400) * img.height // img.width)),
                              dtype=np.float32) / 255
            reps = (h // tile.shape[0] + 1, w // tile.shape[1] + 1, 1)
            return np.tile(tile, reps)[:h, :w]
        scale = max(w / img.width, h / img.height)
        img = img.resize((math.ceil(img.width * scale), math.ceil(img.height * scale)), Image.LANCZOS)
        l, t2 = (img.width - w) // 2, (img.height - h) // 2
        return np.asarray(img.crop((l, t2, l + w, t2 + h)), dtype=np.float32) / 255
    raise SystemExit(f"kiểu họa tiết không hỗ trợ: {kind}")


def zone_spec(colors, zone):
    if zone in colors:
        return colors[zone]
    fallback = {"tay": ["than"], "bo_tay": ["co", "tay", "than"], "nep": ["co", "than"],
                "co": ["than"], "trong": ["than"]}
    for z in fallback.get(zone, []):
        if z in colors:
            return colors[z]
    return "#ffffff"


# ------------------------------------------------------------------- logo
def place_logo(canvas, form, logo, base_dir):
    anchors = form["meta"]["vi_tri_logo"]
    pos = logo.get("vi_tri")
    if isinstance(pos, str):
        if pos not in anchors:
            return False                      # form này không có vị trí đó (vd: lưng ở mặt trước)
        cx, cy, default_w = anchors[pos]
    else:
        cx, cy = pos
        default_w = 200
    img = Image.open(base_dir / logo["file"]).convert("RGBA")
    width = int(logo.get("rong", default_w))
    img = img.resize((width, max(1, round(img.height * width / img.width))), Image.LANCZOS)
    if logo.get("xoay"):
        img = img.rotate(logo["xoay"], expand=True, resample=Image.BICUBIC)
    arr = np.asarray(img, dtype=np.float32) / 255
    if logo.get("mau"):
        arr[..., :3] = hex_rgb(logo["mau"])
    layer = np.zeros((S, S, 4), np.float32)
    x0, y0 = int(cx - arr.shape[1] / 2), int(cy - arr.shape[0] / 2)
    xs, ys = max(0, x0), max(0, y0)
    xe, ye = min(S, x0 + arr.shape[1]), min(S, y0 + arr.shape[0])
    layer[ys:ye, xs:xe] = arr[ys - y0:ye - y0, xs - x0:xe - x0]
    # uốn logo theo nếp vải (bản đồ dịch chuyển tính 1 lần cho mỗi form)
    if cv2 is not None and logo.get("uon", True):
        if "warp" not in form:
            f = cv2.GaussianBlur(form["folds"], (0, 0), 6)
            gy, gx = np.gradient(f)
            k = 900.0
            mx, my = np.meshgrid(np.arange(S, dtype=np.float32), np.arange(S, dtype=np.float32))
            form["warp"] = ((mx + gx * k).astype(np.float32), (my + gy * k).astype(np.float32))
        pad = 12
        ys2, ye2 = max(0, ys - pad), min(S, ye + pad)
        xs2, xe2 = max(0, xs - pad), min(S, xe + pad)
        wx, wy = form["warp"]
        sub = cv2.remap(layer, wx[ys2:ye2, xs2:xe2], wy[ys2:ye2, xs2:xe2], cv2.INTER_LINEAR)
        layer = np.zeros_like(layer)
        layer[ys2:ye2, xs2:xe2] = sub
    shade = np.clip(form["shade"], 0, 1.08)[..., None]
    rgb = layer[..., :3] * shade
    a = layer[..., 3:4] * form["alpha"][..., None] * logo.get("do_dam", 0.96)
    canvas[...] = canvas * (1 - a) + rgb * a
    return True


def render_one(form, colors, logos, bg, base_dir=HERE):
    h = w = S
    shade = form["shade"][..., None]
    canvas = np.broadcast_to(hex_rgb(bg) if bg and bg != "trong" else np.zeros(3, np.float32), (h, w, 3)).copy()
    for zone in ZONE_ORDER:
        m = form["vung"].get(zone)
        if m is None or m.max() == 0:
            continue
        fill = make_fill(zone_spec(colors, zone), h, w, base_dir)
        comp = fill * np.minimum(shade, 1.0) + np.clip(shade - 1, 0, None) * 0.7
        canvas = canvas * (1 - m[..., None]) + comp * m[..., None]
    for logo in logos:
        place_logo(canvas, form, logo, base_dir)
    rgb = Image.fromarray(np.clip(canvas * 255, 0, 255).astype(np.uint8))
    if bg == "trong":
        rgb.putalpha(Image.fromarray((form["alpha"] * 255).astype(np.uint8)))
    return rgb


def contact_sheet(files, out, cols=4, cell=360):
    rows = math.ceil(len(files) / cols)
    sheet = Image.new("RGB", (cols * cell, rows * (cell + 24)), "white")
    d = ImageDraw.Draw(sheet)
    for i, f in enumerate(files):
        im = Image.open(f).convert("RGB")
        im.thumbnail((cell - 8, cell - 8))
        x, y = (i % cols) * cell, (i // cols) * (cell + 24)
        sheet.paste(im, (x + (cell - im.width) // 2, y + (cell - im.height) // 2))
        d.text((x + 6, y + cell + 4), Path(f).stem[:48], fill="black")
    sheet.save(out, quality=85)


def cmd_lam_mau(args):
    cfg_path = Path(args.cau_hinh).resolve()
    cfg = json.load(open(cfg_path, encoding="utf-8"))
    base = cfg_path.parent
    forms_dir = base / cfg.get("thu_muc_form", "forms")
    out = Path(args.ra or base / cfg.get("thu_muc_ra", "ket-qua"))
    out.mkdir(parents=True, exist_ok=True)
    files = []
    for fname in cfg["form"]:
        form = load_form(forms_dir / fname)
        for mau in cfg["mau"]:
            colors = {k: v for k, v in mau.items() if k not in ("ten", "nen", "logo")}
            logos = mau.get("logo", cfg.get("logo", []))
            img = render_one(form, colors, logos, mau.get("nen", cfg.get("nen", "#ffffff")), base)
            if args.rong and args.rong < S:
                img = img.resize((args.rong, args.rong), Image.LANCZOS)
            f = out / f"{mau['ten']}-{fname}.webp"
            img.save(f, "WEBP", quality=88, method=5)
            files.append(f)
    contact_sheet(files, out / "00-xem-truoc.jpg")
    print(f"Đã xuất {len(files)} ảnh vào {out}")


# ------------------------------------------------------- ảnh áo thật của bạn
def parse_box(s):
    x, y, w, h = (int(v) for v in s.split(","))
    return x, y, w, h


def cmd_thay_logo(args):
    if cv2 is None:
        raise SystemExit("Cần OpenCV: pip install opencv-python-headless")
    img = cv2.imread(args.anh, cv2.IMREAD_COLOR)
    if img is None:
        raise SystemExit(f"Không đọc được ảnh: {args.anh}")
    logo = Image.open(args.logo).convert("RGBA")
    for box in args.vung:
        x, y, w, h = parse_box(box)
        mask = np.zeros(img.shape[:2], np.uint8)
        pad = args.le
        mask[max(0, y - pad):y + h + pad, max(0, x - pad):x + w + pad] = 255
        img = cv2.inpaint(img, mask, 9, cv2.INPAINT_TELEA)
        lg = logo.copy()
        lg.thumbnail((int(w * args.ti_le), int(h * args.ti_le)), Image.LANCZOS)
        la = np.asarray(lg, dtype=np.float32) / 255
        if args.mau:
            la[..., :3] = hex_rgb(args.mau)
        ox, oy = x + (w - la.shape[1]) // 2, y + (h - la.shape[0]) // 2
        # cắt phần logo nằm ngoài khung ảnh
        H, W = img.shape[:2]
        x0, y0, x1, y1 = max(0, ox), max(0, oy), min(W, ox + la.shape[1]), min(H, oy + la.shape[0])
        la = la[y0 - oy:y1 - oy, x0 - ox:x1 - ox]
        sub = img[y0:y1, x0:x1].astype(np.float32) / 255
        # ánh sáng vùng vải sau khi xóa -> áp lên logo mới cho tự nhiên
        gray = cv2.cvtColor(img[y0:y1, x0:x1], cv2.COLOR_BGR2GRAY).astype(np.float32)
        light = np.clip(cv2.GaussianBlur(gray, (0, 0), 5) / max(np.percentile(gray, 90), 1), 0.5, 1.05)[..., None]
        rgb = la[..., [2, 1, 0]] * light
        a = la[..., 3:4] * 0.97
        img[y0:y1, x0:x1] = np.clip((sub * (1 - a) + rgb * a) * 255, 0, 255).astype(np.uint8)
    Image.fromarray(cv2.cvtColor(img, cv2.COLOR_BGR2RGB)).save(args.ra, quality=90)
    print("Đã lưu:", args.ra)


def cmd_doi_mau_anh(args):
    im = Image.open(args.anh).convert("RGB")
    arr = np.asarray(im, dtype=np.float32) / 255
    lum = arr @ np.array([0.299, 0.587, 0.114], np.float32)
    if args.mask:
        m = np.asarray(Image.open(args.mask).convert("L").resize(im.size), dtype=np.float32) / 255
    elif args.tu_mau:  # chỉ đổi những vùng gần màu gốc (vd: phần xanh lá -> tím)
        if cv2 is None:
            raise SystemExit("Cần OpenCV cho --tu-mau")
        hsv = cv2.cvtColor((arr * 255).astype(np.uint8), cv2.COLOR_RGB2HSV).astype(np.float32)
        src = cv2.cvtColor((hex_rgb(args.tu_mau) * 255).astype(np.uint8)[None, None], cv2.COLOR_RGB2HSV)[0, 0]
        dh = np.abs(hsv[..., 0] - float(src[0]))
        dh = np.minimum(dh, 180 - dh)
        m = ((dh < args.do_lech) & (hsv[..., 1] > 60) & (hsv[..., 2] > 30)).astype(np.float32)
        m = blur(m, 1.5)
    else:  # tự tách: khác màu nền (lấy ở 4 góc ảnh)
        corners = np.stack([arr[0, 0], arr[0, -1], arr[-1, 0], arr[-1, -1]]).mean(0)
        m = (np.abs(arr - corners).sum(-1) > args.nguong).astype(np.float32)
        m = blur(m, 2)
    ref = np.percentile(lum[m > 0.5], 92) if (m > 0.5).any() else 1
    shade = np.clip(lum / max(ref, 1e-3), 0, 1.15)[..., None]
    col = hex_rgb(args.mau)
    out = col * np.minimum(shade, 1) + np.clip(shade - 1, 0, None) * 0.7
    res = arr * (1 - m[..., None]) + out * m[..., None]
    Image.fromarray(np.clip(res * 255, 0, 255).astype(np.uint8)).save(args.ra, quality=90)
    print("Đã lưu:", args.ra)


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = p.add_subparsers(dest="lenh", required=True)
    f = sub.add_parser("form", help="tạo bộ form áo trống")
    f.add_argument("--thu-muc", default=str(HERE / "forms"))
    m = sub.add_parser("lam-mau", help="đổ màu/họa tiết + gắn logo theo file cấu hình")
    m.add_argument("cau_hinh")
    m.add_argument("--ra", help="thư mục xuất (mặc định theo cấu hình)")
    m.add_argument("--rong", type=int, default=1200, help="cỡ ảnh xuất (px), mặc định 1200")
    t = sub.add_parser("thay-logo", help="xóa logo cũ + gắn logo mới trên ảnh áo thật")
    t.add_argument("--anh", required=True)
    t.add_argument("--logo", required=True)
    t.add_argument("--vung", action="append", required=True, help="x,y,rộng,cao vùng logo cũ (lặp được)")
    t.add_argument("--ra", required=True)
    t.add_argument("--le", type=int, default=6, help="nới vùng xóa thêm N px")
    t.add_argument("--ti-le", type=float, default=0.9, help="logo mới chiếm bao nhiêu phần vùng")
    t.add_argument("--mau", help="đổi logo thành 1 màu, vd #ffffff")
    c = sub.add_parser("doi-mau-anh", help="đổi màu áo trên ảnh thật")
    c.add_argument("--anh", required=True)
    c.add_argument("--mau", required=True)
    c.add_argument("--ra", required=True)
    c.add_argument("--mask", help="ảnh trắng-đen đánh dấu vùng áo (khuyên dùng)")
    c.add_argument("--tu-mau", help="chỉ đổi vùng có màu này, vd #1f8f4e (giữ nguyên logo, phần khác)")
    c.add_argument("--do-lech", type=float, default=14, help="độ lệch sắc màu cho --tu-mau (0-90)")
    c.add_argument("--nguong", type=float, default=0.25)
    a = p.parse_args()
    {"form": cmd_form, "lam-mau": cmd_lam_mau, "thay-logo": cmd_thay_logo,
     "doi-mau-anh": cmd_doi_mau_anh}[a.lenh](a)


if __name__ == "__main__":
    sys.exit(main())
