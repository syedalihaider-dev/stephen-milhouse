import { articles, categoryOrder, type Article, type ArticleCategory, type Block } from "@/data/articles";
import { articleDrafts } from "@/data/article-drafts";
import { mediaItems, type MediaItem } from "@/data/media";

/**
 * Content loaders for Insights and Media. Pages call only these functions,
 * so moving the content to a CMS means changing this file, not the pages.
 * They are async for that reason.
 *
 * Drafts: set INSIGHTS_PREVIEW=drafts (at build or dev time) to include the
 * review drafts in src/data/article-drafts.ts. Off by default, so a normal
 * production build never shows them.
 */
export const draftsEnabled = process.env.INSIGHTS_PREVIEW === "drafts";

const byNewest = (a: { publishedAt: string | null }, b: { publishedAt: string | null }) =>
  (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "");

/** Published articles, newest first, then drafts (when previewing) in file order. */
export async function getArticles(): Promise<Article[]> {
  const published = articles.filter((a) => a.status === "published" && a.publishedAt).sort(byNewest);
  return draftsEnabled ? [...published, ...articleDrafts] : published;
}

export async function getArticle(slug: string): Promise<Article | null> {
  return (await getArticles()).find((a) => a.slug === slug) ?? null;
}

/** The piece to lead with: the pinned one, otherwise the first. */
export const pickFeatured = (list: Article[]) => list.find((a) => a.featured) ?? list[0] ?? null;

/** Previous (newer) and next (older) in listing order. */
export async function getAdjacent(slug: string) {
  const list = await getArticles();
  const i = list.findIndex((a) => a.slug === slug);
  return { prev: i > 0 ? list[i - 1] : null, next: i >= 0 && i < list.length - 1 ? list[i + 1] : null };
}

/** Categories that actually have entries, in house order. */
export const categoriesInUse = (list: Article[]): ArticleCategory[] => categoryOrder.filter((c) => list.some((a) => a.category === c));

const blockText = (b: Block) => ("text" in b ? b.text : "");

/** Reading time at 230 words a minute, at least one minute. */
export const readingMinutes = (a: Article) =>
  Math.max(1, Math.round(a.body.map(blockText).join(" ").split(/\s+/).filter(Boolean).length / 230));

export { formatDate, articleHref } from "./insights-format";

/** Media items, newest first. */
export async function getMedia(): Promise<MediaItem[]> {
  return [...mediaItems].sort((a, b) => b.date.localeCompare(a.date));
}
