import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Meta from "../components/Meta";
import { socialConfig } from "../config/social";

// Chính sách quyền riêng tư + hướng dẫn xoá dữ liệu của ứng dụng Meta "DuyWeb Len Lich"
// (công cụ C:\Content\_cong-cu\dang-meta). Meta yêu cầu hai link công khai này để đăng ứng dụng.
// Công cụ đổi cách đọc hoặc lưu dữ liệu thì sửa trang này và CAP_NHAT.

const CAP_NHAT = "30/12/2026";
const APP = "DuyWeb Len Lich";

type Muc = { id?: string; tieuDe: string; noiDung: (string | string[])[] };

const lienHe = `email ${socialConfig.email} hoặc Zalo / điện thoại ${socialConfig.phoneDisplay}`;

const muc: Muc[] = [
  {
    tieuDe: "Ứng dụng này là gì",
    noiDung: [
      `"${APP}" là công cụ nội bộ do Đức Duy (Đức Duy Web) làm và quản lý, chạy trên máy tính của Đức Duy. Công cụ dùng để lên lịch đăng bài, xem số liệu bài đăng và tổng hợp tin nhắn cho các fanpage mà chủ fanpage đã giao quyền cho Đức Duy.`,
      "Ứng dụng không mở cho người ngoài đăng ký hay đăng nhập.",
      `Liên hệ về dữ liệu cá nhân: ${lienHe}. Địa chỉ: ${socialConfig.address}.`,
    ],
  },
  {
    tieuDe: "Ứng dụng đọc dữ liệu gì",
    noiDung: [
      "Chỉ với những fanpage đã giao quyền, ứng dụng có thể đọc:",
      [
        "Thông tin fanpage: tên, mã trang, tài khoản Instagram gắn với trang, và mã truy cập (token) do Meta cấp.",
        "Bài đăng của fanpage và số liệu của bài: lượt tiếp cận, cảm xúc, bình luận, chia sẻ.",
        "Tin nhắn khách gửi tới fanpage: tên hiển thị, nội dung, thời điểm gửi, và số điện thoại nếu khách tự để lại trong tin nhắn.",
      ],
      "Ứng dụng không đọc trang cá nhân, danh sách bạn bè hay tin nhắn riêng của bạn với người khác.",
    ],
  },
  {
    tieuDe: "Dùng dữ liệu vào việc gì",
    noiDung: [
      [
        "Đăng và hẹn giờ những bài chủ fanpage đã duyệt.",
        "Làm báo cáo kết quả bài đăng cho chủ fanpage.",
        "Tổng hợp tin nhắn chưa được trả lời hoặc có nhu cầu mua, để người bán hàng của fanpage liên hệ lại.",
      ],
      "Ứng dụng không tự trả lời tin nhắn. Dữ liệu không được dùng để quảng cáo cho bên khác.",
    ],
  },
  {
    tieuDe: "Lưu ở đâu, ai được xem",
    noiDung: [
      "Mã truy cập và các bản tổng hợp được lưu trên máy tính của Đức Duy. Bản tổng hợp tin nhắn chỉ gửi cho chủ của chính fanpage đó.",
      "Khi cần tóm tắt, Đức Duy có thể dùng trợ lý AI (Claude của Anthropic). Khi đó phần nội dung cần tóm tắt được gửi tới Anthropic để xử lý.",
      "Mình không bán, không cho thuê dữ liệu, và không chia sẻ cho bên nào khác ngoài các trường hợp trên, trừ khi pháp luật yêu cầu.",
    ],
  },
  {
    tieuDe: "Giữ dữ liệu bao lâu",
    noiDung: [
      "Dữ liệu được giữ trong thời gian Đức Duy còn chăm fanpage. Khi ngừng hợp tác, mã truy cập và bản tổng hợp tin nhắn của fanpage đó được xoá, trừ phần pháp luật buộc phải giữ.",
      "Bạn có thể yêu cầu xoá sớm hơn theo hướng dẫn ở mục tiếp theo.",
    ],
  },
  {
    id: "xoa-du-lieu",
    tieuDe: "Hướng dẫn xoá dữ liệu",
    noiDung: [
      "Nếu bạn từng nhắn tin cho một fanpage do Đức Duy chăm:",
      [
        `Gửi yêu cầu tới ${socialConfig.email}, tiêu đề "Xoá dữ liệu", hoặc nhắn Zalo ${socialConfig.phoneDisplay}.`,
        "Ghi tên fanpage bạn đã nhắn, tên Facebook của bạn, và số điện thoại nếu bạn đã để lại.",
        "Mình xoá phần dữ liệu đang giữ trong vòng 30 ngày và báo lại khi xong.",
      ],
      "Việc này xoá dữ liệu ở phía Đức Duy. Tin nhắn gốc vẫn nằm trên Messenger; bạn có thể tự xoá ở đó hoặc liên hệ fanpage.",
      "Nếu bạn là chủ fanpage và muốn ngắt kết nối: vào Facebook, mở Cài đặt và quyền riêng tư → Cài đặt → Tiện ích tích hợp dành cho doanh nghiệp (hoặc Ứng dụng và trang web), chọn ứng dụng rồi bấm Gỡ. Sau đó gửi yêu cầu như trên để mình xoá dữ liệu đã lưu.",
    ],
  },
  {
    tieuDe: "Thay đổi chính sách",
    noiDung: ["Khi chính sách thay đổi, ngày cập nhật ở đầu trang sẽ đổi theo."],
  },
];

