import { useEffect, useId, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ArrowUp, Search, X } from "lucide-react";
import { itemsOf, sameTopic, searchItems, startHereItems, type KnowledgeItem, type KnowledgeSource } from "../data/knowledge";
import { groupByTopic } from "../data/topics";
import { cn } from "../lib/utils";

// Giao diện chung của mục Kiến thức: /kien-thuc (tất cả), /cafe-so và /blog (lọc theo kiểu bài).
// Người đọc vào bằng chuyện mình đang vướng, không cần biết thuật ngữ. Mọi bài đều nằm sẵn trên trang.

const views: { href: string; source?: KnowledgeSource; name: string; note: string }[] = [
  { href: "/kien-thuc", name: "Tất cả", note: "Mọi bài, theo chủ đề" },
  { href: "/cafe-so", source: "Cafe Số", name: "Cafe Số", note: "Hiểu khái niệm bằng ví dụ" },
  { href: "/blog", source: "Blog", name: "Blog", note: "Cách làm, kinh nghiệm" },
];

interface KnowledgeLibraryProps {
  source?: KnowledgeSource;
  kicker: string;
  title: string;
  intro: string;
}

export default function KnowledgeLibrary({ source, kicker, title, intro }: KnowledgeLibraryProps) {
  const { hash, pathname } = useLocation();
  const [query, setQuery] = useState("");
  const inputId = useId();
  const items = itemsOf(source);
  const groups = groupByTopic(items);
  const searching = query.trim().length > 0;
  const results = searching ? searchItems(query, items) : [];

  // Mở thẳng một chủ đề, vd /kien-thuc#len-google. Chạy sau ScrollToTop (đưa trang về đầu khi đổi đường dẫn)
  useEffect(() => {
    if (!hash) return;
    const frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [hash, pathname]);

  return (
    <div className="bg-white min-h-screen">
      <section className="bg-brand-light py-10 sm:py-14 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:grid lg:grid-cols-2 lg:gap-16 lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-mono font-bold uppercase tracking-widest text-brand-primary">{kicker}</p>
            <h1 className="font-display font-black text-3xl sm:text-4xl xl:text-5xl text-brand-dark mt-3 tracking-tight uppercase leading-tight text-balance">{title}</h1>
            <p className="mt-4 text-base text-gray-700 leading-relaxed">{intro}</p>
          </div>

          <div className="mt-7 lg:mt-0 max-w-2xl">
          {/* Tìm: gõ không dấu cũng ra */}
          <form role="search" onSubmit={(e) => e.preventDefault()} className="relative">
            <label htmlFor={inputId} className="sr-only">Tìm bài viết</label>
            <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" aria-hidden="true" />
            <input
              id={inputId}
              type="text"
              enterKeyHint="search"
              autoComplete="off"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Gõ từ khoá, vd: tên miền, Google Maps"
              className="w-full h-14 pl-12 pr-14 text-base bg-white rounded-sm border border-gray-400 placeholder:text-gray-500 focus:outline-2 focus:outline-offset-0 focus:outline-brand-primary focus:border-brand-primary"
            />
            {query && (
              <button type="button" onClick={() => setQuery("")} aria-label="Xoá từ khoá" className="absolute right-1 top-1 h-12 w-12 inline-flex items-center justify-center text-gray-500 hover:text-brand-primary cursor-pointer">
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            )}
          </form>

          {/* Kiểu bài: ba trang của cùng một mục */}
          <nav aria-label="Kiểu bài" className="mt-4 grid grid-cols-3 border border-gray-300 rounded-sm bg-white divide-x divide-gray-300">
            {views.map((v) => {
              const current = v.source === source;
              return (
                <Link
                  key={v.href}
                  to={v.href}
                  aria-current={current ? "page" : undefined}
                  className={cn("px-3 sm:px-4 py-3 transition-colors focus-visible:outline-2 focus-visible:outline-brand-primary", current ? "bg-brand-dark text-white" : "text-brand-dark hover:text-brand-primary")}
                >
                  <span className="block font-display font-bold text-sm sm:text-base">{v.name}</span>
                  <span className={cn("block mt-0.5 text-xs leading-snug", current ? "text-white/75" : "text-gray-600")}>{v.note}</span>
                </Link>
              );
            })}
          </nav>
          </div>
        </div>
      </section>

      {searching ? (
        <section className="py-10 sm:py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 aria-live="polite" className="font-display font-bold text-xl sm:text-2xl text-brand-dark">
              {results.length ? `${results.length} bài về “${query.trim()}”` : `Chưa có bài nào về “${query.trim()}”`}
            </h2>
            {results.length ? (
              <ul className="mt-5 border-t border-gray-200">
                {results.map((item) => <ArticleRow key={item.href} item={item} showTopic />)}
              </ul>
            ) : (
              <p className="mt-3 text-base text-gray-700 leading-relaxed">
                Thử từ ngắn hơn, hoặc{" "}
                {source && <><Link to="/kien-thuc" className="font-semibold text-brand-primary underline underline-offset-2">tìm trong tất cả bài</Link>, hoặc{" "}</>}
                <button type="button" onClick={() => setQuery("")} className="font-semibold text-brand-primary underline underline-offset-2 cursor-pointer">chọn theo chủ đề</button>.
              </p>
            )}
          </div>
        </section>
      ) : (
        <>
          {/* Chọn chuyện đang vướng */}
          <section id="chu-de" className="py-10 sm:py-12 scroll-mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="font-display font-bold text-xl sm:text-2xl text-brand-dark">Chọn chuyện anh chị đang gặp</h2>
              <ul className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                {groups.map(({ topic, items: list }) => (
                  <li key={topic.id}>
                    <a
                      href={`#${topic.id}`}
                      className="group h-full block rounded-sm border border-gray-300 border-l-4 border-l-brand-primary px-4 py-4 sm:px-5 sm:py-5 hover:border-brand-primary transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
                    >
                      <span className="block font-display font-bold text-base sm:text-lg leading-snug text-brand-dark group-hover:text-brand-primary">{topic.question}</span>
                      <span className="block mt-1 text-sm text-gray-600">{topic.label} · {list.length} bài</span>
                    </a>
                  </li>
                ))}
              </ul>

              {!source && (
                <div className="mt-8 lg:flex lg:items-baseline lg:gap-6">
                  <p className="shrink-0 font-display font-bold text-base text-brand-dark">Chưa biết bắt đầu từ đâu? Đọc 3 bài này:</p>
                  <ol className="mt-1 lg:mt-0 lg:flex lg:flex-wrap lg:gap-x-6">
                    {startHereItems.map((item, i) => (
                      <li key={item.href}>
                        <Link to={item.href} className="inline-flex items-baseline gap-2 py-2 text-base text-brand-primary hover:text-brand-secondary hover:underline underline-offset-4">
                          <span className="font-mono font-bold">{i + 1}.</span>
                          {item.title.split(/[?:]/)[0]}{item.title.includes("?") ? "?" : ""}
                        </Link>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          </section>

          {/* Bài theo từng chủ đề, xếp theo thứ tự nên đọc */}
          {groups.map(({ topic, items: list }) => (
            <section key={topic.id} id={topic.id} aria-labelledby={`${topic.id}-tieu-de`} className="border-t border-gray-200 py-10 sm:py-14 scroll-mt-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:grid lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-14">
                <div className="lg:sticky lg:top-28 lg:self-start">
                  <p className="text-sm font-semibold text-brand-primary">{topic.label}</p>
                  <h2 id={`${topic.id}-tieu-de`} className="mt-1 font-display font-black text-2xl sm:text-3xl leading-tight tracking-tight text-brand-dark">{topic.question}</h2>
                  <p className="mt-3 text-base text-gray-700 leading-relaxed">{topic.hint}</p>
                  <a href="#chu-de" className="mt-2 inline-flex items-center gap-1.5 min-h-11 text-sm font-semibold text-gray-700 hover:text-brand-primary">
                    <ArrowUp className="h-4 w-4" aria-hidden="true" /> Chọn chủ đề khác
                  </a>
                </div>
                <ul className="mt-4 lg:mt-0 border-t border-gray-200">
                  {list.map((item) => <ArticleRow key={item.href} item={item} inSource={source} />)}
                </ul>
              </div>
            </section>
          ))}
        </>
      )}
    </div>
  );
}

function ArticleRow({ item, showTopic, inSource }: { key?: string; item: KnowledgeItem; showTopic?: boolean; inSource?: KnowledgeSource }) {
  return (
    <li className="border-b border-gray-200">
      <Link to={item.href} className="group flex items-start gap-4 py-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary">
        <span className="min-w-0 flex-1">
          <span className="block text-sm text-gray-600">
            {!inSource && <><span className="font-semibold text-brand-secondary">{item.source}</span> · </>}{item.readingTime} đọc{showTopic && ` · ${item.topic.label}`}
          </span>
          <span className="block mt-1 font-display font-bold text-lg leading-snug text-brand-dark group-hover:text-brand-primary">{item.title}</span>
          <span className="mt-1.5 text-base text-gray-600 leading-relaxed line-clamp-2">{inSource === "Cafe Số" && item.analogy ? item.analogy : item.summary}</span>
        </span>
        <ArrowRight className="hidden sm:block mt-7 h-5 w-5 shrink-0 text-gray-400 transition-transform group-hover:translate-x-1 group-hover:text-brand-primary" aria-hidden="true" />
      </Link>
    </li>
  );
}

/** Khung "cùng chủ đề" ở trang bài: bài nên đọc kế tiếp lên đầu */
export function SameTopic({ href, limit = 5, className }: { href: string; limit?: number; className?: string }) {
  const found = sameTopic(href);
  if (!found || !found.items.length) return null;
  return (
    <nav aria-label={`Bài cùng chủ đề ${found.topic.label}`} className={cn("border border-gray-200 rounded-sm p-5 bg-gray-50", className)}>
      <p className="text-sm font-semibold text-brand-primary">Cùng chủ đề {found.topic.label}</p>
      <ul className="mt-2 divide-y divide-gray-200">
        {found.items.slice(0, limit).map((item) => (
          <li key={item.href}>
            <Link to={item.href} className="group block py-3">
              <span className="block font-display font-semibold text-sm leading-snug text-brand-dark group-hover:text-brand-primary">{item.title}</span>
              <span className="block mt-1 text-xs text-gray-600">{item.source} · {item.readingTime} đọc</span>
            </Link>
          </li>
        ))}
      </ul>
      <Link to={`/kien-thuc#${found.topic.id}`} className="mt-1 inline-flex items-center gap-1.5 min-h-11 text-sm font-bold text-brand-primary hover:text-brand-secondary">
        Xem cả chủ đề này <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </nav>
  );
}
