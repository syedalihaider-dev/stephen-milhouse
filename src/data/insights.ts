import { articles } from "./articles";
import { mediaItems } from "./media";

/**
 * The homepage notebook feed: published articles (src/data/articles.ts) and
 * media items (src/data/media.ts), derived here so there is one source of
 * truth. Both are empty until approved content is supplied, so the homepage
 * shows its honest "No entries yet" index. Drafts never appear here.
 */

export type InsightKind = "insight" | "update" | "media";

export type Insight = {
  slug: string;
  kind: InsightKind;
  title: string;
  excerpt: string;
  /** ISO date of real publication. */
  date: string;
  href: string;
};

export const insights: Insight[] = [
  ...articles
    .filter((a) => a.status === "published" && a.publishedAt)
    .map((a) => ({
      slug: a.slug,
      kind: (a.category === "update" || a.category === "series" ? "update" : "insight") as InsightKind,
      title: a.title,
      excerpt: a.standfirst,
      date: a.publishedAt!,
      href: `/insights/${a.slug}`,
    })),
  ...mediaItems.map((m) => ({ slug: m.id, kind: "media" as const, title: m.title, excerpt: m.summary ?? m.outlet, date: m.date, href: "/media" })),
];
