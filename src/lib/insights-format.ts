/** Pure helpers shared by server pages and client components (no data imports). */

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export const articleHref = (slug: string) => `/insights/${slug}`;
