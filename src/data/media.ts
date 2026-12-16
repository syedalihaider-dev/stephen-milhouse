/**
 * MEDIA & INTERVIEWS: the media model.
 *
 * Intentionally empty: no interviews, podcasts, video appearances or press
 * coverage have been supplied. Add an item only when it is genuine and its
 * link has been checked. Never add sample items, outlet names, logos or
 * thumbnails that imply an interview took place.
 *
 * Shaped like CMS documents: a CMS can replace `mediaItems` with a query
 * returning `MediaItem[]`.
 */

export type MediaKind = "interview" | "podcast" | "video" | "press";

export const mediaKinds: Record<MediaKind, { name: string; plural: string; note: string }> = {
  interview: { name: "Interview", plural: "Interviews", note: "Conversations with Stephen about the series and the questions behind it." },
  podcast: { name: "Podcast", plural: "Podcasts", note: "Audio episodes and radio appearances." },
  video: { name: "Video", plural: "Video", note: "Recorded talks, readings and video interviews." },
  press: { name: "Press", plural: "Press coverage", note: "Articles, reviews and mentions in print and online." },
};

export const mediaKindOrder: MediaKind[] = ["interview", "podcast", "video", "press"];

export type MediaItem = {
  id: string;
  kind: MediaKind;
  title: string;
  /** Publication, show or channel, as it names itself. */
  outlet: string;
  /** ISO date the piece was published or aired. */
  date: string;
  /** The genuine, checked link to the piece. */
  url: string;
  summary?: string;
  /** Running time, e.g. "42 min" (audio and video). */
  duration?: string;
  /**
   * Video embed. Loaded only when the visitor presses play (no third-party
   * requests before that). YouTube uses the privacy-enhanced domain.
   */
  embed?: { provider: "youtube" | "vimeo"; id: string };
  /** A real still or photograph supplied with permission; never a mock-up. */
  image?: { src: string; alt: string; width: number; height: number; credit?: string };
  /** Pin as the featured item. Otherwise the newest is featured. */
  featured?: boolean;
  /** Who checked the item and when, for the content log. Not displayed. */
  verified: { by: string; on: string };
};

export const mediaItems: MediaItem[] = [];

/**
 * Resources for journalists. Each is listed with its true status; nothing is
 * offered for download until the file exists and is approved.
 */
export type PressResource = { label: string; detail: string; status: "available" | "awaiting" | "not-supplied"; href?: string };

export const pressResources: PressResource[] = [
  { label: "Author photograph", detail: "High-resolution, with photographer credit", status: "not-supplied" },
  { label: "Short biography", detail: "Drawn from “About the Author” on the Volume 1 cover", status: "awaiting" },
  { label: "Volume 1 cover", detail: "Front cover image for publication", status: "awaiting" },
  { label: "Book details", detail: "ISBN, publisher, formats and publication date", status: "not-supplied" },
  { label: "Review copies", detail: "How to request one", status: "not-supplied" },
];
