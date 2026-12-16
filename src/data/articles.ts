import type { Source } from "./content";

/**
 * INSIGHTS & UPDATES: the article model.
 *
 * Shaped like a headless-CMS document so the source can change later without
 * touching components: replace the arrays below (or the loaders in
 * src/lib/insights.ts) with a CMS query that returns `Article[]`.
 *
 * RULES
 *  - `articles` holds PUBLISHED, APPROVED pieces only. It is empty because no
 *    approved articles have been supplied. Never add placeholder posts here.
 *  - Drafts live in `article-drafts.ts` and are only rendered when the
 *    preview flag is on (see src/lib/insights.ts). They are never indexed.
 *  - Text attributed to Stephen must be exact (see content.ts). Anything the
 *    site writes (titles of drafts, standfirsts, editorial notes) is marked
 *    `siteWritten` so it can be reviewed.
 */

export type ArticleCategory = "essay" | "research" | "update" | "series";

export const categories: Record<ArticleCategory, { name: string; plural: string; note: string }> = {
  essay: { name: "Essay", plural: "Essays", note: "Longer pieces on Genesis, scripture and the questions the books raise." },
  research: { name: "Research note", plural: "Research notes", note: "Shorter notes and commentary: a word, a verse, a reference followed up." },
  update: { name: "Author update", plural: "Author updates", note: "News and announcements from Stephen." },
  series: { name: "Series news", plural: "Series news", note: "Progress on the ten volumes: titles, covers and publication." },
};

export const categoryOrder: ArticleCategory[] = ["essay", "research", "update", "series"];

/** Body content, block by block (maps cleanly onto CMS rich text). */
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  /** A passage set apart: Stephen's words pulled out, with its source. */
  | { type: "pull"; text: string }
  | { type: "scripture"; text: string; ref: string }
  /** Site-written context (e.g. what is established science); always labelled. */
  | { type: "note"; label: string; text: string };

export type ArticleImage = { src: string; alt: string; width: number; height: number; credit?: string };

export type Article = {
  slug: string;
  category: ArticleCategory;
  title: string;
  standfirst: string;
  author: string;
  /** ISO date of real publication; null for an unpublished draft. */
  publishedAt: string | null;
  updatedAt?: string;
  status: "published" | "draft";
  /** Optional lead image: only a supplied, approved image. */
  image?: ArticleImage;
  body: Block[];
  /** Where the words come from. */
  sources: Source[];
  /** Fields the site wrote rather than the author: shown to reviewers. */
  siteWritten?: ("title" | "standfirst" | "notes")[];
  /** Pin as the featured piece on the listing. Otherwise the newest is featured. */
  featured?: boolean;
};

/** Published, approved articles. Intentionally empty: none supplied yet. */
export const articles: Article[] = [];
