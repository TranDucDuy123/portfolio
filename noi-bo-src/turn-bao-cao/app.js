/* Trang báo cáo nội bộ: đăng nhập, giải mã, hiển thị. Không chứa số liệu; số liệu nằm trong noi-dung/ và được mã hóa khi build.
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
      else if (e.message === "hong") loi("Tài khoản chưa được cấp quyền xem báo cáo.");
      else if (e.message === "sai") {
        const n = sai.n + 1, cho = n >= 5 ? Math.min(900, 30 * 2 ** (n - 5)) * 1000 : 0;
        store.set(SAI, { n, den: Date.now() + cho });
        loi("Sai tên đăng nhập hoặc mật khẩu." + (cho ? " Tạm khóa " + cho / 1000 + " giây." : ""));
      } else { console.error(e); loi("Không mở được báo cáo. Hãy tải lại trang rồi thử lại."); }
    } finally { btn.disabled = false; btn.textContent = "Đăng nhập"; }
  });
  $("#dang-xuat").addEventListener("click", () => { xoaPhien(); location.hash = ""; location.reload(); });

  // ---------------------------------------------------------------- hiển thị
  let R = null, SP = {};
  const tien = (v) => (v == null ? "–" : Math.round(v).toLocaleString("vi-VN") + "đ");
  const gon = (v) => (v == null ? "–" : v >= 1e6 ? (v / 1e6).toLocaleString("vi-VN", { maximumFractionDigits: 2 }) + "tr" : Math.round(v / 1e3) + "k");
  const pt = (v) => Math.round(Math.abs(v) * 100) + "%";
  const lan = (v) => (v == null ? "–" : v.toLocaleString("vi-VN", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + " lần");
  const doi = (d, p) => d == null ? '<span class="muted">–</span>' : d === 0 ? '<span class="muted">Không đổi</span>'
    : `<span class="chg ${d > 0 ? "up" : "dn"}">${d > 0 ? "▲" : "▼"} ${gon(Math.abs(d))} (${pt(p)})</span>`;
  const the = (c, t) => `<span class="tag ${c}">${esc(t)}</span>`;
  const KL = { "Giữ đề xuất": "ok", "Nên bán thử": "thu", "Cần xem lại": "xem" };
  const TT = { xong: "Đã xong", dang: "Đang làm", cho: "Đang chờ", chua: "Chưa làm" };

  function veTongQuan() {
    const t = R.tong, MAX = Math.ceil(Math.max(...R.nhom.map((g) => Math.max(g.max, g.adlv || 0))) / 5e5) * 5e5;
    const x = (v) => (v / MAX) * 100;
    const moc = Array.from({ length: Math.floor(MAX / 1e6) + 1 }, (_, i) => i * 1e6);
    const diem = (g, c, n, v) => v == null ? "" : `<button type="button" style="left:${x(v)}%" data-tip="${esc(g.ten + " · " + n + ": " + gon(v))}" aria-label="${esc(g.ten + ", " + n + ": " + gon(v))}"><i class="mk ${c}"></i></button>`;
    $("#view").innerHTML = `
      <section><h1>Tình hình turn tại Việt Nam</h1>
        <p>Cập nhật ${esc(R.ngay)}. Giá bán đã thống nhất cách tính nhưng chưa đưa lên Sapo. Tiến độ và nhận xét là của ngày này, không tự cập nhật theo web.</p></section>
      <div class="kpis">
        <div class="kpi"><b>${t.tong}</b><span>sản phẩm</span><small>${t.hien} đang hiện trên web lúc lập bảng giá</small></div>
        <div class="kpi"><b>${t.coGia}</b><span>có giá thống nhất</span><small>${t.deXuat} giá đề xuất, ${t.quyDoi} quy đổi từ web Mỹ, ${t.giuTurn} giữ giá TURN</small></div>
        <div class="kpi"><b>${t.coNhap}</b><span>có giá nhập</span><small>${t.thieuNhap} sản phẩm có giá bán nhưng thiếu giá nhập</small></div>
        <div class="kpi"><b>${lan(t.lanTurn).replace(" lần", "x")}</b><span>giá TURN so với giá nhập</span><small>Mức giữa của các mẫu có đủ hai giá</small></div>
      </div>
      <div class="cols">
        <section><h2>Việc cần chốt</h2><div class="list">${R.canChot.map((c) => `<div class="item"><div class="top"><h3>${esc(c.ten)}</h3>${the("", c.ai)}</div><p>${esc(c.ct)}${c.ds && R[c.ds] && R[c.ds].length ? " Gồm: " + esc(R[c.ds].join(", ")) + "." : ""}</p></div>`).join("")}</div></section>
        <section><h2>Tiến độ ra mắt</h2><div class="list">${R.tienDo.map((c) => `<div class="item"><div class="top"><h3>${esc(c.ten)}</h3>${the(c.tt, TT[c.tt])}</div><p>${esc(c.ct)}</p></div>`).join("")}</div></section>
      </div>
      <section><h2>Giá áp dụng của turn so với thị trường</h2>
        <p class="muted small">So với giá TURN đã đặt (${t.soVoiTurn} sản phẩm so được): ${t.tang} tăng, ${t.giam} giảm trên 10k, ${t.giamNhe} giảm nhẹ tối đa 10k${t.bang ? `, ${t.bang} không đổi` : ""}. Sản phẩm đã so sánh dùng giá đề xuất; chưa so sánh thì quy đổi giá gốc trên turnapparel.me; chưa thấy mẫu khớp thì giữ giá TURN. Biểu đồ chỉ gồm các nhóm đã so sánh.</p>
        <div class="chart"><div class="legend"><span><i class="mk turn"></i>Khoảng giá turn</span><span><i class="mk viet"></i>Mức giữa 5 thương hiệu Việt</span><span><i class="mk mik"></i>MIKENCO</span><span><i class="mk sale"></i>ADLV đang bán</span><span><i class="mk adlv"></i>ADLV niêm yết</span></div>
          ${R.nhom.map((g) => `<div class="row-g"><b>${esc(g.ten)}</b><div class="track"><div class="bar" style="left:${Math.min(x(g.min), 99)}%;width:${x(g.max) - x(g.min)}%"></div>${diem(g, "viet", "Mức giữa 5 thương hiệu Việt", g.viet)}${diem(g, "mik", "MIKENCO", g.mikenco)}${diem(g, "sale", "ADLV đang bán", g.adlvSale)}${diem(g, "adlv", "ADLV niêm yết", g.adlv)}</div><span class="num">${g.min === g.max ? gon(g.min) : gon(g.min) + "–" + gon(g.max)}</span></div>`).join("")}
          <div class="row-g" aria-hidden="true"><b></b><div class="axis">${moc.map((v) => `<i style="left:${x(v)}%">${v ? gon(v) : "0"}</i>`).join("")}</div><span class="muted">Khoảng giá turn</span></div></div>
        <div class="scroll"><table><thead><tr><th>Nhóm</th><th>turn, mức giữa</th><th>5 thương hiệu Việt</th><th>Levents</th><th>Hades</th><th>Bad Habits</th><th>DirtyCoins</th><th>MIKENCO</th><th>ADLV niêm yết</th><th>ADLV đang bán</th><th class="l">Lưu ý</th></tr></thead><tbody class="num">
          ${R.nhom.map((g) => `<tr><td><b>${esc(g.ten)}</b></td><td><b>${gon(g.giua)}</b></td>${[g.viet, g.levents, g.hades, g.bh, g.dico, g.mikenco, g.adlv, g.adlvSale].map((v) => `<td>${gon(v)}</td>`).join("")}<td class="w muted">${esc(g.luuY)}</td></tr>`).join("")}</tbody></table></div>
        <p class="muted small">Giá đối thủ là mức giữa (trung vị), chủ yếu lấy từ trang đầu mỗi danh mục. Giá niêm yết dùng để so sánh, trừ cột ADLV đang bán. Nhóm Hoodie của turn gồm cả hoodie sát nách.</p></section>
      <section><h2>Giá combo tính lại</h2><div class="scroll"><table><thead><tr><th>Combo</th><th class="l">Món</th><th>Tổng giá lẻ</th><th>Giá combo</th><th>Kế hoạch 27/11</th><th>Thay đổi</th></tr></thead><tbody class="num">
        ${R.combo.map((c) => `<tr><td><b>${esc(c.ma)} ${esc(c.ten)}</b></td><td class="w">${esc(c.mon.join(", "))}</td><td>${tien(c.le)}</td><td><b>${tien(c.gia)}</b></td><td>${tien(c.cu)}</td><td>${doi(c.gia - c.cu, c.gia / c.cu - 1)}</td></tr>`).join("")}</tbody></table></div></section>
      <section><h2>Liên kết</h2><p>${R.lienKet.map((l) => `<a href="${url(l.link)}" target="_blank" rel="noopener noreferrer">${esc(l.ten)}</a>`).join(" · ")}</p></section>`;
  }

  function theSoSanh(c) {
    const p = SP[c.a], max = Math.max(p.gia || 0, ...c.doiThu.map((d) => d.ban));
    const chenh = (v) => { const r = p.gia / v - 1; return Math.abs(r) < 0.005 ? "Bằng" : (r > 0 ? "+" : "−") + pt(r); };
    return `<article class="card"><div class="pic">${c.anh ? `<img src="${url(c.anh)}" alt="${esc(p.ten)}" loading="lazy" referrerpolicy="no-referrer">` : ""}
      <div><div class="price num">${tien(p.gia)}</div><span class="small muted">${esc(p.chot != null ? "Giá sửa tay" : p.nguon)}</span></div>
      <div>${doi(p.dd, p.dp)} <span class="small muted">so với giá TURN</span></div>
      <dl class="num"><dt>Giá TURN đặt</dt><dd>${tien(p.turn)}</dd><dt>Giá nhập</dt><dd>${p.nhap == null ? "Chưa có" : tien(p.nhap)}</dd><dt>So với giá nhập</dt><dd>${lan(p.lan)}</dd><dt>Giá Mỹ quy đổi</dt><dd>${tien(p.my)}</dd></dl></div>
      <div class="body"><div class="hd"><h3>${esc(p.ten)}</h3>${the("", "Mức tương đồng: " + c.khop)}${the(KL[c.ketLuan] || "", c.ketLuan)}</div>
      <table class="cmp"><thead><tr><th>Sản phẩm</th><th>Niêm yết</th><th>Đang bán</th><th class="b" aria-label="Biểu đồ giá đang bán"></th><th>Giá turn so với mẫu này</th></tr></thead><tbody class="num">
        <tr class="t"><td>turn<small>${esc(c.turn)}</small></td><td>${gon(p.gia)}</td><td>${gon(p.gia)}</td><td class="b"><i class="bar" style="width:${((p.gia || 0) / max) * 100}%"></i></td><td>–</td></tr>
        ${c.doiThu.map((d) => `<tr><td><b>${esc(d.hieu)}</b> <a href="${url(d.link)}" target="_blank" rel="noopener noreferrer">${esc(d.ten)}</a><small>${esc(d.vai || "Chưa đọc được chất liệu")}</small></td><td>${gon(d.ny)}</td><td>${gon(d.ban)}</td><td class="b"><i class="bar" style="width:${(d.ban / max) * 100}%"></i></td><td>${chenh(d.ban)}</td></tr>`).join("")}
      </tbody></table><p class="say"><b>Đánh giá:</b> ${esc(c.danhGia)}</p></div></article>`;
  }
  function veSoSanh() {
    const ds = ["Giữ đề xuất", "Nên bán thử", "Cần xem lại"];
    const nhom = [...new Set(R.the.map((c) => SP[c.a].nhom))];
    $("#view").innerHTML = `<section><h1>So sánh song song</h1>
      <p>${R.the.length} sản phẩm: 18 mẫu đợt 1 và ${R.the.length - 18} mẫu nên xem kỹ hơn. Cột cuối cho biết turn cao hơn (+) hay thấp hơn (−) giá mẫu đó đang bán ngày ${esc(R.ngay)}.</p>
      <p class="muted small">Mẫu đối thủ được chọn theo tên, loại và thông tin đọc được trên web; chưa cầm hàng hay đo form, và chưa so chất lượng thật. “Tham khảo” nghĩa là chưa tìm thấy mẫu cùng loại. Nhận xét viết theo giá đề xuất ngày ${esc(R.ngay)}; nếu đổi giá chốt thì cần xem lại.</p></section>
      <div class="filters"><select id="f-kl" aria-label="Lọc theo kết luận"><option value="">Tất cả kết luận</option>${ds.map((k) => `<option value="${k}">${k} (${R.the.filter((c) => c.ketLuan === k).length})</option>`).join("")}</select>
      <select id="f-nhom" aria-label="Lọc theo nhóm"><option value="">Tất cả nhóm</option>${nhom.map((n) => `<option>${esc(n)}</option>`).join("")}</select><span class="small muted" id="dem" aria-live="polite"></span></div><div class="cards" id="cards"></div>`;
    const loc = () => {
      const k = $("#f-kl").value, n = $("#f-nhom").value;
      const r = R.the.filter((c) => (!k || c.ketLuan === k) && (!n || SP[c.a].nhom === n));
      $("#dem").textContent = r.length + " sản phẩm";
      $("#cards").innerHTML = r.map(theSoSanh).join("") || '<p class="muted">Không có sản phẩm phù hợp. Hãy đổi bộ lọc.</p>';
    };
    $("#f-kl").onchange = $("#f-nhom").onchange = loc; loc();
  }

  function veBangGia() {
    const opt = (a) => [...new Set(a)].filter(Boolean).map((x) => `<option>${esc(x)}</option>`).join("");
    $("#view").innerHTML = `<section><h1>Bảng giá</h1><p>Giá quy đổi dùng giá gốc (không phải giá sale) trên turnapparel.me đã lưu ngày 25/11, làm tròn lên 10.000đ. Ngày 30/11 chưa kiểm tra lại được vì web Mỹ giới hạn lượt truy cập.</p><p>Đủ ${R.sanPham.length} sản phẩm. Lãi gộp chỉ là tạm tính: giá nhập chưa gồm cước, bảo hiểm, thuế và phí hải quan, trừ khi đã điền chi phí về kho trong Excel. Chưa trừ VAT bán ra, phí giao hàng, phí sàn và quảng cáo.</p></section>
      <div class="filters"><input type="search" id="q" placeholder="Tìm tên sản phẩm" aria-label="Tìm tên sản phẩm">
      <select id="g-nhom" aria-label="Lọc theo nhóm"><option value="">Tất cả nhóm</option>${opt(R.sanPham.map((p) => p.nhom))}</select>
      <select id="g-ng" aria-label="Lọc theo nguồn giá"><option value="">Tất cả nguồn giá</option>${opt(R.sanPham.map((p) => p.nguon))}</select>
      <select id="g-tt" aria-label="Lọc theo trạng thái"><option value="">Tất cả trạng thái</option>${opt(R.sanPham.map((p) => p.tt))}</select>
      <select id="g-sx" aria-label="Sắp xếp"><option value="">Theo nhóm</option><option value="tang">Tăng nhiều nhất</option><option value="giam">Giảm nhiều nhất</option><option value="lan">Gấp giá nhập ít nhất</option></select><span class="small muted" id="dem" aria-live="polite"></span></div>
      <div class="scroll" id="bang-gia" tabindex="0" role="region" aria-label="Bảng giá, cuộn ngang để xem thêm"><table><thead><tr><th>Sản phẩm</th><th>Giá nhập</th><th>Giá TURN</th><th>Giá áp dụng</th><th>So với giá TURN</th><th>So với giá nhập</th><th>Lãi gộp tạm tính</th><th>Giá Mỹ quy đổi</th><th>Đang hiện</th><th class="l">Nguồn giá</th><th class="l">Trạng thái</th><th class="l">Ghi chú</th></tr></thead><tbody class="num" id="dong"></tbody></table></div>`;
    const cuoi = (a, b, d) => (a == null) - (b == null) || d * (a - b);
    const loc = () => {
      const q = $("#q").value.trim().toLowerCase(), n = $("#g-nhom").value, t = $("#g-tt").value, ng = $("#g-ng").value, s = $("#g-sx").value;
      const r = R.sanPham.filter((p) => (!q || p.ten.toLowerCase().includes(q)) && (!n || p.nhom === n) && (!t || p.tt === t) && (!ng || p.nguon === ng));
      if (s) r.sort((a, b) => s === "tang" ? cuoi(a.dd, b.dd, -1) : s === "giam" ? cuoi(a.dd, b.dd, 1) : cuoi(a.lan, b.lan, 1));
      $("#dem").textContent = r.length + " sản phẩm";
      $("#dong").innerHTML = r.map((p) => `<tr><td><b>${esc(p.ten)}</b></td><td>${tien(p.nhap)}</td><td>${tien(p.turn)}</td><td><b>${tien(p.gia)}</b></td><td>${doi(p.dd, p.dp)}</td><td>${lan(p.lan)}</td><td>${p.lai == null ? "–" : Math.round(p.lai * 100) + "%"}</td><td>${tien(p.my)}</td><td>${p.hien ? "Có" : "Không"}</td><td class="l">${esc(p.chot != null ? "Giá sửa tay" : p.nguon)}</td><td class="l">${esc(p.tt)}</td><td class="w muted">${esc(p.ghi)}</td></tr>`).join("") || '<tr><td colspan="12">Không có sản phẩm phù hợp. Hãy đổi bộ lọc.</td></tr>';
    };
    $("#q").oninput = $("#g-nhom").onchange = $("#g-ng").onchange = $("#g-tt").onchange = $("#g-sx").onchange = loc; loc();
  }

  function veThuongHieu() {
    $("#view").innerHTML = `<section><h1>Thương hiệu so sánh</h1><p>Điểm giống turn là nhận định dựa trên sản phẩm, hình in và cách thương hiệu tự giới thiệu.</p></section>
      <div class="cols" style="gap:16px">${R.hieu.map((h) => `<div class="list"><div class="item"><div class="top"><h2><a href="${url(h.link)}" target="_blank" rel="noopener noreferrer">${esc(h.ten)}</a></h2>${the("", h.goc)}</div><p>${esc(h.moTa)}</p></div><div class="item"><h3>Điểm giống turn</h3><p>${esc(h.giong)}</p></div><div class="item"><h3>Vai trò khi định giá</h3><p>${esc(h.vai)}</p></div></div>`).join("")}</div>`;
  }

  const TABS = [["tong-quan", "Tổng quan", veTongQuan], ["so-sanh", "So sánh song song", veSoSanh], ["bang-gia", "Bảng giá", veBangGia], ["thuong-hieu", "Thương hiệu", veThuongHieu]];
  function ve() {
    const t = TABS.find((x) => "#" + x[0] === location.hash) || TABS[0];
    $$("#tabs a").forEach((a) => { if (a.hash === "#" + t[0]) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    tip.hidden = true; t[2](); window.scrollTo(0, 0);
  }

  const tip = $("#tip");
  const hienTip = (e) => {
    const b = e.target.closest && e.target.closest("[data-tip]");
    if (!b) { tip.hidden = true; return; }
    tip.textContent = b.dataset.tip; tip.hidden = false;
    const r = b.getBoundingClientRect(), w = tip.offsetWidth;
    tip.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + "px";
    tip.style.top = Math.max(8, r.top - tip.offsetHeight - 6) + "px";
  };
  ["pointerover", "focusin", "click"].forEach((e) => document.addEventListener(e, hienTip));
  document.addEventListener("scroll", () => { tip.hidden = true; }, { passive: true });

  function batDau(nd) {
    R = nd.baoCao;
    SP = Object.fromEntries(R.sanPham.map((p) => [p.a, p]));
    $("#dang-nhap").hidden = true; $("#ung-dung").hidden = false;
    $("#ban-cap-nhat").textContent = "Số liệu " + R.ngay;
    $("#tabs").innerHTML = TABS.map((t) => `<a href="#${t[0]}">${t[1]}</a>`).join("");
    $("#tai-excel").onclick = () => {
      const link = URL.createObjectURL(new Blob([u8(nd.excel)], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }));
      const a = document.createElement("a");
      a.href = link; a.download = nd.tenFile; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(link), 10000);
    };
    window.addEventListener("hashchange", ve);
    ["click", "keydown", "touchstart"].forEach((e) => document.addEventListener(e, () => {
      const p = ss.get(KHOA_PHIEN);
      if (p && Date.now() - p.cuoi < NGHI_PHIEN) { p.cuoi = Date.now(); ss.set(KHOA_PHIEN, p); }
    }, { passive: true }));
    setInterval(() => { const p = docPhien(); if (!p || p.het || p.cu) { xoaPhien(); location.reload(); } }, 30000);
    ve();
  }

  (async () => {
    const p = docPhien();
    if (p && p.hs) {
      try { batDau(await moGoi(p.hs)); return; } catch (e) { console.error(e); }
    }
    if (p) xoaPhien();
    hienDangNhap(p && p.cu ? "Báo cáo vừa được cập nhật. Hãy đăng nhập lại." : p && p.het ? "Phiên đã hết hạn. Hãy đăng nhập lại." : "");
  })();
})();
