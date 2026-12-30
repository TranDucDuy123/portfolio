// Danh sách cẩm nang hiện ở /kien-thuc/<slug>. Thêm cẩm nang mới: tạo file dữ liệu theo guideTypes rồi thêm vào đây,
// và đặt slug vào một chủ đề trong topics.ts.
import type { Guide } from "./guideTypes";
import { socialGuide } from "./socialGuide";
import { birdAffiliateGuide } from "./birdAffiliateGuide";
import { chatbotAiGuide } from "./chatbotAiGuide";

export const guides: Guide[] = [chatbotAiGuide, socialGuide, birdAffiliateGuide];

export const findGuide = (slug?: string) => guides.find((g) => g.slug === slug);
