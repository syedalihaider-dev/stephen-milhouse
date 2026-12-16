/**
 * Navigation model. Inner pages that exist are linked directly; everything
 * else points at its homepage chapter (`/#chapter`). On the homepage the
 * header scrolls to those chapters instead of reloading. The planned pages
 * list: flip `ready` to true when a route ships and it becomes a real link.
 */

export type NavItem = { label: string; href: string };

/** Header + mobile menu + footer. */
export const primaryNav: NavItem[] = [
  { label: "The Series", href: "/the-series" },
  { label: "Volume 1", href: "/the-series/volume-1" },
  { label: "Inside the Book", href: "/#inside" },
  { label: "The Big Picture", href: "/the-big-picture" },
  { label: "About Stephen", href: "/about-stephen" },
  { label: "Insights", href: "/#insights" },
];

/** "/#chapter" → "#chapter" when the link points at the homepage. */
export const homeHash = (href: string) => (href.startsWith("/#") ? href.slice(1) : null);

export type PlannedPage = NavItem & { ready: boolean };

/** Planned inner pages (later phases). */
export const plannedPages: PlannedPage[] = [
  { label: "The Series", href: "/the-series", ready: true },
  { label: "The Big Picture", href: "/the-big-picture", ready: true },
  { label: "About Stephen", href: "/about-stephen", ready: true },
  { label: "Insights & Updates", href: "/insights", ready: false },
  { label: "Media & Interviews", href: "/media", ready: false },
  { label: "Contact", href: "/contact", ready: false },
  { label: "Store", href: "/store", ready: false },
];

export const legalPages: PlannedPage[] = [
  { label: "Privacy", href: "/privacy", ready: false },
  { label: "Terms", href: "/terms", ready: false },
];
