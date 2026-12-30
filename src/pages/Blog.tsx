import { useState, useMemo, useEffect, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { Clock, Tag, Calendar, ArrowLeft, Copy, Check, Share2 } from "lucide-react";
import { blogPosts } from "../data/blog";
import Meta from "../components/Meta";
import { markdownToHtml, headingsOf, embeddedYouTubeIds, enableYouTubeEmbeds } from "../lib/markdown";
import { ArticleToc, ReadingProgress } from "../components/ui/article-reading";
import KnowledgeLibrary, { SameTopic } from "../components/KnowledgeLibrary";
import { topicOf } from "../data/topics";
import Schema from "../components/Schema";
import { RelatedVideos } from "../components/VideoBlocks";

export default function Blog() {
  const { slug } = useParams();
  // Bài đang đọc lấy thẳng từ đường dẫn. Không có slug (hoặc slug lạ) thì hiện danh sách
  const activePost = blogPosts.find((a) => a.slug === slug);
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const articleHtml = useMemo(() => (activePost ? markdownToHtml(activePost.content) : ""), [activePost]);
  const headings = useMemo(() => (activePost ? headingsOf(activePost.content) : []), [activePost]);
  const bodyRef = useRef<HTMLDivElement>(null);
  const embeddedVideos = useMemo(() => (activePost ? embeddedYouTubeIds(activePost.content) : []), [activePost]);
  useEffect(() => (bodyRef.current ? enableYouTubeEmbeds(bodyRef.current) : undefined), [articleHtml]);

  if (!activePost) return (
    <>
      <Meta
        title="Blog Chiến Lược & Tài Sản Số"
        description="Bài chia sẻ về tối ưu SEO, xây dựng website và tư duy tích luỹ tài sản số lâu dài cho doanh nghiệp."
        slug="blog"
      />
      <KnowledgeLibrary
        source="Blog"
        kicker="Kiến thức / Blog"
        title="Cách làm và kinh nghiệm thực tế"
        intro="Bài dài hơn Cafe Số một chút: từng bước làm, lỗi hay gặp và cách mình xử lý khi làm web, bán hàng, vận hành."
      />
    </>
  );

  const topic = topicOf(activePost.slug, activePost.category);

  return (
    <div className="bg-white min-h-screen">
      {/* Meta tags for dynamic SEO */}
      <Meta
        title={activePost.title}
        description={activePost.summary}
        keywords={activePost.tags}
        slug={`blog/${activePost.slug}`}
      />

      {/* Article Schema */}
      <Schema
        type="Article"
        data={{
          id: activePost.id,
          title: activePost.title,
          summary: activePost.summary,
          slug: activePost.slug,
          date: activePost.date
        }}
      />

      {/* Header Banner */}
      <section className="bg-brand-light py-12 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-primary">
              📝 BLOG CHIẾN LƯỢC SỐ HÓA
            </span>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-dark mt-1 tracking-tight">
              {activePost.title}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
              {activePost.summary}
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Core article content */}
            <div className="lg:col-span-2 space-y-6">
              <Link
                to={`/kien-thuc#${topic.id}`}
                className="inline-flex items-center text-sm font-semibold text-brand-primary hover:text-brand-secondary pb-2"
                style={{ minHeight: "44px" }}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Các bài về {topic.label}
              </Link>

              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 pb-4">
                <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400">
                  <span className="bg-brand-primary/10 text-brand-primary px-2.5 py-1 rounded-md font-semibold font-mono">
                    {topic.label}
                  </span>
                  <span className="flex items-center">
                    <Calendar className="h-3.5 w-3.5 mr-1 text-gray-400" />
                    {activePost.date}
                  </span>
                  <span className="flex items-center">
                    <Clock className="h-3.5 w-3.5 mr-1 text-gray-400" />
                    {activePost.readingTime} đọc
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopyLink}
                    className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-100 hover:bg-brand-primary/10 hover:text-brand-primary text-gray-600 transition-all cursor-pointer"
                    style={{ minHeight: "36px" }}
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-green-500" />
                        <span className="text-green-600">Đã sao chép!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Sao chép link chia sẻ</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center p-1.5 rounded-lg bg-gray-100 hover:bg-[#1877F2]/10 hover:text-[#1877F2] text-gray-600 transition-all text-xs font-semibold space-x-1"
                    style={{ minHeight: "36px" }}
                    title="Chia sẻ Facebook"
                  >
                    <Share2 className="h-3.5 w-3.5" />
                    <span>Facebook</span>
                  </a>
                </div>
              </div>

              {/* Video YouTube trỏ về bài này (nếu có) */}
              {activePost.image && (
                <img src={activePost.image} alt={activePost.title} width={1200} height={630} className="w-full h-auto rounded-2xl border border-gray-100" />
              )}

              <RelatedVideos articleHref={`/blog/${activePost.slug}`} exclude={embeddedVideos} />

              {/* Body rendering */}
              <ReadingProgress target={bodyRef} />
              <ArticleToc headings={headings} className="lg:hidden" collapsible />
              <div ref={bodyRef} className="article-body pt-4" dangerouslySetInnerHTML={{ __html: articleHtml }} />

              {/* Tags block */}
              <div className="pt-6 border-t border-gray-100 flex flex-wrap gap-2">
                {activePost.tags.map((tag) => (
                  <span key={tag} className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-mono text-gray-500 bg-gray-100">
                    <Tag className="h-3 w-3 mr-1" />
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Bottom Share Callout */}
              <div className="bg-brand-light border border-brand-primary/10 p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 mt-8">
                <div className="text-left">
                  <h4 className="font-display font-bold text-sm text-brand-dark">Bạn thấy nội dung này hữu ích?</h4>
                  <p className="text-xs text-gray-500 mt-1">Hãy gửi tặng liên kết này cho bạn bè, đối tác hoặc chia sẻ lên mạng xã hội nhé!</p>
                </div>
                <div className="flex items-center gap-2.5 flex-shrink-0 w-full sm:w-auto justify-end">
                  <button
                    onClick={handleCopyLink}
                    className="inline-flex items-center justify-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-white border border-gray-200 hover:border-brand-primary text-gray-700 hover:text-brand-primary shadow-sm transition-all cursor-pointer w-full sm:w-auto"
                    style={{ minHeight: "40px" }}
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-green-500" />
                        <span className="text-green-600">Đã copy link!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Sao chép link</span>
                      </>
                    )}
                  </button>
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#1877F2] text-white hover:bg-[#1877F2]/90 shadow-sm transition-all w-full sm:w-auto"
                    style={{ minHeight: "40px" }}
                  >
                    <Share2 className="h-3.5 w-3.5" />
                    <span>Chia sẻ</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Sidebar info: mục lục dính theo khi cuộn */}
            <div className="space-y-6 lg:sticky lg:top-24 lg:self-start">
              <ArticleToc headings={headings} className="hidden lg:block" />
              <SameTopic href={`/blog/${activePost.slug}`} />
            </div>
          </div>
      </div>
    </div>
  );
}
