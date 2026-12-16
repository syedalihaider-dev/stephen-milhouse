import type { Metadata } from "next";
import { site } from "@/data/site";

/** The site's share image (src/app/opengraph-image.jpg), kept explicitly on inner pages. */
const shareImage = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: "I Know Where GOD Lives — And it's not where you think. Stephen W. Milhouse, with the Volume 1 cover.",
};

export const absUrl = (path: string) => new URL(path, site.url).href;

/**
 * Metadata for an inner page: canonical URL, Open Graph and Twitter.
 * Child segments replace (not merge) `openGraph`, so every field is set here.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  noindex = false,
  article,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "book" | "profile" | "article";
  /** Keep out of search engines (e.g. draft previews). */
  noindex?: boolean;
  /** Open Graph article fields. */
  article?: { publishedTime?: string; modifiedTime?: string; section?: string };
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      type,
      url: path,
      siteName: site.author,
      title,
      description,
      locale: site.locale,
      images: [shareImage],
      ...(type === "book" ? { authors: [site.author] } : {}),
      ...(type === "profile" ? { firstName: "Stephen", lastName: "Milhouse" } : {}),
      ...(type === "article" ? { authors: [site.author], ...article } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareImage.url],
    },
  };
}

/** Serialise JSON-LD safely for a <script> tag. */
export const jsonLdString = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
