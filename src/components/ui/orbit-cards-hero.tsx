"use client";

import { useEffect, useLayoutEffect, useRef, type CSSProperties } from "react";

// Dựa trên component "orbit-cards-hero" (21st.dev), chỉnh cho Duy Web:
// - Bỏ font nhúng base64 (bản Latin, không có dấu tiếng Việt): dùng Inter + Newsreader từ Google Fonts (src/index.css).
// - Bỏ thanh menu riêng: site đã có Header.
// - Ảnh mẫu thay bằng ảnh thật của site; bỏ ảnh đại diện người lạ và số liệu "Trusted by 50,000+".
// Sân khấu cố định 1440x981, co giãn theo bề ngang. Dưới 768px: chữ nằm ngoài sân khấu, sân khấu chỉ cắt phần đầu + vòng thẻ.

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const MOBILE = "(max-width: 767px)";
// Vùng cắt trên mobile (toạ độ trong sân khấu 1440x981)
const CROP = { x: 300, y: 425, w: 840, h: 556 };

const IMG = {
  // Ảnh đầu người của bản gốc (CDN 21st.dev). Trước khi đưa lên thật nên thay bằng ảnh của Duy hoặc tải về public/.
  man: "https://cdn.21st.dev/video-assets/user_301d0tM3ttjC11Mt7h14MfjnxiI/b67bebc2-a070-486b-9ef5-9a4a3fbb885c.webp",
  m: "/du-an-mau/turn-apparel-hero.jpg",
  n: "/blog-images/crm-la-gi/so-khach-1.jpg",
  h: "/blog-images/website-la-gi/cover.png",
  s: "/blog-images/seo-la-gi/cover.png",
};

