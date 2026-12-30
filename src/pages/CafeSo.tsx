import { useMemo, useEffect, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { Clock, Tag, HelpCircle, ArrowLeft } from "lucide-react";
import { cafeSoArticles } from "../data/cafeSo";
import { socialConfig } from "../config/social";
import Meta from "../components/Meta";
import { markdownToHtml, headingsOf, embeddedYouTubeIds, enableYouTubeEmbeds } from "../lib/markdown";
import { ArticleToc, ReadingProgress } from "../components/ui/article-reading";
import KnowledgeLibrary, { SameTopic } from "../components/KnowledgeLibrary";
import { topicOf } from "../data/topics";
import Schema from "../components/Schema";
import { RelatedVideos } from "../components/VideoBlocks";
import NhuCauZaloForm from "../components/NhuCauZaloForm";

export default function CafeSo() {
  const { slug } = useParams();
  // Bài đang đọc lấy thẳng từ đường dẫn. Không có slug (hoặc slug lạ) thì hiện danh sách
  const activeArticle = cafeSoArticles.find((a) => a.slug === slug);
  const articleHtml = useMemo(() => (activeArticle ? markdownToHtml(activeArticle.content) : ""), [activeArticle]);
  const headings = useMemo(() => (activeArticle ? headingsOf(activeArticle.content) : []), [activeArticle]);
  const bodyRef = useRef<HTMLDivElement>(null);
  const embeddedVideos = useMemo(() => (activeArticle ? embeddedYouTubeIds(activeArticle.content) : []), [activeArticle]);
  useEffect(() => (bodyRef.current ? enableYouTubeEmbeds(bodyRef.current) : undefined), [articleHtml]);

  if (!activeArticle) return (
    <>
      <Meta
        title="Cafe Số - Hiểu web bằng ví dụ đời thường"
        description="Giải mã website, hosting, tên miền, source code và SEO bằng các ví dụ đời thực dễ hiểu. Website là nền móng tài sản số."
        slug="cafe-so"
      />
      <KnowledgeLibrary
        source="Cafe Số"
        kicker="Kiến thức / Cafe Số"
        title="Hiểu web bằng ví dụ đời thường"
        intro="Mỗi bài một khái niệm, kể bằng chuyện nhà đất, tiệm tạp hoá, ngoài chợ. Đọc vài phút là hình dung được."
      />
    </>
  );

  const topic = topicOf(activeArticle.slug, activeArticle.category);

  return (
    <div className="bg-white min-h-screen">
      {/* Dynamic SEO Meta Tags */}
      <Meta
        title={activeArticle.title}
        description={activeArticle.summary}
        keywords={activeArticle.tags}
        slug={`cafe-so/${activeArticle.slug}`}
      />

      {/* Render article schema when viewing a single post */}
      <Schema
        type="Article"
        data={{
          id: activeArticle.id,
          title: activeArticle.title,
          summary: activeArticle.summary,
          slug: activeArticle.slug,
          date: "2026-06-25"
        }}
      />

      {/* Hero Header */}
      <section className="bg-brand-light py-12 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-brand-primary bg-brand-primary/10 mb-3">
              ☕ Cafe Số - Sáng trà đá, trưa đàm luận
            </span>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-dark tracking-tight leading-tight">
              {activeArticle.title}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
              {activeArticle.summary}
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Article Content */}
            <div className="lg:col-span-2 space-y-6">
              <Link
                to={`/kien-thuc#${topic.id}`}
                className="inline-flex items-center text-sm font-semibold text-brand-primary hover:text-brand-secondary pb-2"
                style={{ minHeight: "44px" }}
              >
                <ArrowLeft className="h-4 w-4 mr-1.5" />
                Các bài về {topic.label}
              </Link>

              <div className="flex items-center space-x-3 text-xs text-gray-400">
                <span className="bg-brand-primary/10 text-brand-primary px-2.5 py-1 rounded-md font-semibold">
                  {topic.label}
                </span>
                <span>•</span>
                <div className="flex items-center">
                  <Clock className="h-3.5 w-3.5 mr-1" />
                  <span>{activeArticle.readingTime} đọc</span>
                </div>
              </div>

              {/* Analogy Box */}
              <div className="bg-brand-accent/10 border-l-4 border-brand-accent p-5 rounded-r-xl">
                <div className="flex items-start">
                  <HelpCircle className="h-5 w-5 text-brand-secondary mr-2.5 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-display font-bold text-sm text-brand-dark">Ví dụ đời thực mộc mạc:</h4>
                    <p className="text-xs text-gray-700 mt-1.5 leading-relaxed font-sans font-medium italic">
                      &ldquo;{activeArticle.analogy}&rdquo;
                    </p>
                  </div>
                </div>
              </div>

              {/* Video YouTube trỏ về bài này (nếu có) */}
              {activeArticle.image && (
                <img src={activeArticle.image} alt={activeArticle.title} width={1200} height={630} className="w-full h-auto rounded-2xl border border-gray-100" />
              )}

              <RelatedVideos articleHref={`/cafe-so/${activeArticle.slug}`} exclude={embeddedVideos} />

              {/* Rich Content Render */}
              <ReadingProgress target={bodyRef} />
              <ArticleToc headings={headings} className="lg:hidden" collapsible />
              <div ref={bodyRef} className="article-body pt-4" dangerouslySetInnerHTML={{ __html: articleHtml }} />

              {activeArticle.form === "nhu-cau-ai" && <div key={activeArticle.slug}><NhuCauZaloForm articleTitle={activeArticle.title} /></div>}

              {/* Tags block */}
              <div className="pt-6 border-t border-gray-100 flex flex-wrap gap-2">
                {activeArticle.tags.map((tag) => (
                  <span key={tag} className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-mono text-gray-500 bg-gray-100">
                    <Tag className="h-3 w-3 mr-1" />
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Connect Hub Callout */}
              {!activeArticle.form && <div className="bg-brand-dark text-white p-6 rounded-2xl mt-10">
                <h4 className="font-display font-bold text-base">Bạn chưa thực sự yên tâm về Website của mình?</h4>
                <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                  Đừng lo lắng. Hãy liên hệ trực tiếp với Đức Duy để nhận một buổi đàm thoại Cafe Số giải đáp trực tiếp 1-1 cho các khúc mắc kỹ thuật của bạn.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={socialConfig.zalo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 rounded-lg text-xs font-bold uppercase bg-brand-primary text-white hover:bg-brand-secondary transition-colors"
                  >
                    Tư vấn Zalo
                  </a>
                  <Link
                    to="/connect"
                    className="inline-flex items-center px-4 py-2 rounded-lg text-xs font-bold uppercase bg-gray-800 text-gray-300 hover:text-white transition-colors"
                  >
                    Cổng Kết Nối
                  </Link>
                </div>
              </div>}
            </div>

            {/* Sidebar: mục lục dính theo khi cuộn + bài liên quan */}
            <div className="space-y-6 lg:sticky lg:top-24 lg:self-start">
              <ArticleToc headings={headings} className="hidden lg:block" />
              <SameTopic href={`/cafe-so/${activeArticle.slug}`} />

              {/* Dynamic Quote Box */}
              <div className="bg-brand-primary/5 p-5 rounded-xl border border-brand-primary/20 text-center">
                <HelpCircle className="h-8 w-8 text-brand-primary mx-auto mb-2" />
                <h4 className="font-display font-bold text-xs uppercase tracking-wider text-brand-primary">Website First</h4>
                <p className="text-[11px] text-gray-600 mt-1 leading-relaxed">
                  &ldquo;Hãy sở hữu lấy một căn nhà riêng trên Internet, thay vì gồng mình đi đóng tiền mặt bằng mạng xã hội đắt đỏ mỗi tháng.&rdquo;
                </p>
              </div>
            </div>
          </div>
      </div>
    </div>
  );
}
