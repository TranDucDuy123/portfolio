// Chủ đề của mục Kiến thức, đặt theo chuyện chủ doanh nghiệp đang vướng (không theo thuật ngữ).
// Dùng chung cho /kien-thuc, /cafe-so, /blog và bước sinh HTML lúc build (vite-plugins/staticPages.ts),
// nên file này chỉ chứa dữ liệu thuần, không import nội dung bài.
//
// Thêm bài mới: đặt slug vào đúng chủ đề, theo thứ tự nên đọc. Quên thì bài vẫn hiện,
// xếp cuối chủ đề đoán theo category (categoryTopic bên dưới).

export type TopicId = "lam-web" | "chon-kenh" | "len-google" | "ra-don" | "van-hanh" | "kiem-tien-online";

export interface Topic {
  id: TopicId; // Cũng là neo trên trang: /kien-thuc#lam-web
  label: string; // Tên ngắn, dùng làm nhãn
  question: string; // Chuyện người đọc đang vướng
  hint: string; // Đọc nhóm này thì biết được gì
  slugs: string[];
}

export const topics: Topic[] = [
  {
    id: "lam-web",
    label: "Làm web",
    question: "Sắp làm web, cần biết gì trước?",
    hint: "Website, tên miền, hosting, mã nguồn: hiểu đủ để đọc được báo giá và hỏi đúng câu.",
    slugs: ["website-la-gi", "domain-la-gi", "ten-mien-vn-hay-com", "hosting-la-gi", "source-code-la-gi", "website-tu-code-react-vs-wordpress", "cac-tinh-nang-nang-cao-cho-website"],
  },
  {
    id: "chon-kenh",
    label: "Chọn kênh bán",
    question: "Có Facebook, TikTok rồi, cần web nữa không?",
    hint: "Mỗi kênh mạnh yếu chỗ nào, nên bắt đầu từ đâu, ghép với nhau ra sao.",
    slugs: ["ban-hang-online-bat-dau-tu-dau", "website-khac-facebook-the-nao", "website-khac-tiktok-the-nao", "vi-sao-doanh-nghiep-can-website", "huong-dan-xay-dung-ban-do-tai-san-so"],
  },
  {
    id: "len-google",
    label: "Lên Google",
    question: "Khách tìm trên Google mà không thấy tiệm",
    hint: "SEO, Google Maps và việc cần làm sau khi web đã xong.",
    slugs: ["seo-la-gi", "google-business-la-gi", "bi-quyet-seo-local-len-top-google-maps", "website-va-seo-khong-chi-la-lam-xong-roi-cho-khach"],
  },
  {
    id: "ra-don",
    label: "Ra đơn",
    question: "Đăng bài, chạy quảng cáo mà ít đơn",
    hint: "Khách rớt ở khúc nào, trang bán hàng nên có gì, đăng sao cho kênh không bị phạt.",
    slugs: ["dang-hoai-khong-thay-don", "landing-page-la-gi", "toi-uu-ti-le-chuyen-doi-cho-landing-page", "van-hanh-facebook-tiktok"],
  },
  {
    id: "van-hanh",
    label: "Quản khách, quản đơn",
    question: "Khách với đơn rối, việc gì cũng qua tay chủ",
    hint: "Gom đơn, nhớ khách, giao bớt việc cho hệ thống và AI.",
    slugs: ["doanh-nghiep-co-doanh-thu-sao-khong-lon-duoc", "don-hang-nam-trong-tin-nhan-fanpage", "crm-la-gi", "ai-cho-chu-doanh-nghiep", "chatbot-ai-cho-website"],
  },
  {
    id: "kiem-tien-online",
    label: "Kiếm tiền online",
    question: "Muốn có thêm thu nhập từ Facebook, Shopee",
    hint: "Affiliate là gì, đăng ký ra sao, làm sao để không mất hoa hồng.",
    slugs: ["affiliate-la-gi", "bat-kiem-tien-facebook", "dang-ky-shopee-affiliate", "luat-choi-shopee-affiliate-va-bi-quyet-giu-hoa-hong", "affiliate-cam-chim-hoi-nhom"],
  },
];

// Bài chưa được xếp tay thì đoán theo category của bài
const categoryTopic: Record<string, TopicId> = {
  "Cơ bản": "lam-web",
  "Hạ tầng": "lam-web",
  "So sánh": "chon-kenh",
  "Tiếp thị": "ra-don",
  "Chiến lược": "chon-kenh",
  "Website": "lam-web",
  "SEO": "len-google",
  "Digital Assets": "chon-kenh",
  "Business Strategy": "van-hanh",
  "Conversion": "ra-don",
  "Content Marketing": "ra-don",
  "Lead Generation": "ra-don",
};

export function topicOf(slug: string, category = ""): Topic {
  return topics.find((t) => t.slugs.includes(slug)) ?? topics.find((t) => t.id === (categoryTopic[category] ?? "lam-web"))!;
}

/** Gom bài theo chủ đề, trong mỗi chủ đề xếp theo thứ tự nên đọc. Chủ đề không có bài thì bỏ qua. */
export function groupByTopic<T extends { slug: string; category?: string }>(items: T[]): { topic: Topic; items: T[] }[] {
  const rank = (topic: Topic, slug: string) => {
    const i = topic.slugs.indexOf(slug);
    return i < 0 ? topic.slugs.length : i;
  };
  return topics
    .map((topic) => ({
      topic,
      items: items.filter((i) => topicOf(i.slug, i.category).id === topic.id).sort((a, b) => rank(topic, a.slug) - rank(topic, b.slug)),
    }))
    .filter((g) => g.items.length > 0);
}
