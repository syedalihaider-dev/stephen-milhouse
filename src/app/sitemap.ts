import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { plannedPages } from "@/data/navigation";
import { books } from "@/data/books";
import { articles } from "@/data/articles";

/**
 * Lists only routes that exist. Planned inner pages and volume pages are
 * added automatically when their `ready` / `pageReady` flags are switched on.
 * Published articles are listed; drafts never are.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (p: string) => new URL(p, site.url).href;
  return [
    { url: url("/"), changeFrequency: "monthly", priority: 1 },
    ...plannedPages.filter((p) => p.ready).map((p) => ({ url: url(p.href), changeFrequency: "monthly" as const, priority: 0.8 })),
    ...books.filter((b) => b.pageReady).map((b) => ({ url: url(b.href), changeFrequency: "monthly" as const, priority: 0.7 })),
    ...articles
      .filter((a) => a.status === "published" && a.publishedAt)
      .map((a) => ({ url: url(`/insights/${a.slug}`), lastModified: a.updatedAt ?? a.publishedAt!, changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
