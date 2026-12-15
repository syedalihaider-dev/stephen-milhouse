/**
 * Insights, updates and media. Intentionally empty: no approved articles or
 * project updates have been supplied. Add real entries here and the homepage
 * preview renders them (newest first) — never add placeholder posts.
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

export const insights: Insight[] = [];
