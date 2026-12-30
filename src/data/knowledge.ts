import { cafeSoArticles } from "./cafeSo";
import { blogPosts } from "./blog";
import { guides } from "./guides";
import { groupByTopic, topicOf, type Topic } from "./topics";

// Kiến thức là mục cha. Cafe Số (hiểu khái niệm), Blog (cách làm, kinh nghiệm) và Cẩm nang là ba kiểu bài
// bên trong, cùng xếp theo một bộ chủ đề ở topics.ts.
export type KnowledgeSource = "Cafe Số" | "Blog" | "Cẩm nang";

export interface KnowledgeItem {
  slug: string;
  title: string;
  summary: string;
  category?: string;
  topic: Topic;
  source: KnowledgeSource;
  href: string;
  readingTime: string;
  date?: string;
  analogy?: string; // Chỉ Cafe Số có
  /** Chữ để tìm, đã bỏ dấu: phần chính (tiêu đề, tóm tắt, thẻ) và phần thân bài */
  search: { title: string; main: string; body: string };
}

/** Bỏ dấu tiếng Việt để gõ "ten mien" vẫn ra "tên miền" */
export const plain = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase();

const searchText = (title: string, main: string[], body = "") => ({ title: plain(title), main: plain([title, ...main].join(" ")), body: plain(body) });

export const knowledgeItems: KnowledgeItem[] = [
  ...guides.map((g) => ({
    slug: g.slug,
    title: g.title,
    summary: g.summary,
    topic: topicOf(g.slug),
    source: "Cẩm nang" as const,
    href: `/kien-thuc/${g.slug}`,
    readingTime: g.readingTime,
    date: g.date,
    search: searchText(g.title, [g.summary, ...g.keywords], g.intro)
  })),
  ...cafeSoArticles.map((a) => ({
    slug: a.slug,
    title: a.title,
    summary: a.summary,
    category: a.category,
    topic: topicOf(a.slug, a.category),
    source: "Cafe Số" as const,
    href: `/cafe-so/${a.slug}`,
    readingTime: a.readingTime,
    date: a.date,
    analogy: a.analogy,
    search: searchText(a.title, [a.summary, ...a.tags], a.content)
  })),
  ...blogPosts.map((p) => ({
    slug: p.slug,
    title: p.title,
    summary: p.summary,
    category: p.category,
    topic: topicOf(p.slug, p.category),
    source: "Blog" as const,
    href: `/blog/${p.slug}`,
    readingTime: p.readingTime,
    date: p.date,
    search: searchText(p.title, [p.summary, ...p.tags], p.content)
  }))
];

export const itemsOf = (source?: KnowledgeSource) => (source ? knowledgeItems.filter((i) => i.source === source) : knowledgeItems);

/** Tìm bài: mọi từ gõ vào đều phải có. Trúng tiêu đề xếp trước, rồi tóm tắt và thẻ, cuối cùng là thân bài */
export function searchItems(query: string, items: KnowledgeItem[]) {
  const words = plain(query).split(/\s+/).filter(Boolean);
  if (!words.length) return items;
  const phrase = words.join(" ");
  const has = (text: string) => words.every((w) => text.includes(w));
  const score = (i: KnowledgeItem) =>
    i.search.title.includes(phrase) ? 5 : has(i.search.title) ? 4 : i.search.main.includes(phrase) ? 3 : has(i.search.main) ? 2 : i.search.body.includes(phrase) ? 1 : 0;
  return items
    .map((item) => ({ item, s: score(item) }))
    .filter((r) => r.s > 0)
    .sort((a, b) => b.s - a.s)
    .map((r) => r.item);
}

/** Bài cùng chủ đề, bắt đầu từ bài nên đọc kế tiếp rồi vòng lại đầu nhóm */
export function sameTopic(href: string) {
  const current = knowledgeItems.find((i) => i.href === href);
  if (!current) return undefined;
  const list = groupByTopic(knowledgeItems).find((g) => g.topic.id === current.topic.id)!.items;
  const at = list.indexOf(current);
  return { topic: current.topic, items: [...list.slice(at + 1), ...list.slice(0, at)] };
}

// Lộ trình đọc cho người mới: hiểu website là gì → vì sao không chỉ dựa Facebook → làm xong web rồi thì sao
export const startHereSlugs = [
  "website-la-gi",
  "website-khac-facebook-the-nao",
  "website-va-seo-khong-chi-la-lam-xong-roi-cho-khach"
];

export const startHereItems = startHereSlugs
  .map((slug) => knowledgeItems.find((item) => item.slug === slug))
  .filter((item): item is KnowledgeItem => Boolean(item));