const tiengAnh: Muc = {
  id: "english",
  tieuDe: "English summary",
  noiDung: [
    `"${APP}" is an internal tool operated by Duc Duy (Duc Duy Web). It runs on Duc Duy's own computer and is used only for Facebook Pages whose owners have granted access. It is not open for public sign-up.`,
    "It accesses Page information and access tokens, Page posts and their metrics, and messages sent to those Pages (display name, content, time, and a phone number if the sender provides one). This data is used to schedule posts approved by the Page owner, to report results, and to summarise messages so that the Page's own staff can reply.",
    "Data is stored on Duc Duy's computer. Message summaries are shared only with the owner of the relevant Page. An AI assistant (Claude by Anthropic) may be used to summarise content, in which case that content is sent to Anthropic for processing. Data is never sold or used to advertise for third parties.",
    `Data deletion: email ${socialConfig.email} with the subject "Data deletion", stating the Page you messaged and your Facebook name. Requests are completed within 30 days. Page owners can also remove the app in Facebook Settings under Business Integrations.`,
  ],
};

export default function QuyenRiengTuUngDung() {
  const { hash } = useLocation();

  // Mở thẳng link #xoa-du-lieu: nội dung do React dựng nên phải tự cuộn tới mục
  useEffect(() => {
    if (!hash) return;
    const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 100);
    return () => clearTimeout(t);
  }, [hash]);

  return (
    <>
      <Meta
        title="Chính sách quyền riêng tư ứng dụng DuyWeb Len Lich"
        description="Ứng dụng DuyWeb Len Lich đọc dữ liệu gì từ fanpage, dùng vào việc gì, lưu ở đâu và cách yêu cầu xoá dữ liệu."
        slug="quyen-rieng-tu-ung-dung"
      />
      <div className="bg-white min-h-screen">
        <section className="bg-brand-light py-14 sm:py-16 border-b border-gray-200">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <h1 className="font-display font-black text-3xl sm:text-4xl text-brand-dark tracking-tight uppercase leading-tight">
              Chính sách quyền riêng tư ứng dụng {APP}
            </h1>
            <div className="w-16 h-1 bg-brand-primary mt-5"></div>
            <p className="mt-5 text-sm sm:text-base text-gray-600 leading-relaxed">
              Trang này nói rõ ứng dụng đọc dữ liệu gì từ fanpage, dùng vào việc gì, và cách yêu cầu xoá dữ liệu của bạn.
            </p>
            <p className="mt-3 text-xs font-mono text-gray-500">Cập nhật: {CAP_NHAT}</p>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-10">
            {[...muc, tiengAnh].map((m, i) => (
              <div key={m.tieuDe} id={m.id} lang={m.id === "english" ? "en" : undefined} className="scroll-mt-28">
                <h2 className="font-display font-black text-lg sm:text-xl text-brand-dark uppercase tracking-tight">
                  {i < muc.length ? `${i + 1}. ` : ""}{m.tieuDe}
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
          </div>
        </section>
      </div>
    </>
  );
}