const CSS = `
:where(.oh *){box-sizing:border-box;margin:0;padding:0}
.oh{position:relative;width:100%;background:#f7f5f2;overflow:hidden}
.oh .oh-view{position:relative;width:100%;height:calc(981px * var(--oh-s,1));overflow:hidden}
.oh .oh-stage{position:absolute;left:0;top:0;width:1440px;height:981px;transform:scale(var(--oh-s,1));transform-origin:0 0;font-family:Inter,system-ui,sans-serif;color:#111;-webkit-font-smoothing:antialiased;line-height:normal;letter-spacing:normal;text-align:left;font-weight:400}
.oh a{color:inherit;text-decoration:none}
.oh .abs{position:absolute}
.oh .oh-m{display:none}

/* tiêu đề */
.oh .h1{left:0;right:0;top:64px;text-align:center;font-family:Newsreader,Georgia,serif;color:#121212}
.oh .h1 .l1{display:block;font-weight:500;font-size:96px;line-height:104px;font-variation-settings:'opsz' 72;letter-spacing:-.045em;word-spacing:.06em}
.oh .h1 .l2{display:block;font-style:italic;font-weight:400;font-size:92px;line-height:100px;font-variation-settings:'opsz' 72;letter-spacing:-.04em;word-spacing:.06em}
.oh .h1 .l2 em{font-style:inherit;color:#BC0202}
.oh .sub{left:0;right:0;top:288px;text-align:center;font-size:17px;line-height:25px;color:#77756f;letter-spacing:-.01em}
.oh .ctas{left:0;right:0;top:362px;display:flex;justify-content:center;gap:14px}
.oh .btn{height:50px;padding:0 26px;border-radius:25px;display:flex;align-items:center;justify-content:center;gap:10px;font-size:15.5px;font-weight:600;letter-spacing:-.015em;cursor:pointer;white-space:nowrap;transition:transform .25s,box-shadow .25s,background .25s}
.oh .btn svg{width:13px;height:13px;transition:transform .3s cubic-bezier(.3,1.4,.5,1)}
.oh .go{background:#BC0202;color:#fff;box-shadow:0 12px 26px -12px rgba(188,2,2,.7)}
.oh .go:hover{background:#830000}
.oh .go:hover svg{transform:translateX(3px)}
.oh .watch{background:#fdfcfa;color:#141414;box-shadow:inset 0 0 0 1px #e6e3de,0 6px 18px -12px rgba(0,0,0,.18)}
.oh .watch:hover{background:#fff}
.oh .watch i{width:22px;height:22px;border-radius:50%;background:#141414;display:grid;place-items:center}
.oh .watch i svg{width:11px;height:11px}

/* giữa: cái đầu trong vòng thẻ */
.oh .scene{left:0;top:0;width:1440px;height:981px;perspective:1980px;perspective-origin:907px 747px;pointer-events:none}
.oh .world{position:absolute;inset:0;transform-style:preserve-3d}
.oh .man{position:absolute;left:359px;top:462px;width:720px;height:537px;max-width:none;transform:translateZ(0)}
.oh .ringwrap{position:absolute;left:729px;top:689px;width:0;height:0;transform-style:preserve-3d}
.oh .orb{position:absolute;left:0;top:0;transform-style:preserve-3d;transform:rotateX(15.7deg) rotateZ(-2.8deg)}
.oh .spin,.oh .pnl{position:absolute;left:0;top:0;transform-style:preserve-3d}
.oh .path{position:absolute;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(30,30,30,.15);clip-path:inset(0 0 50% 0)}
.oh .st{position:absolute;overflow:hidden;transition:opacity .5s}
.oh .pn{position:absolute;left:0;top:0;border-radius:14px;overflow:hidden}
.oh .pn.glass{background:linear-gradient(100deg,#efefed,#f8f8f7 42%,#e3e3e1);box-shadow:inset 0 0 0 1px #fff,inset 0 -14px 24px rgba(0,0,0,.04)}
.oh .pn.tile{background:#ccc center/cover no-repeat;box-shadow:inset 0 0 0 2px rgba(255,255,255,.6)}
.oh .pn.drk{background:linear-gradient(90deg,#3a0000,#BC0202 65%,#e9c9c9)}
.oh .pn .ct{position:absolute;inset:0;transition:opacity .35s}
.oh .bk .pn .ct{opacity:0}
.oh .bk .pn,.oh .bk .pn.tile,.oh .bk .pn.drk{background:#ebebe9!important;box-shadow:none}
.oh .pn i{position:absolute;left:20px;top:50%;width:27px;height:27px;margin-top:-13.5px;border-radius:8px;display:grid;place-items:center;box-shadow:inset 0 1px 0 rgba(255,255,255,.55)}
.oh .pn i svg{width:13px;height:13px}
.oh .pn b{position:absolute;left:58px;font-size:19.5px;font-weight:600;letter-spacing:-.025em;color:#191919;line-height:20px;white-space:nowrap}
.oh .pn small{position:absolute;left:58px;font-size:10.4px;color:#7d7c79;letter-spacing:-.005em;white-space:nowrap}
.oh .ic-g{background:linear-gradient(150deg,#ff6b6b,#BC0202)}.oh .ic-p{background:linear-gradient(150deg,#d2c3ff,#9c84f4)}.oh .ic-o{background:linear-gradient(150deg,#ffc996,#ff964a)}.oh .ic-b{background:linear-gradient(150deg,#b9d4ff,#5e8ff0)}.oh .ic-k{background:linear-gradient(150deg,#a8f0de,#38c4a2)}.oh .ic-t{background:linear-gradient(150deg,#5a5a5a,#141414)}
.oh .lines{left:0;top:0;width:1440px;height:981px;pointer-events:none;overflow:visible}
.oh .lines path{fill:none;stroke:#cfcdc8;stroke-width:1.1}
.oh .lines .pulse{stroke:#BC0202;stroke-width:1.4;stroke-linecap:round;stroke-dasharray:26 600;animation:oh-pulse 5.5s cubic-bezier(.45,0,.3,1) 2.6s infinite both}
.oh .lines .pulse.r{animation-delay:4.4s}

/* thẻ nổi */
.oh .card{position:absolute;border-radius:24px;background:#fdfdfc;box-shadow:0 1px 0 rgba(255,255,255,.9) inset,0 0 0 1px rgba(0,0,0,.035),0 22px 40px -22px rgba(40,35,25,.28)}
.oh .cardL{left:110px;top:264px;width:211px;height:197px;transform:rotate(-6deg)}
.oh .cardR{left:1132px;top:366px;width:197px;height:185px;transform:rotate(8deg);border-radius:22px}
.oh .cardL .wave{position:absolute;left:30px;top:31px;width:33px;height:33px;border-radius:50%;background:#f6e5e5;display:flex;align-items:center;justify-content:center;gap:2.4px}
.oh .wave b{width:2px;border-radius:2px;background:#BC0202;animation:oh-eq 1.2s ease-in-out infinite}
.oh .wave b:nth-child(1){height:5px;animation-delay:-.2s}.oh .wave b:nth-child(2){height:11px;animation-delay:-.5s}.oh .wave b:nth-child(3){height:16px;animation-delay:-.1s}.oh .wave b:nth-child(4){height:11px;animation-delay:-.7s}.oh .wave b:nth-child(5){height:5px;animation-delay:-.35s}
.oh .card h4{position:absolute;font-size:17.5px;line-height:21px;font-weight:600;letter-spacing:-.025em;color:#151515}
.oh .card p{position:absolute;font-size:13.5px;line-height:17.5px;color:#8c8b88;letter-spacing:-.01em}
.oh .cardL h4{left:31px;top:82px}.oh .cardL p{left:31px;top:128px}
.oh .cardR h4{left:27px;top:80px}.oh .cardR p{left:27px;top:128px}
.oh .stack{position:absolute;left:30px;top:26px;display:flex}
.oh .stack i{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;box-shadow:0 0 0 2px #fdfdfc;margin-right:-8px}
.oh .stack i svg{width:14px;height:14px}
.oh .stack i.plus{background:#fff;font-style:normal;font-size:17px;font-weight:300;color:#222;box-shadow:0 4px 12px -4px rgba(0,0,0,.18),0 0 0 2px #fdfdfc}

/* huy hiệu xoay */
.oh .badge{left:1262px;top:150px;width:96px;height:96px}
.oh .badge .orb{width:96px;height:96px;animation:oh-spin 22s linear infinite}
.oh .badge text{font-family:Inter,sans-serif;font-size:8.4px;font-weight:600;letter-spacing:.16em;fill:#232323}
.oh .badge .star{position:absolute;left:33.5px;top:33.5px;width:29px;height:29px}

/* góc */
.oh .tl-line{left:84px;top:731px;width:29px;height:2px;background:#d9d7d2;border-radius:1px}
.oh .trusted{left:84px;top:747px;font-size:15.5px;line-height:20px;color:#8b8a87;letter-spacing:-.01em}
.oh .avs{left:84px;top:803px;display:flex}
.oh .avs i{width:34px;height:34px;border-radius:50%;background:#bbb center/cover;box-shadow:0 0 0 2.5px #f7f5f2;margin-right:-9px}
.oh .avs i.plus{background:#fff;display:grid;place-items:center;font-style:normal;font-size:20px;font-weight:300;color:#1d1d1d;box-shadow:0 6px 16px -6px rgba(0,0,0,.22),0 0 0 2.5px #f7f5f2}
.oh .br-star{left:1271px;top:771px;width:22px;height:24px}
.oh .br-line{left:1224px;top:814px;width:28px;height:2px;background:#d9d7d2;border-radius:1px}
.oh .calm{left:1270px;top:808px;font-size:16px;line-height:20px;color:#8b8a87;letter-spacing:-.01em}

/* chuyển động */
@keyframes oh-rise{from{opacity:0;translate:0 18px;filter:blur(12px)}to{opacity:1;translate:0 0;filter:blur(0)}}
@keyframes oh-head{from{opacity:0;transform:translateY(70px) scale(.96);filter:blur(14px)}to{opacity:1;transform:none;filter:none}}
@keyframes oh-popL{from{opacity:0;transform:rotate(-16deg) translate(-30px,20px) scale(.86);filter:blur(8px)}to{opacity:1;transform:rotate(-6deg);filter:none}}
@keyframes oh-popR{from{opacity:0;transform:rotate(18deg) translate(30px,20px) scale(.86);filter:blur(8px)}to{opacity:1;transform:rotate(8deg);filter:none}}
@keyframes oh-floatA{0%,100%{translate:0 0;rotate:0deg}50%{translate:0 -9px;rotate:-1.2deg}}
@keyframes oh-floatB{0%,100%{translate:0 0;rotate:0deg}50%{translate:0 -8px;rotate:1.4deg}}
@keyframes oh-draw{from{stroke-dashoffset:var(--len)}to{stroke-dashoffset:0}}
@keyframes oh-pulse{0%{stroke-dashoffset:26;opacity:0}8%{opacity:1}55%{opacity:1}70%,100%{stroke-dashoffset:-330;opacity:0}}
@keyframes oh-spin{to{transform:rotate(360deg)}}
@keyframes oh-twinkle{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(.78) rotate(45deg)}}
@keyframes oh-eq{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.45)}}
@keyframes oh-pop{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
@keyframes oh-ringin{from{transform:translateY(60px) scale(.72)}to{transform:none}}
@keyframes oh-facein{from{opacity:0}to{opacity:1}}

.oh .h1 .l1{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) .25s both}
.oh .h1 .l2{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) .42s both}
.oh .sub{animation:oh-rise .9s cubic-bezier(.2,.8,.2,1) .62s both}
.oh .ctas{animation:oh-rise .8s cubic-bezier(.2,.8,.2,1) .78s both}
.oh .man{animation:oh-head 1.5s cubic-bezier(.2,.8,.2,1) .45s both}
.oh .ringwrap{animation:oh-ringin 1.8s cubic-bezier(.2,.8,.2,1) .7s both}
.oh .st,.oh .path{animation:oh-facein 1.2s ease .9s both}
.oh .cardL{animation:oh-popL 1.1s cubic-bezier(.2,1.25,.35,1) 1.05s both}
.oh .cardR{animation:oh-popR 1.1s cubic-bezier(.2,1.25,.35,1) 1.2s both}
.oh .cardL .float{animation:oh-floatA 6s ease-in-out 2.2s infinite}
.oh .cardR .float{animation:oh-floatB 6.8s ease-in-out 2.6s infinite}
.oh .float{position:absolute;inset:0;border-radius:inherit}
.oh .lines .base{stroke-dasharray:var(--len);animation:oh-draw 1.3s cubic-bezier(.5,0,.2,1) 1.5s both}
.oh .badge{animation:oh-pop .9s cubic-bezier(.2,1.3,.4,1) 1s both}
.oh .badge .star,.oh .br-star{animation:oh-twinkle 4s ease-in-out 2s infinite}
.oh .corner{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) 1.25s both}
.oh .avs i{animation:oh-pop .6s cubic-bezier(.2,1.4,.4,1) both}
.oh .avs i:nth-child(1){animation-delay:1.4s}.oh .avs i:nth-child(2){animation-delay:1.48s}.oh .avs i:nth-child(3){animation-delay:1.56s}.oh .avs i:nth-child(4){animation-delay:1.64s}.oh .avs i:nth-child(5){animation-delay:1.74s}

/* ảnh chụp màn hình, ?still, giảm chuyển động: hiện bản đứng yên */
.oh.still *,.oh.still *::before{animation:none!important}
.oh.still .lines .pulse{display:none}
@media (prefers-reduced-motion: reduce){.oh *{animation:none!important}.oh .lines .pulse{display:none}}

/* mobile: chữ nằm ngoài, sân khấu chỉ cắt phần đầu + vòng thẻ */
@media ${MOBILE}{
  .oh .oh-m{display:block;padding:40px 20px 4px;text-align:center}
  .oh .oh-m .mt{font-family:Newsreader,Georgia,serif;color:#121212;font-size:34px;line-height:39px;letter-spacing:-.035em}
  .oh .oh-m .mt span{display:block;font-weight:500;font-variation-settings:'opsz' 72}
  .oh .oh-m .mt i{display:block;font-weight:400;font-variation-settings:'opsz' 72}
  .oh .oh-m .mt em{font-style:inherit;color:#BC0202}
  .oh .oh-m p{margin:16px auto 0;max-width:30em;font-size:15px;line-height:23px;color:#6f6d68}
  .oh .oh-m .mb{margin-top:22px;display:flex;flex-direction:column;gap:10px}
  .oh .oh-m .btn{width:100%;font-family:Inter,system-ui,sans-serif}
  .oh .oh-view{height:calc(${CROP.h}px * var(--oh-s,.4))}
  .oh .oh-stage{transform:scale(var(--oh-s,.4)) translate(-${CROP.x}px,-${CROP.y}px)}
  .oh .oh-stage .sub,.oh .oh-stage .ctas,.oh .cardL,.oh .cardR,.oh .lines,.oh .corner,.oh .avs,.oh .br-star,.oh .badge{visibility:hidden}
}
`;

