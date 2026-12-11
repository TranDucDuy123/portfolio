/* Trang kế hoạch tháng turn: đăng nhập, giải mã, hiển thị, theo dõi tiến độ. Không chứa nội dung; nội dung nằm trong noi-dung/ và được mã hóa khi build.
   Phần đăng nhập dùng cùng cách với noi-bo-src/trai-cay-350/app.js. */
(function () {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const url = (s) => (/^https:\/\//.test(s || "") ? esc(s) : "#");
  const luu = (kho) => ({
    get(k) { try { return JSON.parse(kho().getItem(k) || "null"); } catch (e) { return null; } },
    set(k, v) { try { kho().setItem(k, JSON.stringify(v)); } catch (e) {} },
    del(k) { try { kho().removeItem(k); } catch (e) {} },
  });
  const store = luu(() => localStorage), ss = luu(() => sessionStorage);
  const u8 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const b64 = (u) => btoa(String.fromCharCode.apply(null, Array.from(u)));
  const KHO = JSON.parse($("#kho").textContent);
  const P = "nb:" + KHO.ten + ":";
  const subtle = window.crypto && window.crypto.subtle;
  const enc = new TextEncoder(), dec = new TextDecoder();

  // ---------------------------------------------------------------- đăng nhập & giải mã
  const KHOA_PHIEN = P + "phien", SAI = P + "sai";
  const NGHI_PHIEN = 2 * 60 * 60 * 1000, NHO_LAU = 7 * 24 * 60 * 60 * 1000;

  async function maTen(user) {
    return b64(new Uint8Array(await subtle.digest("SHA-256", enc.encode("noi-bo:" + KHO.ten + ":" + user.trim().toLowerCase())))).slice(0, 22);
  }
  async function giaiMa(raw, goi) {
    const key = await subtle.importKey("raw", raw, "AES-GCM", false, ["decrypt"]);
    return JSON.parse(dec.decode(await subtle.decrypt({ name: "AES-GCM", iv: u8(goi.iv) }, key, u8(goi.ct))));
  }
  const hetHan = (hs) => !!hs.het_han && new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Ho_Chi_Minh" }) > hs.het_han;
  async function dangNhap(user, pass) {
    const id = await maTen(user);
    const rec = KHO.tk.find((t) => t.id === id);
    const muoi = rec ? u8(rec.muoi) : crypto.getRandomValues(new Uint8Array(16)); // không có tài khoản vẫn chạy PBKDF2
    const goc = await subtle.importKey("raw", enc.encode(pass.normalize("NFC")), "PBKDF2", false, ["deriveKey"]);
    const kek = await subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt: muoi, iterations: KHO.vong }, goc, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    if (!rec) throw new Error("sai");
    let hs;
    try { hs = JSON.parse(dec.decode(await subtle.decrypt({ name: "AES-GCM", iv: u8(rec.iv) }, kek, u8(rec.ct)))); }
    catch (e) { throw new Error("sai"); }
    if (hetHan(hs)) throw new Error("het-han");
    return hs;
  }
  async function moGoi(hs) {
    if (!hs.keys.chu) throw new Error("hong");
    return giaiMa(u8(hs.keys.chu), KHO.goi.chu);
  }
  function docPhien() {
    const p = ss.get(KHOA_PHIEN) || store.get(KHOA_PHIEN);
    if (!p) return null;
    if (p.ban !== KHO.ban) return { cu: true };
    if (hetHan(p.hs) || (p.nho ? Date.now() - p.luc > NHO_LAU : Date.now() - p.cuoi > NGHI_PHIEN)) return { het: true };
    return p;
  }
  function xoaPhien() { ss.del(KHOA_PHIEN); store.del(KHOA_PHIEN); }
  function hienDangNhap(tb) {
    $("#dang-nhap").hidden = false;
    $("#dn-info").hidden = !tb; $("#dn-info").textContent = tb || "";
    if (!subtle) {
      $("#dn-err").hidden = false;
      $("#dn-err").textContent = "Trình duyệt này không hỗ trợ giải mã. Hãy dùng Chrome, Safari hoặc Edge bản mới, qua địa chỉ https.";
      $("#dn-btn").disabled = true;
    }
  }
  $("#form-dn").addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const err = $("#dn-err"), btn = $("#dn-btn"), user = $("#dn-user").value.trim(), pass = $("#dn-pass").value;
    const loi = (t) => { err.hidden = false; err.textContent = t; };
    err.hidden = true;
    if (!user || !pass) return loi("Nhập đủ tên đăng nhập và mật khẩu.");
    const sai = store.get(SAI) || { n: 0, den: 0 };
    if (Date.now() < sai.den) return loi("Nhập sai nhiều lần. Thử lại sau " + Math.ceil((sai.den - Date.now()) / 1000) + " giây.");
    btn.disabled = true; btn.textContent = "Đang mở khóa…";
    try {
      const hs = await dangNhap(user, pass);
      const nd = await moGoi(hs);
      store.del(SAI);
      const nho = $("#dn-nho").checked, p = { ban: KHO.ban, hs, luc: Date.now(), cuoi: Date.now(), nho };
      (nho ? store : ss).set(KHOA_PHIEN, p);
      $("#dn-pass").value = "";
      batDau(nd);
    } catch (e) {
      if (e.message === "het-han") loi("Tài khoản đã hết hạn.");
      else if (e.message === "hong") loi("Tài khoản chưa được cấp quyền xem kế hoạch.");
      else if (e.message === "sai") {
        const n = sai.n + 1, cho = n >= 5 ? Math.min(900, 30 * 2 ** (n - 5)) * 1000 : 0;
        store.set(SAI, { n, den: Date.now() + cho });
        loi("Sai tên đăng nhập hoặc mật khẩu." + (cho ? " Tạm khóa " + cho / 1000 + " giây." : ""));
      } else { console.error(e); loi("Không mở được kế hoạch. Hãy tải lại trang rồi thử lại."); }
    } finally { btn.disabled = false; btn.textContent = "Đăng nhập"; }
  });
  $("#dang-xuat").addEventListener("click", () => { xoaPhien(); location.hash = ""; location.reload(); });

  // ---------------------------------------------------------------- dữ liệu tháng
  let D = [], T = null, S = null;
  const TT = [["y-tuong", "Ý tưởng"], ["dang-lam", "Đang làm"], ["cho-duyet", "Chờ duyệt"], ["len-lich", "Đã lên lịch"], ["da-dang", "Đã đăng"], ["bo", "Bỏ"]];
  const TTN = Object.fromEntries(TT);
  const KENH = { fb: "Facebook", ig: "Instagram", tt: "TikTok" };
  const KENH_NGAN = { fb: "FB", ig: "IG", tt: "TT" };
  const SO = [["xem", "Lượt xem"], ["tuong_tac", "Tương tác"], ["luu", "Lưu"], ["chia_se", "Chia sẻ"], ["click", "Bấm sang web"], ["don", "Đơn"]];
  const LOP = { Style: "l-style", Outfit: "l-outfit", Community: "l-cd", "Ra mắt": "l-ra" };
  const THU = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
  const homNay = () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Ho_Chi_Minh" });
  const ngayVN = (d) => { const x = new Date(d + "T00:00:00"); return THU[x.getDay()] + " " + d.slice(8, 10) + "/" + d.slice(5, 7); };
  const so = (v) => (v == null || v === "" ? "–" : Number(v).toLocaleString("vi-VN"));
  const the = (c, t) => `<span class="tag ${c}">${esc(t)}</span>`;
  const kenhTag = (ks) => ks.map((k) => `<span class="ch ch-${k}" title="${KENH[k]}">${KENH_NGAN[k]}</span>`).join("");

  const khoaThang = (ma) => P + "du-lieu:" + ma;
  const rong = () => ({ v: 1, thang: T.ma, sua: "", bai: {}, kpi: {}, nhan_xet: "" });
  function docS() {
    const loc = store.get(khoaThang(T.ma));
    // Bản đã chốt mới hơn bản trên máy thì dùng bản đã chốt
    S = loc && loc.thang === T.ma && (!T.bao_cao || (loc.sua || "") > (T.bao_cao.sua || "")) ? loc : T.bao_cao ? JSON.parse(JSON.stringify(T.bao_cao)) : rong();
    S.bai = S.bai || {}; S.kpi = S.kpi || {};
  }
  function luuS() { S.sua = new Date().toISOString(); store.set(khoaThang(T.ma), S); veTrangThaiLuu(); }
  const coSuaRieng = () => { const loc = store.get(khoaThang(T.ma)); if (!loc) return false; const a = { ...loc, sua: "" }, b = { ...(T.bao_cao || rong()), sua: "" }; return JSON.stringify(a) !== JSON.stringify(b); };
  function veTrangThaiLuu() {
    const el = $("#trang-thai-luu");
    el.hidden = !coSuaRieng();
    el.textContent = "Có thay đổi chỉ lưu trên máy này. Bấm Xuất dữ liệu để gửi chốt.";
  }
  const b = (id) => (S.bai[id] = S.bai[id] || { tt: "y-tuong", link: "", ghi: "", so: {} });
  const ttCua = (id) => (S.bai[id] && S.bai[id].tt) || "y-tuong";
  const tongBai = (id, k) => { const s = (S.bai[id] && S.bai[id].so) || {}; return Object.keys(KENH).reduce((a, c) => a + (Number(s[c] && s[c][k]) || 0), 0); };
  const daDang = () => T.bai.filter((x) => ttCua(x.id) === "da-dang");
  const tuanHienTai = () => { const h = homNay(); return T.tuan.find((w) => h >= w.tu && h <= w.den); };

  function tuDong(k) {
    if (!k.tu_dong) return null;
    if (k.tu_dong === "cong_dong") return daDang().filter((x) => x.cong_dong).length;
    const c = k.tu_dong.split(":")[1];
    return daDang().filter((x) => x.kenh.includes(c)).length;
  }
  const thucTe = (k) => (k.tu_dong ? tuDong(k) : S.kpi[k.ma] === "" || S.kpi[k.ma] == null ? null : Number(S.kpi[k.ma]));

  // ---------------------------------------------------------------- các mục
  const TABS = [["tong-quan", "Tổng quan"], ["lich", "Lịch đăng"], ["tiktok", "Kịch bản TikTok"], ["cong-dong", "Cộng đồng"], ["bao-cao", "Báo cáo"], ["quy-trinh", "Quy trình"]];

  function veTongQuan() {
    const xong = daDang().length, tong = T.bai.filter((x) => ttCua(x.id) !== "bo").length;
    const h = homNay(), w = tuanHienTai();
    const conLai = Math.round((new Date(T.ngay_ra_mat + "T00:00:00") - new Date(h + "T00:00:00")) / 864e5);
    const sap = T.bai.filter((x) => x.ngay >= h && ttCua(x.id) !== "da-dang" && ttCua(x.id) !== "bo").slice(0, 4);
    const cd = T.kpi.find((k) => k.ma === "cd");
    $("#view").innerHTML = `
      <section><p class="eyebrow">${esc(T.ten)} · cập nhật ${esc(T.cap_nhat)}</p><h1>${esc(T.chu_de)}</h1><p>${esc(T.muc_tieu)}</p></section>
      <div class="kpis">
        <div class="kpi"><b class="num">${xong}<small>/${tong}</small></b><span>bài đã đăng</span><small>Tính theo trạng thái ở mục Lịch đăng</small></div>
        <div class="kpi"><b class="num">${conLai > 0 ? conLai : conLai === 0 ? "Hôm nay" : "Đã qua"}</b><span>${conLai > 0 ? "ngày tới ra mắt" : "ra mắt"} ${esc(ngayVN(T.ngay_ra_mat))}</span><small>Ngày đề xuất, chưa chốt</small></div>
        <div class="kpi"><b class="num">${tuDong(cd)}<small>/${cd.min}</small></b><span>bài cộng đồng</span><small>Tối thiểu ${cd.min} bài trong tháng</small></div>
        <div class="kpi"><b>${w ? "Tuần " + w.so : h < T.tuan[0].tu ? "Chưa bắt đầu" : "Đã xong"}</b><span>${w ? esc(w.ten) : "&nbsp;"}</span><small>${w ? esc(ngayVN(w.tu) + " – " + ngayVN(w.den)) : esc(T.ten)}</small></div>
      </div>
      <div class="note">${esc(T.luu_y_hang)}</div>
      <section><h2>Ba lớp nội dung</h2><div class="grid3">${T.lop.map((l) => `<div class="box"><span class="tag ${LOP[l.ten]}">${esc(l.ten)}</span><p>${esc(l.ct)}</p></div>`).join("")}</div></section>
      <section><h2>Phong cách và tỷ trọng nội dung</h2>
        <div class="stack">${T.phong_cach.map((p) => `<div class="box pc"><div class="pc-top"><h3>${esc(p.ten)}</h3><span class="tag">${esc(p.vai)}</span><b class="num">${p.ty_trong}%</b></div>
          <div class="meter"><i style="width:${p.ty_trong}%"></i></div>
          <p>${esc(p.thong_diep)}</p>
          <p class="small muted">Sản phẩm: ${esc(p.san_pham.join(" · "))}${p.combo.length ? "<br>Combo: " + esc(p.combo.join(" · ")) : ""}</p>
          <p class="small muted">Ứng với: ${esc(p.ung_voi)}</p></div>`).join("")}</div></section>
      <section><h2>Bốn tuần</h2><div class="grid4">${T.tuan.map((t) => `<div class="box week${w && w.so === t.so ? " now" : ""}"><p class="eyebrow">Tuần ${t.so} · ${esc(ngayVN(t.tu))} – ${esc(ngayVN(t.den))}</p><h3>${esc(t.ten)}</h3><p class="small">${esc(t.muc_tieu)}</p><ul>${t.y.map((y) => `<li>${esc(y)}</li>`).join("")}</ul>
          <p class="small muted">${T.bai.filter((x) => x.ngay >= t.tu && x.ngay <= t.den && ttCua(x.id) === "da-dang").length}/${T.bai.filter((x) => x.ngay >= t.tu && x.ngay <= t.den).length} bài đã đăng</p></div>`).join("")}</div></section>
      <div class="cols">
        <section><h2>Sắp tới</h2><div class="list">${sap.length ? sap.map(dongBai).join("") : '<div class="item"><p>Không còn bài nào chưa đăng.</p></div>'}</div><p><a href="#lich">Xem cả lịch</a></p></section>
        <section><h2>Cần chốt</h2><div class="list">${T.can_chot.map((c) => `<div class="item"><div class="top"><h3>${esc(c.ten)}</h3>${the("", c.ai)}</div><p>${esc(c.ct)}</p></div>`).join("")}</div></section>
      </div>
      <section><h2>Khác với bản nháp</h2><ul class="plain">${T.thay_doi.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></section>`;
  }

  function dongBai(x) {
    return `<div class="item"><div class="top"><button type="button" class="link" data-mo="${esc(x.id)}"><b>${esc(ngayVN(x.ngay))}</b> · ${esc(x.chu_de)}</button>${the("tt-" + ttCua(x.id), TTN[ttCua(x.id)])}</div><p>${kenhTag(x.kenh)} ${esc(x.dinh_dang)}</p></div>`;
  }

  // Lịch dạng lưới + danh sách có lọc
  let LOC = { tuan: "", kenh: "", tt: "", lop: "" };
  function veLich() {
    const [y, m] = T.ma.split("-").map(Number);
    const dau = new Date(y, m - 1, 1), soNgay = new Date(y, m, 0).getDate();
    const lech = (dau.getDay() + 6) % 7, h = homNay();
    const o = [];
    for (let i = 0; i < lech; i++) o.push('<div class="cell off"></div>');
    for (let d = 1; d <= soNgay; d++) {
      const nd = `${T.ma}-${String(d).padStart(2, "0")}`;
      const bs = T.bai.filter((x) => x.ngay === nd);
      const w = T.tuan.find((t) => nd >= t.tu && nd <= t.den);
      o.push(`<div class="cell${nd === h ? " today" : ""}${nd === T.ngay_ra_mat ? " launch" : ""}"><span class="d">${d}${nd === T.ngay_ra_mat ? " · Ra mắt" : ""}</span>${bs.map((x) => `<button type="button" class="chip ${LOP[x.lop]} tt-${ttCua(x.id)}" data-mo="${esc(x.id)}" title="${esc(x.chu_de)}">${esc(x.chu_de)}</button>`).join("")}${d === 1 || (w && w.tu === nd) ? `<span class="wk">Tuần ${w ? w.so : ""}</span>` : ""}</div>`);
    }
    const loc = T.bai.filter((x) => (!LOC.tuan || (x.ngay >= T.tuan[LOC.tuan - 1].tu && x.ngay <= T.tuan[LOC.tuan - 1].den)) && (!LOC.kenh || x.kenh.includes(LOC.kenh)) && (!LOC.tt || ttCua(x.id) === LOC.tt) && (!LOC.lop || x.lop === LOC.lop));
    const chon = (k, ds, nhan) => `<label class="sel">${nhan}<select data-loc="${k}"><option value="">Tất cả</option>${ds.map(([v, t]) => `<option value="${esc(v)}"${String(LOC[k]) === String(v) ? " selected" : ""}>${esc(t)}</option>`).join("")}</select></label>`;
    $("#view").innerHTML = `
      <section><h1>Lịch đăng ${esc(T.ten)}</h1><p>${T.bai.length} nội dung gốc, mỗi nội dung dùng lại trên các kênh ghi bên cạnh. Bấm vào một bài để đổi trạng thái, dán link và nhập số liệu.</p>
        <div class="legend">${Object.entries(LOP).map(([k, c]) => `<span><i class="sw ${c}"></i>${esc(k)}</span>`).join("")}<span><i class="sw done"></i>Đã đăng</span></div></section>
      <div class="cal" aria-label="Lịch tháng">${["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((t) => `<div class="hd">${t}</div>`).join("")}${o.join("")}</div>
      <section><h2>Danh sách bài</h2>
        <div class="filters">${chon("tuan", T.tuan.map((t) => [t.so, "Tuần " + t.so]), "Tuần")}${chon("kenh", Object.entries(KENH), "Kênh")}${chon("tt", TT, "Trạng thái")}${chon("lop", Object.keys(LOP).map((k) => [k, k]), "Lớp")}<span class="muted small">${loc.length} bài</span></div>
        <div class="scroll"><table class="posts"><thead><tr><th>Ngày</th><th>Nội dung</th><th>Lớp</th><th>Kênh</th><th class="l">Sản phẩm</th><th>Trạng thái</th></tr></thead><tbody>
        ${loc.map((x) => `<tr${x.ngay === h ? ' class="today"' : ""}><td><b>${esc(ngayVN(x.ngay))}</b><br><span class="muted small">${esc(x.gio)}</span></td>
          <td class="w"><button type="button" class="link" data-mo="${esc(x.id)}"><b>${esc(x.chu_de)}</b></button><br><span class="muted small">${esc(x.dinh_dang)}${x.tiktok ? " · kịch bản " + esc(x.tiktok) : ""}</span></td>
          <td>${the(LOP[x.lop], x.lop)}</td><td>${kenhTag(x.kenh)}</td><td class="w muted small">${esc(x.san_pham || "–")}</td>
          <td><select class="tt-sel" data-tt="${esc(x.id)}" aria-label="Trạng thái ${esc(x.chu_de)}">${TT.map(([v, t]) => `<option value="${v}"${ttCua(x.id) === v ? " selected" : ""}>${t}</option>`).join("")}</select></td></tr>`).join("") || '<tr><td colspan="6" class="l muted">Không có bài nào khớp bộ lọc.</td></tr>'}
        </tbody></table></div></section>`;
    $$("[data-loc]").forEach((s) => s.addEventListener("change", () => { LOC[s.dataset.loc] = s.value; veLich(); }));
    $$("[data-tt]").forEach((s) => s.addEventListener("change", () => { b(s.dataset.tt).tt = s.value; luuS(); veLich(); }));
  }

  function veTikTok() {
    const dung = (ma) => T.bai.filter((x) => x.tiktok === ma);
    $("#view").innerHTML = `
      <section><h1>Kịch bản TikTok</h1><p>${T.tiktok.length} video trọng tâm, giao thẳng cho người quay và dựng. Ưu tiên người mặc thật, chuyển động, thay outfit và tình huống đời thường. Mỗi video cắt thêm bản Reels cho Instagram và Facebook.</p></section>
      <div class="grid2">${T.tiktok.map((v) => `<article class="box script"><div class="pc-top"><span class="tag l-ra">${esc(v.ma)}</span><h3>${esc(v.ten)}</h3><span class="muted small">${esc(v.thoi_luong)}</span></div>
        <ol>${v.canh.map((c) => `<li>${esc(c)}</li>`).join("")}</ol>
        <p><b>CTA:</b> ${esc(v.cta)}</p>${v.ghi_chu ? `<p class="small note">${esc(v.ghi_chu)}</p>` : ""}
        <p class="small muted">${dung(v.ma).map((x) => `Đăng ${esc(ngayVN(x.ngay))} · ${the("tt-" + ttCua(x.id), TTN[ttCua(x.id)])}`).join("<br>") || "Chưa xếp lịch"}</p></article>`).join("")}</div>`;
  }

  function veCongDong() {
    const c = T.cong_dong;
    $("#view").innerHTML = `
      <section><h1>Cộng đồng</h1><p>Không chỉ đăng để giới thiệu thương hiệu: turn cần cho người khác một lý do để tham gia. Hashtag chung <b>#itsyourturn</b>. Luôn xin phép trước khi đăng lại ảnh của khách.</p></section>
      <section><h2>${c.bai.length} bài cộng đồng bắt buộc</h2><div class="stack">${c.bai.map((x, i) => { const bb = T.bai.find((y) => y.ngay === x.ngay && y.cong_dong); return `<div class="box"><div class="pc-top"><span class="tag l-cd">Bài ${i + 1}</span><h3>${esc(x.ten)}</h3><span class="muted small">${esc(ngayVN(x.ngay))}</span>${bb ? the("tt-" + ttCua(bb.id), TTN[ttCua(bb.id)]) : ""}</div>
        <blockquote>${esc(x.caption)}</blockquote>${bb ? `<button type="button" class="btn" data-mo="${esc(bb.id)}">Cập nhật bài này</button>` : ""}</div>`; }).join("")}</div></section>
      <section><h2>8 hoạt động duy trì</h2><div class="scroll"><table><thead><tr><th>#</th><th class="l">Hoạt động</th><th class="l">Cách làm</th></tr></thead><tbody>${c.hoat_dong.map((h, i) => `<tr><td class="l num">${i + 1}</td><td class="l"><b>${esc(h[0])}</b></td><td class="w">${esc(h[1])}</td></tr>`).join("")}</tbody></table></div></section>`;
  }

  function veBaoCao() {
    const ds = daDang();
    const tongK = (c, k) => ds.reduce((a, x) => a + (Number(((S.bai[x.id] || {}).so || {})[c]?.[k]) || 0), 0);
    const pct = (a, m) => (m ? Math.min(100, Math.round((a / m) * 100)) : 0);
    const kq = T.kpi.map((k) => {
      const a = thucTe(k), dat = a != null && k.min != null && a >= k.min;
      const muc = k.min == null ? (k.ghi || "Chưa đặt") : k.min === k.max ? "≥ " + k.min : k.min + "–" + k.max;
      const o = k.tu_dong ? `<b class="num">${a}</b><span class="muted small"> tự đếm</span>` : `<input type="number" min="0" inputmode="numeric" class="kpi-in" data-kpi="${esc(k.ma)}" value="${a == null ? "" : a}" aria-label="${esc(k.ten)}">`;
      return `<tr><td class="l"><b>${esc(k.ten)}</b></td><td>${esc(muc)}</td><td>${o}</td><td class="b">${k.min ? `<div class="meter sm"><i class="${dat ? "ok" : ""}" style="width:${pct(a || 0, k.min)}%"></i></div>` : ""}</td><td>${a == null || k.min == null ? '<span class="muted">–</span>' : dat ? the("tt-da-dang", "Đạt") : the("tt-cho-duyet", pct(a, k.min) + "%")}</td></tr>`;
    }).join("");
    const hang = ds.map((x) => { const t = Object.fromEntries(SO.map(([k]) => [k, tongBai(x.id, k)])); const tl = t.xem ? ((t.tuong_tac + t.luu + t.chia_se) / t.xem) * 100 : null; return { x, t, tl }; });
    const top = hang.filter((r) => r.tl != null).sort((a, c) => c.tl - a.tl).slice(0, 3);
    const theoLop = Object.keys(LOP).map((l) => ({ l, n: ds.filter((x) => x.lop === l).length, xem: hang.filter((r) => r.x.lop === l).reduce((a, r) => a + r.t.xem, 0) }));
    const maxXem = Math.max(1, ...theoLop.map((r) => r.xem));
    $("#view").innerHTML = `
      <section><h1>Báo cáo ${esc(T.ten)}</h1><p>Số bài tự đếm từ trạng thái <b>Đã đăng</b>. Số liệu từng bài nhập trong ô của bài (bấm vào tên bài), theo từng kênh. Đừng chỉ nhìn lượt theo dõi: lượt lưu, chia sẻ và người thật sự mặc sản phẩm mới là tín hiệu đáng theo dõi.</p></section>
      <section><h2>KPI tháng</h2><div class="scroll"><table class="kpi-t"><thead><tr><th class="l">Chỉ số</th><th>Mục tiêu</th><th>Thực tế</th><th class="b"></th><th>Kết quả</th></tr></thead><tbody>${kq}</tbody></table></div></section>
      <section><h2>Tổng theo kênh</h2><div class="scroll"><table><thead><tr><th class="l">Kênh</th><th>Bài đã đăng</th>${SO.map(([, t]) => `<th>${t}</th>`).join("")}</tr></thead><tbody class="num">
        ${Object.entries(KENH).map(([c, t]) => `<tr><td class="l"><b>${t}</b></td><td>${ds.filter((x) => x.kenh.includes(c)).length}</td>${SO.map(([k]) => `<td>${so(tongK(c, k))}</td>`).join("")}</tr>`).join("")}
        <tr class="sum"><td class="l"><b>Cộng</b></td><td>${ds.length}</td>${SO.map(([k]) => `<td><b>${so(Object.keys(KENH).reduce((a, c) => a + tongK(c, k), 0))}</b></td>`).join("")}</tr></tbody></table></div></section>
      <div class="cols">
        <section><h2>Lượt xem theo lớp nội dung</h2><div class="box">${theoLop.map((r) => `<div class="hbar"><span>${esc(r.l)} <span class="muted small">· ${r.n} bài</span></span><div class="meter"><i class="${LOP[r.l]}" style="width:${(r.xem / maxXem) * 100}%"></i></div><b class="num">${so(r.xem)}</b></div>`).join("")}</div></section>
        <section><h2>Bài tương tác tốt nhất</h2><div class="list">${top.length ? top.map((r) => `<div class="item"><div class="top"><button type="button" class="link" data-mo="${esc(r.x.id)}"><b>${esc(r.x.chu_de)}</b></button><b class="num">${r.tl.toLocaleString("vi-VN", { maximumFractionDigits: 1 })}%</b></div><p>${so(r.t.xem)} lượt xem · tương tác, lưu và chia sẻ chia cho lượt xem</p></div>`).join("") : '<div class="item"><p>Chưa có bài nào có lượt xem.</p></div>'}</div></section>
      </div>
      <section><h2>Số liệu từng bài đã đăng</h2><div class="scroll"><table><thead><tr><th class="l">Bài</th><th>Kênh</th>${SO.map(([, t]) => `<th>${t}</th>`).join("")}<th class="l">Link</th></tr></thead><tbody class="num">
        ${hang.map((r) => `<tr><td class="l w"><button type="button" class="link" data-mo="${esc(r.x.id)}"><b>${esc(ngayVN(r.x.ngay))}</b> · ${esc(r.x.chu_de)}</button></td><td>${kenhTag(r.x.kenh)}</td>${SO.map(([k]) => `<td>${so(r.t[k] || null)}</td>`).join("")}<td class="l">${S.bai[r.x.id] && S.bai[r.x.id].link ? `<a href="${url(S.bai[r.x.id].link)}" target="_blank" rel="noopener noreferrer">Mở</a>` : '<span class="muted">–</span>'}</td></tr>`).join("") || `<tr><td colspan="${SO.length + 3}" class="l muted">Chưa có bài nào ở trạng thái Đã đăng.</td></tr>`}</tbody></table></div></section>
      <section><h2>Nhận xét cuối tháng</h2><textarea id="nhan-xet" rows="5" placeholder="Điều gì hiệu quả, điều gì cần đổi cho tháng sau">${esc(S.nhan_xet || "")}</textarea>
        <p class="small muted">Theo dõi thêm: ${esc(T.theo_doi.join(" · "))}.</p></section>`;
    $$("[data-kpi]").forEach((i) => i.addEventListener("change", () => { S.kpi[i.dataset.kpi] = i.value === "" ? null : Math.max(0, Number(i.value)); luuS(); veBaoCao(); }));
    $("#nhan-xet").addEventListener("change", (e) => { S.nhan_xet = e.target.value; luuS(); });
  }

  function veQuyTrinh() {
    $("#view").innerHTML = `
      <section><h1>Quy trình hằng tuần và hằng tháng</h1><p>Một buổi sản xuất mỗi tuần để đội không quá tải. Quay một lần, dựng ra nhiều bản cho từng kênh.</p></section>
      <div class="cols">
        <section><h2>Lịch tuần</h2><div class="list">${T.quy_trinh.map((q) => `<div class="item"><div class="top"><b>${esc(q[0])}</b></div><p>${esc(q[1])}</p></div>`).join("")}</div></section>
        <section><h2>Mỗi tháng làm gì trên trang này</h2><ol class="steps">
          <li><b>Đầu tháng:</b> Claude tạo tháng mới từ kết quả tháng trước, Duy duyệt rồi đưa lên web.</li>
          <li><b>Trong tháng:</b> đổi trạng thái bài ở mục Lịch đăng, dán link bài sau khi đăng.</li>
          <li><b>Chủ Nhật:</b> nhập số liệu tuần vào từng bài và các KPI nhập tay ở mục Báo cáo.</li>
          <li><b>Cuối tháng:</b> viết nhận xét, bấm <b>Xuất dữ liệu</b> và gửi file cho Claude để chốt báo cáo vào trang. Mọi máy mở trang sẽ thấy cùng số liệu.</li>
        </ol><p class="small muted">Trạng thái và số liệu bạn nhập chỉ lưu trên trình duyệt đang dùng cho tới khi được chốt. Đổi máy thì dùng Xuất dữ liệu rồi Nhập dữ liệu.</p></section>
      </div>
      <section><h2>Phễu kết nối các kênh</h2><div class="funnel">${T.pheu.map((p, i) => `<div class="box"><p class="eyebrow">Bước ${i + 1} · ${esc(p.vai)}</p><h3>${esc(p.kenh)}</h3><p class="small">${esc(p.nd)}</p></div>`).join("")}</div></section>
      <div class="cols">
        <section><h2>5 loại hình ảnh</h2><div class="list">${T.hinh_anh.loai.map((l, i) => `<div class="item"><div class="top"><b>${String(i + 1).padStart(2, "0")}. ${esc(l[0])}</b></div><p>${esc(l[1])}</p></div>`).join("")}</div></section>
        <section><h2>Kích thước</h2><div class="scroll"><table><tbody>${T.hinh_anh.kich_thuoc.map((k) => `<tr><td class="l">${esc(k[0])}</td><td class="num">${esc(k[1])} px</td></tr>`).join("")}</tbody></table></div></section>
      </div>`;
  }

  // ---------------------------------------------------------------- hộp chi tiết bài
  function moBai(id) {
    const x = T.bai.find((y) => y.id === id); if (!x) return;
    const r = b(id);
    const hop = $("#hop");
    $("#hop-nd").innerHTML = `
      <div class="hop-hd"><div><p class="eyebrow">${esc(ngayVN(x.ngay))} · ${esc(x.gio)} · ${the(LOP[x.lop], x.lop)}</p><h2>${esc(x.chu_de)}</h2></div><button type="button" class="btn" data-dong>Đóng</button></div>
      <dl class="meta"><dt>Định dạng</dt><dd>${esc(x.dinh_dang)}</dd><dt>Kênh</dt><dd>${kenhTag(x.kenh)}</dd><dt>Phong cách</dt><dd>${esc(x.phong_cach)}</dd><dt>Sản phẩm</dt><dd>${esc(x.san_pham || "–")}</dd><dt>Mục tiêu</dt><dd>${esc(x.muc_tieu)}</dd><dt>Nội dung</dt><dd>${esc(x.brief)}</dd><dt>CTA</dt><dd>${esc(x.cta)}</dd></dl>
      <div class="form">
        <label>Trạng thái<select data-f="tt">${TT.map(([v, t]) => `<option value="${v}"${r.tt === v ? " selected" : ""}>${t}</option>`).join("")}</select></label>
        <label>Link bài đã đăng<input type="url" data-f="link" value="${esc(r.link)}" placeholder="https://"></label>
        <label class="full">Ghi chú<textarea data-f="ghi" rows="2">${esc(r.ghi)}</textarea></label>
      </div>
      <h3>Số liệu theo kênh</h3>
      <div class="scroll"><table class="so-t"><thead><tr><th class="l">Kênh</th>${SO.map(([, t]) => `<th>${t}</th>`).join("")}</tr></thead><tbody>
        ${x.kenh.map((c) => `<tr><td class="l"><b>${KENH[c]}</b></td>${SO.map(([k]) => `<td><input type="number" min="0" inputmode="numeric" data-so="${c}:${k}" value="${r.so[c] && r.so[c][k] != null ? r.so[c][k] : ""}" aria-label="${KENH[c]} ${SO.find((s) => s[0] === k)[1]}"></td>`).join("")}</tr>`).join("")}
      </tbody></table></div>
      <p class="small muted">Tự lưu trên máy này mỗi khi bạn sửa một ô.</p>`;
    $$("[data-f]", hop).forEach((i) => i.addEventListener("change", () => { r[i.dataset.f] = i.value.trim(); luuS(); }));
    $$("[data-so]", hop).forEach((i) => i.addEventListener("change", () => {
      const [c, k] = i.dataset.so.split(":"); r.so[c] = r.so[c] || {};
      r.so[c][k] = i.value === "" ? null : Math.max(0, Number(i.value)); luuS();
    }));
    $("[data-dong]", hop).onclick = () => hop.close();
    hop.showModal();
  }

  // ---------------------------------------------------------------- xuất / nhập
  function taiVe(ten, noiDung, kieu) {
    const link = URL.createObjectURL(new Blob([noiDung], { type: kieu }));
    const a = document.createElement("a"); a.href = link; a.download = ten; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(link), 10000);
  }
  function xuatCSV() {
    const o = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const dau = ["Ngày", "Giờ", "Nội dung", "Lớp", "Kênh", "Trạng thái", "Link"];
    Object.keys(KENH).forEach((c) => SO.forEach(([, t]) => dau.push(KENH[c] + " · " + t)));
    const dong = T.bai.map((x) => { const r = S.bai[x.id] || { so: {} }; const v = [x.ngay, x.gio, x.chu_de, x.lop, x.kenh.map((k) => KENH[k]).join(", "), TTN[ttCua(x.id)], r.link || ""]; Object.keys(KENH).forEach((c) => SO.forEach(([k]) => v.push(r.so && r.so[c] && r.so[c][k] != null ? r.so[c][k] : ""))); return v.map(o).join(","); });
    taiVe(`turn-bao-cao-${T.ma}.csv`, "﻿" + [dau.map(o).join(","), ...dong].join("\r\n"), "text/csv;charset=utf-8");
  }
  function nhap(file) {
    const fr = new FileReader();
    fr.onload = () => {
      try {
        const d = JSON.parse(fr.result);
        if (!d || typeof d !== "object" || !d.bai || !d.thang) throw new Error("dang");
        const t = D.find((m) => m.ma === d.thang);
        if (!t) throw new Error("thang");
        if (!confirm(`Thay dữ liệu ${t.ten} trên máy này bằng file vừa chọn?`)) return;
        store.set(khoaThang(t.ma), d);
        chonThang(t.ma);
      } catch (e) { alert(e.message === "thang" ? "File là của một tháng không có trên trang." : "File không đúng dạng dữ liệu của trang này."); }
    };
    fr.readAsText(file);
  }

  // ---------------------------------------------------------------- khung trang
  function ve() {
    const id = (location.hash || "#tong-quan").slice(1);
    const tab = TABS.find((t) => t[0] === id) ? id : "tong-quan";
    $$("#tabs a").forEach((a) => a.setAttribute("aria-current", a.getAttribute("href") === "#" + tab ? "page" : "false"));
    ({ "tong-quan": veTongQuan, lich: veLich, tiktok: veTikTok, "cong-dong": veCongDong, "bao-cao": veBaoCao, "quy-trinh": veQuyTrinh })[tab]();
    veTrangThaiLuu();
  }
  function chonThang(ma) {
    T = D.find((m) => m.ma === ma) || D[D.length - 1];
    store.set(P + "thang", T.ma);
    $("#chon-thang").value = T.ma;
    $("#ban-cap-nhat").textContent = T.ten + " · cập nhật " + T.cap_nhat;
    docS(); ve();
  }

  function batDau(nd) {
    D = nd.thang;
    $("#dang-nhap").hidden = true; $("#ung-dung").hidden = false;
    $("#tabs").innerHTML = TABS.map((t) => `<a href="#${t[0]}">${t[1]}</a>`).join("");
    $("#chon-thang").innerHTML = D.map((m) => `<option value="${esc(m.ma)}">${esc(m.ten)}</option>`).join("");
    $("#chon-thang").addEventListener("change", (e) => chonThang(e.target.value));
    $("#xuat").onclick = () => taiVe(`turn-du-lieu-${T.ma}.json`, JSON.stringify({ ...S, thang: T.ma }, null, 2), "application/json");
    $("#xuat-csv").onclick = xuatCSV;
    $("#nhap").onclick = () => $("#file-nhap").click();
    $("#file-nhap").addEventListener("change", (e) => { if (e.target.files[0]) nhap(e.target.files[0]); e.target.value = ""; });
    $("#bo-sua").onclick = () => { if (confirm("Bỏ mọi thay đổi chưa chốt của tháng này trên máy này?")) { store.del(khoaThang(T.ma)); chonThang(T.ma); } };
    document.addEventListener("click", (e) => { const n = e.target.closest("[data-mo]"); if (n) moBai(n.dataset.mo); });
    $("#hop").addEventListener("close", ve);
    $("#hop").addEventListener("click", (e) => { if (e.target === $("#hop")) $("#hop").close(); });
    window.addEventListener("hashchange", ve);
    ["click", "keydown", "touchstart"].forEach((e) => document.addEventListener(e, () => {
      const p = ss.get(KHOA_PHIEN);
      if (p && Date.now() - p.cuoi < NGHI_PHIEN) { p.cuoi = Date.now(); ss.set(KHOA_PHIEN, p); }
    }, { passive: true }));
    setInterval(() => { const p = docPhien(); if (!p || p.het || p.cu) { xoaPhien(); location.reload(); } }, 30000);
    const nho = store.get(P + "thang"), h = homNay().slice(0, 7);
    chonThang(D.find((m) => m.ma === nho) ? nho : D.find((m) => m.ma === h) ? h : D[D.length - 1].ma);
  }

  (async () => {
    const p = docPhien();
    if (p && p.hs) {
      try { batDau(await moGoi(p.hs)); return; } catch (e) { console.error(e); }
    }
    if (p) xoaPhien();
    hienDangNhap(p && p.cu ? "Kế hoạch vừa được cập nhật. Hãy đăng nhập lại." : p && p.het ? "Phiên đã hết hạn. Hãy đăng nhập lại." : "");
  })();
})();
