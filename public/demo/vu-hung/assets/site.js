/* Vũ Hưng HVAC - M&E · hiệu ứng demo */
(() => {
  const B = "/demo/vu-hung/";
  const page = document.body.dataset.page || "home";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* header */
  const nav = [["gioi-thieu", "Giới thiệu"], ["#dich-vu", "Dịch vụ"], ["du-an-mau", "Dự án"], ["khach-hang", "Khách hàng"], ["bao-gia-vrv", "Tin tức"], ["#lien-he", "Liên hệ"]];
  const href = (k) => k.startsWith("#") ? (page === "home" ? k : B + k) : B + k + ".html";
  document.body.insertAdjacentHTML("afterbegin", `
  <header class="hd" id="hd"><div class="wrap">
    <a class="logo" href="${B}"><img src="${B}assets/img/logo.png" alt="Logo VH Company"><span>VH COMPANY<br>HVAC - M&amp;E</span></a>
    <nav class="nav" id="nav">${nav.map(([k, t]) => `<a href="${href(k)}" class="${k === page ? "on" : ""}">${t}</a>`).join("")}</nav>
    <a class="btn btn-or" href="#lien-he">Nhận báo giá →</a>
    <button class="burger" id="burger" aria-label="Mở menu">☰</button>
  </div></header>`);
  $("#burger").onclick = () => $("#nav").classList.toggle("open");

  /* footer + nút nổi */
  document.body.insertAdjacentHTML("beforeend", `
  <footer class="ft" id="lien-he"><div class="wrap">
    <div class="ft-g">
      <div><img src="${B}assets/img/logo.png" alt="" width="56" height="56" style="border-radius:8px">
        <p class="co">CÔNG TY TNHH M&amp;E VŨ HƯNG</p>
        <p>299/10/1A Đường 89, Ấp Cây Da A, Xã Củ Chi, TP.HCM<br>MST: 0319675448</p>
        <p style="margin-top:14px"><a class="btn btn-ol" href="${B}gioi-thieu.html">Xem hồ sơ năng lực</a></p></div>
      <div><h4>Dịch vụ</h4><ul><li>Điều hòa VRV/VRF</li><li>Chiller, ống gió</li><li>Cơ điện M&amp;E nhà xưởng</li><li>Điện nước nhà phố</li><li>Bảo trì, sửa chữa</li></ul></div>
      <div><h4>Liên hệ</h4><ul><li>Hotline: 09xx xxx xxx</li><li>Zalo: 09xx xxx xxx</li><li>lienhe@[tenmien].vn</li><li>Hỗ trợ ngoài giờ, cuối tuần</li></ul></div>
      <div><h4>Để lại số, kỹ thuật gọi lại</h4>
        <form data-demo><input class="inp" placeholder="Số điện thoại" required>
        <select class="inp"><option>Hạng mục cần thi công</option><option>VRV/VRF</option><option>Chiller</option><option>Ống gió, thông gió</option><option>Cơ điện M&amp;E</option><option>Bảo trì</option></select>
        <select class="inp"><option>Khu vực công trình</option><option>TP.HCM</option><option>Đồng Nai</option><option>An Giang</option><option>Khác</option></select>
        <button class="btn btn-nv">Gọi lại cho tôi</button><div class="ok-msg">Bản demo: form chưa gửi đi đâu. Khi chạy thật, kỹ thuật sẽ gọi lại.</div></form></div>
    </div>
    <div class="ft-b"><span>© 2026 Công ty TNHH M&amp;E Vũ Hưng · Vũ Hưng HVAC - M&amp;E</span><span>Bản demo giao diện · thiết kế bởi Duy Web</span></div>
  </div></footer>
  <div class="fab"><button class="up" id="up" aria-label="Lên đầu trang">↑</button><a class="zalo" href="#lien-he" aria-label="Chat Zalo">Zalo</a><a class="call" href="tel:0900000000" aria-label="Gọi điện">☎</a></div>
  <div class="demo-tag"><b>Bản demo</b> · ảnh là công trình thật của Vũ Hưng; số liệu [xx] và tên khách là nội dung mẫu. <a href="${B}thuyet-minh.html" style="color:#8EC5FF;text-decoration:underline">Xem thuyết minh thiết kế</a></div>`);

  /* đường gió (lấy từ nét vút logo) */
  const swoosh = (dark) => {
    let d = "";
    for (let k = 0; k < 9; k++) { const o = k * 16; d += `M${420 + o * 2} 1002C700 ${962 - o} 820 ${550 - o} 1002 ${180 + o}`; }
    const c = dark ? "255,255,255" : "11,77,162";
    return `<svg viewBox="0 0 1000 1000" preserveAspectRatio="none"><defs><linearGradient id="g${dark ? 1 : 0}" x1="0" x2="1"><stop offset="0" stop-color="rgba(${c},0)"/><stop offset=".5" stop-color="rgba(${c},${dark ? .28 : .3})"/><stop offset="1" stop-color="rgba(${c},.16)"/></linearGradient></defs><path d="${d}" stroke="url(#g${dark ? 1 : 0})" vector-effect="non-scaling-stroke"/></svg>`;
  };
  $$("[data-sw]").forEach((el) => el.insertAdjacentHTML("afterbegin", `<div class="swoosh ${el.dataset.sw}">${swoosh(el.classList.contains("bg-navy") || el.classList.contains("pbanner"))}</div>`));
  $$(".swoosh svg").forEach((s) => { s.style.width = "100%"; s.style.height = "100%"; });

  /* cuộn: header trắng, hero thu nhỏ, nút lên đầu */
  const hd = $("#hd"), up = $("#up"), hero = $(".hero");
  const onScroll = () => {
    const y = scrollY;
    hd.classList.toggle("solid", y > 40);
    up.classList.toggle("show", y > 600);
    if (hero) hero.style.setProperty("--p", Math.min(1, y / 380).toFixed(3));
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  up.onclick = () => scrollTo({ top: 0, behavior: "smooth" });

  /* hero slider */
  const slides = $$(".slide"), dots = $$(".dots button");
  if (slides.length) {
    let i = 0, t;
    const show = (n) => {
      i = (n + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle("on", k === i));
      dots.forEach((d, k) => { d.classList.remove("on"); void d.offsetWidth; d.classList.toggle("on", k === i); });
      clearTimeout(t); t = setTimeout(() => show(i + 1), 6000);
    };
    dots.forEach((d, k) => (d.onclick = () => show(k)));
    show(0);
  }

  /* xuất hiện khi cuộn + đếm số */
  const count = (el) => {
    const end = +el.dataset.count, suf = el.dataset.suf || "", t0 = performance.now();
    const step = (t) => { const p = Math.min(1, (t - t0) / 1600); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suf; if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    if (e.target.dataset.count) count(e.target);
    io.unobserve(e.target);
  }), { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  $$("[data-r],[data-count]").forEach((el) => io.observe(el));
  $$("[data-stagger]").forEach((p) => [...p.children].forEach((c, k) => { c.setAttribute("data-r", c.getAttribute("data-r") || ""); c.style.transitionDelay = k * 0.09 + "s"; io.observe(c); }));

  /* dịch vụ: rê chuột đổi ảnh */
  $$(".svc").forEach((w) => {
    const items = $$(".svc-list a", w), pics = $$(".svc-pic img", w), cap = $(".svc-pic .cap", w);
    const set = (k) => { items.forEach((a, j) => a.classList.toggle("on", j === k)); pics.forEach((p, j) => p.classList.toggle("on", j === k)); if (cap) cap.textContent = items[k].dataset.cap || ""; };
    items.forEach((a, k) => a.addEventListener("mouseenter", () => set(k)));
    set(0);
  });

  /* dự án: dải mở rộng */
  $$(".acc").forEach((w) => { const it = $$("a", w); it.forEach((a) => a.addEventListener("mouseenter", () => it.forEach((b) => b.classList.toggle("on", b === a)))); });

  /* băng chuyền thiết bị */
  $$(".car").forEach((w) => {
    const tr = $(".car-track", w);
    $$("[data-dir]", w).forEach((b) => (b.onclick = () => tr.scrollBy({ left: (+b.dataset.dir) * (tr.clientWidth / 3 + 8), behavior: "smooth" })));
  });

  /* lọc logo khách */
  $$(".flt").forEach((f) => $$(".chip", f).forEach((c) => (c.onclick = () => {
    $$(".chip", f).forEach((x) => x.classList.toggle("on", x === c));
    $$(".logo-g .it").forEach((it) => it.classList.toggle("hide", c.dataset.f !== "all" && it.dataset.f !== c.dataset.f));
  })));

  /* mục lục bài viết */
  const toc = $$(".toc nav a");
  if (toc.length) {
    const hs = toc.map((a) => $(a.getAttribute("href")));
    addEventListener("scroll", () => { let k = 0; hs.forEach((h, j) => { if (h && h.getBoundingClientRect().top < 160) k = j; }); toc.forEach((a, j) => a.classList.toggle("on", j === k)); }, { passive: true });
  }

  /* form demo */
  $$("form[data-demo]").forEach((f) => f.addEventListener("submit", (e) => { e.preventDefault(); f.classList.add("sent"); }));

  /* ảnh công trình thật: nhãn + khung góc + lớp màu */
  $$('img[src*="/img/real/"]').forEach(function(im){
    var p=im.parentElement; if(!p||im.closest('.news-l')||im.closest('.pbanner'))return;
    if(getComputedStyle(p).position==='static')p.style.position='relative';
    if(!im.closest('.slide')&&!im.closest('.svc-pic'))p.classList.add('rimg');
    if(im.hasAttribute('data-frame')){['a','b'].forEach(function(k){var i=document.createElement('i');i.className='cm '+k;p.appendChild(i);});}
    if(p.querySelector(':scope>.rt'))return;
    var t=document.createElement('span');t.className='rt';
    t.textContent=im.closest('.slide')?'Ảnh công trình thật · Vũ Hưng':'Ảnh thật';p.appendChild(t);
  });
})();