const CHAT = '<svg viewBox="0 0 12 12"><path d="M6 1.3C3.2 1.3 1.2 3.1 1.2 5.4c0 1.2.6 2.3 1.6 3l-.4 2 2.1-1.1c.5.1 1 .2 1.5.2 2.8 0 4.8-1.8 4.8-4.1S8.8 1.3 6 1.3z" fill="#fff"/></svg>';
type Panel = [number, number, number, number, string, any?];
// [góc, cung, y, cao, loại, thêm]
const P: Panel[] = [
  [-18.1, 33.5, -34.3, 84.2, "card", ["ic-g", "Website", "Ngôi nhà riêng trên mạng."]],
  [-4.9, 30, 102, 74.5, "card", ["ic-p", "SEO", "Khách tự tìm thấy bạn."]],
  [47.3, 38.9, 43.6, 74.1, "card", ["ic-o", "CRM", "Không bỏ sót khách cũ."]],
  [-41.5, 29.6, 86.4, 89.7, "tile", "m"], [44.3, 29, 157.6, 75.6, "tile", "n"],
  [-103.8, 28, -30, 92, "card", ["ic-b", "Zalo OA", "Chăm khách đều tay."]], [112.6, 20.8, -22, 90, "drk"], [-105.2, 21, 90.9, 73, "tile", "h"],
  [-127.3, 16, 72.5, 78, "glass"], [115.5, 28, 120, 70, "card", ["ic-k", "Maps", "Khách gần tìm tới."]], [150, 30, -30, 92, "card", ["ic-t", "Quy trình", "Vẽ trước, mua sau."]],
  [178, 26, 70, 84, "tile", "s"], [-150, 22, -25, 100, "glass"], [-175, 18, 150, 50, "glass"],
];

