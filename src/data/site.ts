/**
 * Site-wide configuration. Everything here is editable: domain, names, the
 * purchase arrangement and the newsletter endpoint are deliberately data, so
 * they can be confirmed by the client without touching components.
 */

export const site = {
  /** Official domain — treat as configurable until confirmed. Override with NEXT_PUBLIC_SITE_URL. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.stephenwmilhouse.com",
  author: "Stephen W. Milhouse",
  /** Series name as it appears on the cover and in the manuscript. */
  series: "I Know Where GOD Lives",
  headline: "I KNOW WHERE GOD LIVES",
  tagline: "And it’s not where you think.",
  description:
    "The official home of author Stephen W. Milhouse and I Know Where GOD Lives — a ten-volume literary exegesis of the first nine chapters of Genesis, beginning with Volume 1.",
  locale: "en_US",
  /** Static so the server shell stays cacheable (see Cache Components). Update yearly. */
  copyrightYear: 2026,
} as const;

/**
 * Purchase arrangement for Volume 1. While `url` is null every "Order" CTA opens
 * an honest pending dialog instead of a fake checkout.
 */
export const purchase: { status: "pending" | "available"; url: string | null; label: string } = {
  status: "pending",
  url: null,
  label: "Order Volume 1",
};

/**
 * Newsletter: no backend is configured. While `endpoint` is null the form
 * validates input but never pretends to subscribe anyone.
 */
export const newsletter: { endpoint: string | null } = {
  endpoint: null,
};

/** Contact details have not been supplied. Fill these in when confirmed. */
export const contact: { email: string | null; press: string | null; location: string | null } = {
  email: null,
  press: null,
  location: null,
};

/** Social profiles — add only verified URLs. Empty arrays render nothing. */
export const socials: { label: string; href: string }[] = [];
