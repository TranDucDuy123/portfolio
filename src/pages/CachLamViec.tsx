import type React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Meta from "../components/Meta";
import { socialConfig } from "../config/social";

// Ba trang giới thiệu cách Duy làm việc và các kênh của Duy.
// Vai trò: người xem video/bài của Duy ở kênh khác, lên Google tìm thì gặp trang này và bài gốc.

type Muc = { tieuDe: string; noiDung: (string | string[])[] };

function Khung({ nhan, tieuDe, moDau, muc, children }: { nhan: string; tieuDe: string; moDau: string; muc: Muc[]; children?: React.ReactNode }) {
  const lienKet = [
    { to: "/cach-lam-viec", label: "Cách Duy làm việc" },
    { to: "/kenh-cua-anh-chi", label: "Duy dùng kênh của anh chị thế nào" },
    { to: "/kenh-cua-duy", label: "Duy ở đâu, kênh nào làm gì" },
  ];
  return (
    <div className="bg-white min-h-screen">
      <section className="bg-brand-light py-14 sm:py-16 border-b border-gray-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <span className="text-[10px] font-mono font-black uppercase tracking-[0.25em] text-brand-primary">{nhan}</span>
          <h1 className="font-display font-black text-3xl sm:text-4xl text-brand-dark mt-3 tracking-tight uppercase leading-tight">{tieuDe}</h1>
          <div className="w-16 h-1 bg-brand-primary mt-5"></div>
          <p className="mt-5 text-sm sm:text-base text-gray-600 leading-relaxed">{moDau}</p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-10">
          {muc.map((m, i) => (
            <div key={m.tieuDe}>
              <h2 className="font-display font-black text-lg sm:text-xl text-brand-dark uppercase tracking-tight">
                {i + 1}. {m.tieuDe}
              </h2>
              <div className="mt-3 space-y-3 text-sm sm:text-base text-gray-700 leading-relaxed">
                {m.noiDung.map((p, j) =>
                  Array.isArray(p) ? (
                    <ul key={j} className="list-disc pl-5 space-y-1.5">
                      {p.map((x) => <li key={x}>{x}</li>)}
                    </ul>
                  ) : (
                    <p key={j}>{p}</p>
                  ),
                )}
              </div>
            </div>
          ))}

          {children}

          <div className="bg-brand-light border-l-4 border-brand-primary p-5 sm:p-6">
            <p className="font-display font-black text-brand-dark uppercase tracking-tight">Muốn hỏi riêng việc của anh chị?</p>
            <p className="mt-2 text-sm text-gray-700 leading-relaxed">
              Nhắn mình qua Zalo, kể ngắn công việc đang vướng ở đâu. Mình trả lời trực tiếp, không qua tổng đài.
            </p>
            <a
              href={socialConfig.zalo}
              className="mt-4 inline-flex items-center rounded-sm bg-brand-primary hover:bg-brand-secondary text-white px-5 py-3 text-xs font-bold uppercase tracking-wider"
            >
              Nhắn Duy qua Zalo <ArrowRight className="h-4 w-4 ml-2" />
            </a>
          </div>

          <div className="border-t border-gray-200 pt-6 text-sm text-gray-600 flex flex-wrap gap-x-4 gap-y-2">
            {lienKet.map((l) => (
              <Link key={l.to} to={l.to} className="text-brand-primary font-semibold underline underline-offset-2">
                {l.label}
              </Link>
            ))}
            <Link to="/blog" className="text-brand-primary font-semibold underline underline-offset-2">Đọc các bài gốc</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export function CachLamViec() {
  const muc: Muc[] = [
    {
      tieuDe: "Vận hành trước, công cụ sau",
      noiDung: [
        "Mình giúp doanh nghiệp vận hành gọn hơn bằng công nghệ và AI. Nhưng mình không bắt đầu bằng phần mềm. Mình bắt đầu bằng việc hỏi: một đơn hàng, một khách mới, một yêu cầu đi qua công ty anh chị như thế nào, ai cầm, ghi ở đâu, chậm ở khâu nào.",
        "Khi đã thấy chỗ tắc, mới chọn công cụ. Có khi là website, có khi là một bảng quản lý đơn, có khi là một bước AI làm thay việc chép tay. Có khi chỉ cần sắp lại cách làm, chưa cần mua gì.",
      ],
    },
    {
      tieuDe: "Các bước làm việc",
      noiDung: [
        [
          "Nghe: anh chị nhắn Zalo hoặc điền phiếu nhu cầu ngắn. Mình hỏi thêm cho rõ việc đang vướng.",
          "Gọi 15 phút: nói chuyện trực tiếp để mình hiểu cách công ty đang chạy, anh chị hiểu mình làm được gì và không làm được gì.",
          "Đề xuất: mình gửi một trang đề xuất riêng, ghi rõ làm phần nào trước, vì sao, chi phí và thời gian.",
          "Làm từng phần: làm xong phần nào, anh chị xem và duyệt phần đó rồi mới đi tiếp. Không làm một lèo rồi mới cho xem.",
          "Bàn giao: tài khoản, mật khẩu, tài liệu đứng tên anh chị. Có hướng dẫn để nhân viên tự dùng được.",
          "Theo sau: sau bàn giao vẫn hỏi được. Cái gì chạy chưa ổn thì chỉnh.",
        ],
      ],
    },
    {
      tieuDe: "Dùng AI thế nào",
      noiDung: [
        "AI được dùng ở những việc lặp lại và có người kiểm lại: soạn nháp, tóm tắt, phân loại, chép dữ liệu từ chỗ này sang chỗ khác. Quyết định cuối cùng vẫn là của người.",
        "Dữ liệu khách hàng, giá, hợp đồng của anh chị không đưa vào công cụ AI công cộng khi chưa thống nhất. Khi làm mẫu, mình dùng dữ liệu giả.",
        "Mình nói thẳng chỗ AI chưa làm tốt. Việc nào AI làm không chắc thì mình không bán việc đó.",
      ],
    },
    {
      tieuDe: "Những điều mình giữ",
      noiDung: [
        [
          "Nói giá và phạm vi trước khi làm, không phát sinh mà không báo.",
          "Không khoá anh chị vào mình: tài khoản, tên miền, dữ liệu là của anh chị.",
          "Việc nào mình không giỏi, mình nói và giới thiệu người làm tốt hơn.",
        ],
      ],
    },
  ];
  return (
    <>
      <Meta
        title="Cách Duy làm việc với doanh nghiệp"
        description="Đức Duy giúp doanh nghiệp vận hành gọn hơn bằng công nghệ và AI: hỏi cách công ty đang chạy trước, chọn công cụ sau, làm từng phần và bàn giao đứng tên anh chị."
        slug="cach-lam-viec"
      />
      <Khung
        nhan="🤝 LÀM VIỆC CÙNG DUY"
        tieuDe="Cách Duy làm việc"
        moDau="Nếu anh chị biết mình qua một video hay một bài viết, đây là cách mình làm việc khi ngồi vào việc thật của doanh nghiệp: bắt đầu từ đâu, đi qua những bước nào, và những điều mình giữ."
        muc={muc}
      />
    </>
  );
}

export function KenhCuaAnhChi() {
  const muc: Muc[] = [
    {
      tieuDe: "Mình xin quyền, không xin mật khẩu",
      noiDung: [
        "Khi làm fanpage, website, Google Search Console hay Google Business của anh chị, mình xin được thêm vào với vai trò quản trị hoặc biên tập. Anh chị vẫn là chủ, có thể gỡ mình ra bất cứ lúc nào.",
        "Chỉ khi nền tảng không có cách phân quyền, mình mới dùng tài khoản anh chị cấp, và đề nghị anh chị đổi mật khẩu sau khi xong việc.",
      ],
    },
    {
      tieuDe: "Đăng gì cũng qua anh chị duyệt",
      noiDung: [
        "Bài fanpage, bài web, video đều được soạn trước và gửi anh chị xem bản xem trước. Anh chị đồng ý mới lên lịch đăng.",
        "Giá, khuyến mãi, cam kết, số liệu, hình khách hàng: chỉ đăng khi anh chị xác nhận. Mình không tự thêm.",
        "Bài đăng mang tên và giọng của thương hiệu anh chị, không gắn tên mình vào.",
      ],
    },
    {
      tieuDe: "Tin nhắn khách hàng",
      noiDung: [
        "Mình có thể đọc và tổng hợp tin nhắn trên fanpage: ai hỏi giá, ai để lại số điện thoại, ai chưa được trả lời. Bản tổng hợp gửi anh chị để người bán hàng xử lý.",
        "Mình không tự trả lời khách thay anh chị, trừ khi hai bên đã thống nhất kịch bản và người phụ trách.",
      ],
    },
    {
      tieuDe: "Dữ liệu và AI",
      noiDung: [
        "Không gắn tài khoản hay khoá AI cá nhân của mình vào website, fanpage của anh chị.",
        "Không đưa danh sách khách hàng, số điện thoại, giá nhập của anh chị vào công cụ AI công cộng.",
      ],
    },
    {
      tieuDe: "Báo cáo và kết thúc",
      noiDung: [
        "Cuối tháng anh chị nhận báo cáo: đã đăng gì, bài nào được xem nhiều, bao nhiêu người nhắn hỏi, tháng sau nên làm gì.",
        "Khi ngừng hợp tác, mình bàn giao lịch đăng, hình ảnh, tài liệu, rồi tự rời khỏi các trang của anh chị. Anh chị kiểm lại quyền là xong.",
      ],
    },
  ];
  return (
    <>
      <Meta
        title="Duy dùng fanpage, website của anh chị thế nào"
        description="Khi Đức Duy chăm fanpage, website, Google của doanh nghiệp: xin quyền thay vì mật khẩu, mọi bài đăng qua anh chị duyệt, không trả lời khách thay, báo cáo hằng tháng và bàn giao sạch khi kết thúc."
        slug="kenh-cua-anh-chi"
      />
      <Khung
        nhan="🔑 KÊNH CỦA ANH CHỊ"
        tieuDe="Duy dùng kênh của anh chị thế nào"
        moDau="Giao fanpage, website hay tài khoản Google cho người ngoài làm là chuyện cần tin nhau. Đây là những gì mình làm và không làm khi được anh chị giao kênh."
        muc={muc}
      />
    </>
  );
}

export function KenhCuaDuy() {
  const muc: Muc[] = [
    {
      tieuDe: "Mọi thứ bắt đầu từ một bài viết",
      noiDung: [
        "Mỗi chủ đề mình viết thành bài đầy đủ trên duyweb.info.vn trước. Video và bài trên các kênh khác được cắt ra từ bài đó, nên nói cùng một ý, cùng ví dụ.",
        "Anh chị xem một video ngắn của mình rồi lên Google tìm lại thì bài gốc ở đây, có đủ ví dụ, bảng, hình và các bước.",
      ],
    },
    {
      tieuDe: "Mỗi kênh làm một việc",
      noiDung: [
        [
          "TikTok: video 30 đến 60 giây, mỗi video một việc: một chỗ vận hành hay tắc, một việc AI làm được, một công cụ dùng thế nào. Xem nhanh để biết có nên tìm hiểu tiếp.",
          "YouTube: video dài hơn, giải thích kỹ và làm mẫu từng bước trên màn hình. Hợp khi anh chị đang tính làm thật.",
          "Facebook cá nhân: nơi mình kể chuyện làm việc hằng ngày, chuyện khách, chuyện mình làm sai rồi sửa. Hỏi trong bình luận là mình trả lời.",
          "Fanpage Duy Web: bản gọn của các bài viết, tiện theo dõi.",
          "Zalo: nói chuyện riêng. Mình không gửi tin hàng loạt; chỉ trả lời người nhắn và gửi đúng bài anh chị đang cần.",
          "Website này: bài gốc, tài liệu, checklist, và cách làm việc với mình.",
        ],
      ],
    },
    {
      tieuDe: "Nói về chuyện gì",
      noiDung: [
        [
          "Vận hành doanh nghiệp: đơn hàng, kho, chăm khách, giao việc, những chỗ chủ phải ôm hết.",
          "AI trong doanh nghiệp: việc cụ thể AI làm được, ở khâu nào, cần người kiểm lại ở đâu.",
          "Công nghệ nền: website, tên miền, Google, những thứ doanh nghiệp nên tự nắm.",
        ],
        "Nói bằng lời bình thường, có cảnh thật, không dùng chữ khó khi không cần.",
      ],
    },
  ];
  return (
    <>
      <Meta
        title="Đức Duy trên TikTok, YouTube, Facebook, Zalo"
        description="Đức Duy nói về vận hành doanh nghiệp, công nghệ và AI trên TikTok, YouTube, Facebook, Zalo. Mỗi kênh làm một việc, bài gốc đầy đủ nằm ở duyweb.info.vn."
        slug="kenh-cua-duy"
      />
      <Khung
        nhan="📍 DUY Ở ĐÂU"
        tieuDe="Duy ở đâu, kênh nào làm gì"
        moDau="Mình là Duy, giúp doanh nghiệp vận hành gọn hơn bằng công nghệ và AI. Mình chia sẻ trên nhiều kênh; trang này nói rõ mỗi kênh để làm gì và tìm bài gốc ở đâu."
        muc={muc}
      >
        <div className="flex flex-wrap gap-3">
          {[
            { href: socialConfig.youtube, label: "YouTube @ducduyweb" },
            { href: socialConfig.facebookPersonal, label: "Facebook cá nhân" },
            { href: socialConfig.facebookFanpage, label: "Fanpage Duy Web" },
            { href: socialConfig.zalo, label: "Zalo" },
          ].map((k) => (
            <a key={k.label} href={k.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-sm border border-brand-dark px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-brand-dark hover:bg-brand-dark hover:text-white">
              {k.label}
            </a>
          ))}
        </div>
      </Khung>
    </>
  );
}