function inner(k: string, x: any, W: string, H: number) {
  if (k === "card")
    return '<div class="pn glass" style="width:' + W + "px;height:" + H + 'px"><div class="ct"><i class="' + x[0] + '">' + CHAT + '</i><b style="top:' + (H / 2 - 21) + 'px">' + x[1] + '</b><small style="top:' + (H / 2 + 4) + 'px">' + x[2] + "</small></div></div>";
  if (k === "tile") return '<div class="pn tile" style="width:' + W + "px;height:" + H + "px;background-image:url(" + (IMG as any)[x] + ');background-position:50% 35%"></div>';
  return '<div class="pn ' + k + '" style="width:' + W + "px;height:" + H + 'px"></div>';
}

const Arrow = ({ d }: { d: string }) => (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);
const ChatIcon = () => (
  <svg viewBox="0 0 12 12"><path d="M6 1.3C3.2 1.3 1.2 3.1 1.2 5.4c0 1.2.6 2.3 1.6 3l-.4 2 2.1-1.1c.5.1 1 .2 1.5.2 2.8 0 4.8-1.8 4.8-4.1S8.8 1.3 6 1.3z" fill="#fff" /></svg>
);

export interface OrbitHeroProps {
  titleLine1?: string;
  /** Dòng nghiêng; phần trong `highlight` được tô đỏ. */
  titleLine2?: string;
  highlight?: string;
  /** Dùng "\n" để xuống dòng (chỉ trên máy tính). */
  subtitle?: string;
  primaryCta?: string;
  primaryHref?: string;
  secondaryCta?: string;
  secondaryHref?: string;
  /** Ảnh nhỏ góc trái dưới (ảnh bìa bài viết...). */
  thumbs?: string[];
  thumbsHref?: string;
  /** Số giây cho một vòng quay của vòng thẻ. */
  ringSeconds?: number;
  className?: string;
}

