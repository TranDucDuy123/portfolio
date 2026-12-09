import { Link } from "react-router-dom";
import Meta from "../components/Meta";
import { socialConfig } from "../config/social";

// Hai trang pháp lý: Chính sách riêng tư và Điều khoản sử dụng.
// Google (OAuth, audit YouTube API) và TikTok (duyệt app) yêu cầu link công khai tới hai trang này.
// Sửa nội dung thì cập nhật CAP_NHAT.

const CAP_NHAT = "09/12/2026";
const APP = "Duy Web Đăng Video";

type Muc = { tieuDe: string; noiDung: (string | string[])[] };

function Khung({ nhan, tieuDe, moDau, muc, tiengAnh }: { nhan: string; tieuDe: string; moDau: string; muc: Muc[]; tiengAnh: Muc }) {
  return (
    <div className="bg-white min-h-screen">
      <section className="bg-brand-light py-14 sm:py-16 border-b border-gray-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <span className="text-[10px] font-mono font-black uppercase tracking-[0.25em] text-brand-primary">{nhan}</span>
          <h1 className="font-display font-black text-3xl sm:text-4xl text-brand-dark mt-3 tracking-tight uppercase leading-tight">{tieuDe}</h1>
          <div className="w-16 h-1 bg-brand-primary mt-5"></div>
          <p className="mt-5 text-sm sm:text-base text-gray-600 leading-relaxed">{moDau}</p>
          <p className="mt-3 text-xs font-mono text-gray-500">Cập nhật: {CAP_NHAT}</p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-10">
          {[...muc, tiengAnh].map((m, i) => (
            <div key={m.tieuDe}>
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
          <div className="border-t border-gray-200 pt-6 text-sm text-gray-600">
            Xem thêm: <Link to="/chinh-sach-rieng-tu" className="text-brand-primary font-semibold underline underline-offset-2">Chính sách riêng tư</Link>
            {" · "}
            <Link to="/dieu-khoan" className="text-brand-primary font-semibold underline underline-offset-2">Điều khoản sử dụng</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

const lienHe = `Zalo / điện thoại ${socialConfig.phoneDisplay} (${socialConfig.zalo}) hoặc email ${socialConfig.email}`;

export function ChinhSachRiengTu() {
  const muc: Muc[] = [
    {
      tieuDe: "Ai chịu trách nhiệm",
      noiDung: [
        `Website duyweb.info.vn và công cụ "${APP}" do Đức Duy (Đức Duy Web) làm và quản lý. Liên hệ về dữ liệu cá nhân: ${lienHe}.`,
      ],
    },
    {
      tieuDe: "Khi bạn đọc website",
      noiDung: [
        "Website không yêu cầu đăng nhập và không đặt cookie quảng cáo hay theo dõi của bên thứ ba.",
        "Máy chủ lưu trữ (Vercel) có thể ghi nhật ký truy cập kỹ thuật như địa chỉ IP, trình duyệt, thời điểm truy cập để vận hành và bảo vệ website. Mình không dùng các nhật ký này để nhận diện bạn.",
        "Trang có nhúng video YouTube. Khi bạn bấm xem, YouTube (Google) có thể đặt cookie theo chính sách của Google.",
      ],
    },
    {
      tieuDe: "Khi bạn liên hệ với mình",
      noiDung: [
        "Thông tin bạn tự gửi qua Zalo, điện thoại, email hoặc biểu mẫu trên website (họ tên, số điện thoại, nhu cầu, link website) chỉ dùng để trả lời và tư vấn cho bạn.",
        "Mình không bán, không cho thuê, không chia sẻ thông tin này cho bên khác, trừ khi pháp luật yêu cầu.",
        "Bạn có thể yêu cầu xem, sửa hoặc xoá thông tin của mình bất cứ lúc nào qua kênh liên hệ ở mục 1.",
      ],
    },
    {
      tieuDe: `Công cụ "${APP}" (YouTube và TikTok)`,
      noiDung: [
        `"${APP}" là công cụ nội bộ, chạy trên máy tính của Đức Duy, dùng để tải lên và hẹn giờ đăng video lên chính kênh YouTube và tài khoản TikTok của Đức Duy. Công cụ không mở cho người khác đăng ký hay sử dụng.`,
        "Khi kết nối, công cụ chỉ xin các quyền tối thiểu:",
        [
          "YouTube (Google): quyền tải video lên kênh (youtube.upload) và đọc tên kênh để xác nhận đúng kênh (youtube.readonly).",
          "TikTok: thông tin cơ bản của tài khoản (user.info.basic), quyền tải video lên và đăng video (video.upload, video.publish).",
        ],
        "Mã truy cập (token) do Google và TikTok cấp chỉ lưu trên máy tính của Đức Duy, không gửi lên máy chủ nào khác, không chia sẻ cho ai.",
        "Công cụ chỉ gửi đi video, tiêu đề, mô tả và ảnh bìa do Đức Duy chuẩn bị. Công cụ không đọc, không lưu và không thu thập dữ liệu của người xem, bình luận hay tài khoản của người khác.",
        "Công cụ dùng YouTube API Services. Khi dùng, công cụ tuân theo Điều khoản dịch vụ của YouTube (https://www.youtube.com/t/terms) và Chính sách quyền riêng tư của Google (https://policies.google.com/privacy). Việc sử dụng dữ liệu nhận được từ Google API tuân theo Chính sách dữ liệu người dùng của Google API Services, bao gồm các yêu cầu về sử dụng giới hạn (Limited Use).",
        "Có thể thu hồi quyền bất cứ lúc nào: với Google tại https://myaccount.google.com/permissions, với TikTok trong Cài đặt và quyền riêng tư → Bảo mật → Ứng dụng và trang web. Khi thu hồi, mình xoá token đã lưu trên máy.",
      ],
    },
    {
      tieuDe: "Lưu giữ và xoá dữ liệu",
      noiDung: [
        "Thông tin liên hệ được giữ trong thời gian cần để tư vấn, làm dự án và chăm sóc sau dự án, rồi xoá khi bạn yêu cầu.",
        "Token của công cụ được giữ tới khi hết hạn hoặc khi quyền bị thu hồi.",
        "Yêu cầu xoá dữ liệu: gửi qua kênh liên hệ ở mục 1, mình xử lý trong vòng 30 ngày.",
      ],
    },
    {
      tieuDe: "Thay đổi chính sách",
      noiDung: ["Khi chính sách thay đổi, ngày cập nhật ở đầu trang sẽ đổi theo. Thay đổi lớn sẽ được ghi rõ trên trang này."],
    },
  ];
  const tiengAnh: Muc = {
    tieuDe: "English summary",
    noiDung: [
      `duyweb.info.vn and the internal tool "${APP}" are operated by Duc Duy (Duc Duy Web). The tool runs only on Duc Duy's own computer to upload and schedule videos to Duc Duy's own YouTube channel and TikTok account. It requests only the youtube.upload and youtube.readonly scopes (Google) and user.info.basic, video.upload, video.publish (TikTok). Access tokens are stored locally and never shared. The tool does not collect data about other users.`,
      "This tool uses YouTube API Services; see the YouTube Terms of Service (https://www.youtube.com/t/terms) and Google Privacy Policy (https://policies.google.com/privacy). Use of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements. Access can be revoked at https://myaccount.google.com/permissions or in TikTok settings.",
      `Contact for data requests: ${socialConfig.email} or ${socialConfig.phoneDisplay} (Zalo). Deletion requests are handled within 30 days.`,
    ],
  };
  return (
    <>
      <Meta
        title="Chính sách riêng tư"
        description="Đức Duy Web thu thập gì, dùng vào việc gì và bảo vệ dữ liệu ra sao khi bạn đọc website, liên hệ hoặc khi công cụ đăng video kết nối YouTube, TikTok."
        slug="chinh-sach-rieng-tu"
      />
      <Khung
        nhan="⚖️ PHÁP LÝ"
        tieuDe="Chính sách riêng tư"
        moDau="Trang này nói rõ mình thu thập thông tin gì, dùng vào việc gì và bạn có quyền gì với thông tin của mình, khi bạn đọc duyweb.info.vn, khi bạn liên hệ với mình, và khi công cụ đăng video của mình kết nối YouTube, TikTok."
        muc={muc}
        tiengAnh={tiengAnh}
      />
    </>
  );
}

export function DieuKhoan() {
  const muc: Muc[] = [
    {
      tieuDe: "Phạm vi",
      noiDung: [
        `Điều khoản này áp dụng cho website duyweb.info.vn và công cụ nội bộ "${APP}" do Đức Duy (Đức Duy Web) làm và quản lý. Khi dùng website, bạn đồng ý với các điều khoản dưới đây.`,
      ],
    },
    {
      tieuDe: "Nội dung trên website",
      noiDung: [
        "Bài viết, hướng dẫn, checklist trên website để chia sẻ kiến thức chung. Đó không phải là tư vấn pháp lý, tài chính hay cam kết kết quả kinh doanh cho trường hợp riêng của bạn.",
        "Bảng giá trên website là giá tham khảo. Giá chính thức nằm trong bản đề xuất hoặc hợp đồng riêng cho từng dự án.",
        "Bạn được trích dẫn, chia sẻ nội dung khi ghi rõ nguồn và để link về bài gốc. Không sao chép toàn bộ để đăng lại dưới tên khác.",
        "Tên, logo, hình ảnh của doanh nghiệp khác xuất hiện trên website thuộc về chủ sở hữu của họ.",
      ],
    },
    {
      tieuDe: "Tài liệu riêng cho khách",
      noiDung: [
        "Các trang đề xuất, báo giá, hướng dẫn riêng (đường dẫn /de-xuat/, /bao-gia-kh/, /ke-hoach/...) chỉ dành cho khách nhận link. Vui lòng không chia sẻ cho bên thứ ba khi chưa trao đổi với mình.",
      ],
    },
    {
      tieuDe: `Công cụ "${APP}"`,
      noiDung: [
        `"${APP}" là công cụ nội bộ chỉ Đức Duy dùng, để đăng video lên kênh YouTube và tài khoản TikTok của chính Đức Duy. Công cụ không cung cấp dịch vụ cho người dùng khác.`,
        "Khi dùng YouTube API Services, công cụ tuân theo Điều khoản dịch vụ của YouTube (https://www.youtube.com/t/terms). Khi dùng TikTok API, công cụ tuân theo Điều khoản dịch vụ dành cho nhà phát triển của TikTok.",
        "Mọi video đăng qua công cụ đều do Đức Duy tự làm, tự duyệt và chịu trách nhiệm về nội dung.",
      ],
    },
    {
      tieuDe: "Giới hạn trách nhiệm",
      noiDung: [
        "Mình cố gắng giữ nội dung đúng và cập nhật, nhưng công nghệ, nền tảng và chính sách của Google, Facebook, TikTok thay đổi thường xuyên. Bạn nên kiểm tra lại trước khi ra quyết định quan trọng.",
        "Website có link sang trang của bên khác. Mình không chịu trách nhiệm về nội dung và chính sách của các trang đó.",
      ],
    },
    {
      tieuDe: "Thay đổi và liên hệ",
      noiDung: [
        "Điều khoản có thể được cập nhật; ngày cập nhật ở đầu trang sẽ đổi theo.",
        `Câu hỏi về điều khoản: ${lienHe}. Cách mình xử lý dữ liệu cá nhân xem ở trang Chính sách riêng tư.`,
      ],
    },
  ];
  const tiengAnh: Muc = {
    tieuDe: "English summary",
    noiDung: [
      `These terms cover duyweb.info.vn and the internal tool "${APP}", operated by Duc Duy (Duc Duy Web). Website content is general knowledge, not professional advice; listed prices are for reference only.`,
      `"${APP}" is used only by Duc Duy to post videos to his own YouTube channel and TikTok account. It complies with the YouTube Terms of Service (https://www.youtube.com/t/terms) and TikTok's developer terms. Contact: ${socialConfig.email}.`,
    ],
  };
  return (
    <>
      <Meta
        title="Điều khoản sử dụng"
        description="Điều khoản khi dùng website duyweb.info.vn, tài liệu riêng cho khách và công cụ đăng video nội bộ của Đức Duy Web."
        slug="dieu-khoan"
      />
      <Khung
        nhan="⚖️ PHÁP LÝ"
        tieuDe="Điều khoản sử dụng"
        moDau="Những điều cần biết khi bạn đọc và dùng nội dung trên duyweb.info.vn, khi nhận tài liệu riêng từ mình, và về công cụ đăng video nội bộ của mình."
        muc={muc}
        tiengAnh={tiengAnh}
      />
    </>
  );
}
