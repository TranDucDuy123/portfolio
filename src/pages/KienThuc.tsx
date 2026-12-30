import Meta from "../components/Meta";
import KnowledgeLibrary from "../components/KnowledgeLibrary";

export default function KienThuc() {
  return (
    <>
      <Meta
        title="Kiến thức web cho chủ doanh nghiệp"
        description="Thư viện bài viết giải thích website, tên miền, hosting, SEO, Google Maps bằng lời dễ hiểu, giúp chủ doanh nghiệp tự quyết định đúng mà không cần biết code."
        slug="kien-thuc"
      />
      <KnowledgeLibrary
        kicker="Kiến thức"
        title="Anh chị đang vướng chuyện gì?"
        intro="Mình xếp bài theo đúng những chuyện chủ doanh nghiệp hay hỏi mình. Chọn chuyện đang gặp, hoặc gõ từ khoá để tìm. Mỗi bài đọc vài phút, không cần biết code."
      />
    </>
  );
}