function Title2({ text, hl }: { text: string; hl?: string }) {
  if (!hl || !text.includes(hl)) return <>{text}</>;
  const [a, b] = text.split(hl);
  return <>{a}<em>{hl}</em>{b}</>;
}

export function OrbitHero({
  titleLine1 = "Chuyện web, kể cho",
  titleLine2 = "chủ doanh nghiệp dễ hiểu.",
  highlight = "chủ doanh nghiệp",
  subtitle = "Bạn không cần biết code. Nhưng nên hiểu đủ để không bị hớ khi làm web,\nkhông phụ thuộc người làm web, và tự quyết đúng cho doanh nghiệp mình.",
  primaryCta = "Đọc 3 bài đầu tiên",
  primaryHref = "#bat-dau",
  secondaryCta = "Hỏi Duy qua Zalo",
  secondaryHref = "https://zalo.me/0938415218",
  thumbs = [IMG.h, IMG.s, "/blog-images/crm-la-gi/cover.png", "/blog-images/domain-la-gi/cover.png"],
  thumbsHref = "/kien-thuc",
  ringSeconds = 46,
  className,
}: OrbitHeroProps) {
  const root = useRef<HTMLElement>(null);
  const spinRef = useRef<HTMLDivElement>(null);
  const ext = /^https?:/.test(secondaryHref) ? { target: "_blank", rel: "noopener noreferrer" } : {};

  // Co sân khấu 1440px theo bề ngang khung (mobile: theo vùng cắt 840px).
  useIsoLayoutEffect(() => {
    const el = root.current!;
    const mq = window.matchMedia(MOBILE);
    const set = (w: number) => el.style.setProperty("--oh-s", String(w / (mq.matches ? CROP.w : 1440)));
    const ro = new ResizeObserver(([e]) => set(e.contentRect.width));
    ro.observe(el);
    set(el.getBoundingClientRect().width);
    return () => ro.disconnect();
  }, []);

  // Vòng thẻ kính cong quanh cái đầu: mỗi thẻ cắt thành nhiều dải dọc đặt trên mặt trụ bán kính R nên trông cong.
  useIsoLayoutEffect(() => {
    const rootEl = root.current!, spin = spinRef.current!;
    if (navigator.webdriver || /[?&]still/.test(location.search) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) rootEl.classList.add("still");
    const R = 339, MAXSTEP = 3.4, SPEED = 360 / ringSeconds;
    spin.innerHTML = "";
    spin.parentNode!.querySelector(".path")?.remove();
    const path = document.createElement("div"); path.className = "path";
    path.style.cssText = "width:" + 2 * (R + 3) + "px;height:" + 2 * (R + 3) + "px;left:" + -(R + 3) + "px;top:" + -(R + 3) + "px;transform:translateY(-52px) rotateX(90deg)";
    spin.parentNode!.insertBefore(path, spin);
    const panels = P.map((p) => {
      const phi = p[0], arc = p[1], y = p[2], H = p[3], k = p[4], n = Math.ceil(arc / MAXSTEP), d = arc / n, rad = Math.PI / 180,
        W = R * arc * rad, slice = W / n, chord = 2 * R * Math.sin(d * rad / 2) + 1.2, el = document.createElement("div");
      let html = "";
      el.className = "pnl";
      for (let i = 0; i < n; i++) {
        const a = phi - arc / 2 + d * (i + .5);
        html += '<div class="st" style="width:' + chord.toFixed(2) + "px;height:" + H + "px;left:" + (-chord / 2).toFixed(2) + "px;top:" + (y - H / 2) + "px;transform:rotateY(" + a.toFixed(3) + "deg) translateZ(" + (R * Math.cos(d * rad / 2)).toFixed(2) + 'px)"><div style="position:absolute;top:0;left:' + (-(i * slice) - (chord - slice) / 2).toFixed(2) + 'px">' + inner(k, p[5], W.toFixed(1), H) + "</div></div>";
      }
      el.innerHTML = html; spin.appendChild(el);
      return { el, phi, back: null as boolean | null };
    });
    const place = (a: number) => {
      spin.style.transform = "rotateY(" + a.toFixed(2) + "deg)";
      panels.forEach((p) => { const b = Math.cos((p.phi + a) * Math.PI / 180) < 0.02; if (b !== p.back) { p.back = b; p.el.classList.toggle("bk", b); } });
    };
    place(0);
    if (rootEl.classList.contains("still")) return () => path.remove();
    let raf = 0;
    const t0 = performance.now();
    const f = (now: number) => { place((now - t0) / 1000 * SPEED); raf = requestAnimationFrame(f); };
    f(t0);
    return () => { cancelAnimationFrame(raf); path.remove(); };
  }, [ringSeconds]);

  const sub = subtitle.split("\n");
  return (
    <section ref={root} className={"oh" + (className ? " " + className : "")}>
      <style>{CSS}</style>

      {/* Chữ cho mobile (máy tính dùng chữ trong sân khấu) */}
      <div className="oh-m">
        <div className="mt" aria-hidden="true"><span>{titleLine1}</span><i><Title2 text={titleLine2} hl={highlight} /></i></div>
        <p>{sub.join(" ")}</p>
        <div className="mb">
          <a className="btn go" href={primaryHref}>{primaryCta} <Arrow d="M1.5 6h9M7 2.5L10.5 6 7 9.5" /></a>
          <a className="btn watch" href={secondaryHref} {...ext}><i><ChatIcon /></i>{secondaryCta}</a>
        </div>
      </div>

      <div className="oh-view">
        <div className="oh-stage">
          <h1 className="abs h1"><span className="l1">{titleLine1}</span><span className="l2"><Title2 text={titleLine2} hl={highlight} /></span></h1>
          <p className="abs sub">{sub.map((l, i) => (<span key={i}>{i > 0 && <br />}{l}</span>))}</p>
          <div className="abs ctas">
            <a className="btn go" href={primaryHref}>{primaryCta} <Arrow d="M1.5 6h9M7 2.5L10.5 6 7 9.5" /></a>
            <a className="btn watch" href={secondaryHref} {...ext}><i><ChatIcon /></i>{secondaryCta}</a>
          </div>

          <svg className="abs lines" viewBox="0 0 1440 981" aria-hidden="true">
            <path className="base" style={{ "--len": "240" } as CSSProperties} d="M219 446C219 520 262 598 420 612" />
            <path className="base" style={{ "--len": "230" } as CSSProperties} d="M1216 548C1214 604 1176 646 1016 662" />
            <path className="pulse" d="M219 446C219 520 262 598 420 612" />
            <path className="pulse r" d="M1216 548C1214 604 1176 646 1016 662" />
          </svg>
          <div className="abs scene" aria-hidden="true"><div className="world">
            <img className="man" src={IMG.man} alt="" />
            <div className="ringwrap"><div className="orb"><div className="spin" ref={spinRef} /></div></div>
          </div></div>

          <div className="card cardL" aria-hidden="true"><div className="float">
            <span className="wave"><b /><b /><b /><b /><b /></span>
            <h4>Từ khách hỏi<br />tới khách mua.</h4>
            <p>Web, SEO, CRM chạy<br />chung một mạch.</p>
          </div></div>
          <a className="card cardR" href={secondaryHref} {...ext} aria-label={secondaryCta}><span className="float">
            <span className="stack">
              <i style={{ background: "#BC0202" }}><Arrow d="M6 1.2a4.8 4.8 0 100 9.6 4.8 4.8 0 000-9.6zM1.2 6h9.6M6 1.2c1.5 1.6 1.5 8 0 9.6M6 1.2c-1.5 1.6-1.5 8 0 9.6" /></i>
              <i style={{ background: "#141414", color: "#fff" }}><Arrow d="M5.2 8.8a3.6 3.6 0 110-7.2 3.6 3.6 0 010 7.2zM7.8 7.8l2.8 2.8" /></i>
              <i style={{ background: "#f1e7e6", color: "#BC0202" }}><Arrow d="M4 5.2a1.8 1.8 0 100-3.6 1.8 1.8 0 000 3.6zM1 10.4c0-1.8 1.4-3 3-3s3 1.2 3 3M8.2 5.4a1.5 1.5 0 100-3M9 7.6c1.2.3 2 1.3 2 2.8" /></i>
              <i className="plus">+</i>
            </span>
            <h4>Có câu hỏi?<br />Hỏi Duy nhé.</h4>
            <p>Nhắn Zalo, mình trả<br />lời bằng lời dễ hiểu.</p>
          </span></a>

          <div className="abs badge" aria-hidden="true">
            <svg className="orb" viewBox="0 0 96 96"><defs><path id="oh-circ" d="M48 48m-38 0a38 38 0 1 1 76 0a38 38 0 1 1 -76 0" /></defs>
              <text><textPath href="#oh-circ" startOffset="0" textLength="236">CHUYỆN WEB • CHO CHỦ DOANH NGHIỆP •</textPath></text></svg>
            <svg className="star" viewBox="-15 -15 30 30"><path d="M0-15C1-4 3-1.6 13 0C3 1.6 1 4 0 15C-1 4-3 1.6-13 0C-3-1.6-1-4 0-15Z" fill="#BC0202" /></svg>
          </div>

          <span className="abs tl-line corner" />
          <p className="abs trusted corner">Bài viết dễ hiểu,<br />đọc miễn phí.</p>
          <a className="abs avs" href={thumbsHref} aria-label="Xem kho kiến thức">
            {thumbs.map((a) => <i key={a} style={{ backgroundImage: `url(${a})` }} />)}<i className="plus">+</i>
          </a>

          <svg className="abs br-star" viewBox="-11 -12 22 24" aria-hidden="true"><path d="M0-12C.8-3.2 2.4-1.2 10 0C2.4 1.2.8 3.2 0 12C-.8 3.2-2.4 1.2-10 0C-2.4-1.2-.8-3.2 0-12Z" fill="#141414" /></svg>
          <span className="abs br-line corner" />
          <p className="abs calm corner">Bớt rối.<br />Hiểu đủ để tự quyết.</p>
        </div>
      </div>
    </section>
  );
}

export default OrbitHero;
