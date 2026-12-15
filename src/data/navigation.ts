/**
 * Navigation model. Phase 1 is homepage-only, so header links point at
 * homepage chapters. The `pages` list describes the planned inner pages:
 * flip `ready` to true when a route ships and it becomes a real link in the
 * footer (and can replace its anchor in the header).
 */

export type NavItem = { label: string; href: string };

/** Header + mobile menu: homepage chapters. */
export const primaryNav: NavItem[] = [
  { label: "The Series", href: "#collection" },
  { label: "Volume 1", href: "#volume-one" },
  { label: "Inside the Book", href: "#inside" },
  { label: "The Bigger Picture", href: "#bigger-picture" },
  { label: "About Stephen", href: "#stephen" },
  { label: "Insights", href: "#insights" },
];

export type PlannedPage = NavItem & { ready: boolean };

/** Planned inner pages (later phases). */
export const plannedPages: PlannedPage[] = [
  { label: "The Series", href: "/series", ready: false },
  { label: "The Bigger Picture", href: "/the-bigger-picture", ready: false },
  { label: "About Stephen", href: "/about", ready: false },
  { label: "Insights & Updates", href: "/insights", ready: false },
  { label: "Media & Interviews", href: "/media", ready: false },
  { label: "Contact", href: "/contact", ready: false },
  { label: "Store", href: "/store", ready: false },
];

export const legalPages: PlannedPage[] = [
  { label: "Privacy", href: "/privacy", ready: false },
  { label: "Terms", href: "/terms", ready: false },
];
