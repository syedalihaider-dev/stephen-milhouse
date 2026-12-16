/**
 * The Series page — /the-series.
 *
 * Site-written framing copy (listed in docs/CONTENT-APPROVAL.md). Facts come
 * from data/books.ts only: page ranges from the supplied manuscript file names,
 * Volume 1's working title and cover. Volumes 2–10 have no title, cover,
 * description, date or availability, and none is suggested here.
 */

import type { Extract } from "./content";

export const seriesPage = {
  metaTitle: "The Series — I Know Where GOD Lives",
  metaDescription:
    "I Know Where GOD Lives by Stephen W. Milhouse: one working manuscript of ten volumes. Volume 1, Demystifying The Mistery, opens the series with Genesis Chapters 1–9.",
  label: "The Series",
  lede: "One working manuscript, set out in ten volumes. Volume 1 opens it.",
  intro:
    "The volumes follow one another through a single continuous manuscript. Volume 1 has a working title and its official cover. The titles, covers and release plans of Volumes 2 to 10 will be announced when the author confirms them.",

  ledgerLabel: "The ten volumes",
  ledgerTitle: "Where each volume sits in the manuscript",
  ledgerNote: "Manuscript page ranges, as given in the supplied files.",

  leadLabel: "Begin here",
  leadCta: "Explore Volume 1",

  pendingTitle: "Title to be announced",
  pendingStatus: "In manuscript",

  relatedLabel: "Continue",
};

/** Closing words — exact, from the Volume 10 manuscript. */
export const seriesClosing: Extract = {
  text: "If I made you go hmmm at any point in this book, then I am satisfied my goal was accomplished",
  source: { section: "Author’s Conclusion", volume: 10, from: "manuscript" },
  approved: false,
};

/** Related pages, shared by every inner page. */
export const related = {
  series: { label: "The Series", href: "/the-series", note: "All ten volumes" },
  volumeOne: { label: "Volume 1", href: "/the-series/volume-1", note: "Demystifying The Mistery" },
  stephen: { label: "About Stephen", href: "/about-stephen", note: "The author’s story" },
  bigPicture: { label: "The Big Picture", href: "/the-big-picture", note: "The ideas behind the books" },
  insights: { label: "Insights & Updates", href: "/insights", note: "Essays, notes and news" },
  media: { label: "Media & Interviews", href: "/media", note: "Interviews and press" },
};
