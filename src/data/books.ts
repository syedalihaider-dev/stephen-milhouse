/**
 * The ten-volume collection. Volumes are activated through data: give a volume
 * a `title`, `assets` and a `status` of "available" and every section that
 * lists books (collection shelf, footer, /the-series) picks it up. Set `pageReady`
 * when a volume gets its own page under /the-series.
 *
 * Verified facts only. Manuscript page ranges come from the supplied file names
 * (content-source/manuscripts). Nothing here implies publication, release dates
 * or availability for Volumes 2–10.
 */

export type BookStatus =
  /** Lead release; purchase arrangements still pending (see data/site.ts). */
  | "featured"
  /** Manuscript supplied; title, cover and release not confirmed. */
  | "in-manuscript"
  /** Confirmed and on sale (not used yet). */
  | "available";

export type BookAssets = {
  front: string;
  frontAvif?: string;
  frontSmall?: string;
  /** JPEG copy for WebGL textures. */
  frontJpg?: string;
  spine: string;
  back: string;
  /** Pixel size of the front-cover crop. */
  width: number;
  height: number;
  /** Spine width in the same pixel scale (book thickness). */
  spineWidth: number;
};

export type Book = {
  number: number;
  roman: string;
  slug: string;
  /** Working title. Null = not yet supplied — never invent one. */
  title: string | null;
  /** Secondary title line as supplied (pending approval). */
  titleLine?: string | null;
  subtitle?: string | null;
  status: BookStatus;
  manuscriptPages: [number, number];
  /** Scripture covered, only where verified in the manuscript. */
  scripture?: string | null;
  assets?: BookAssets;
  /** Future inner page. Rendered as a link only when `pageReady` is true. */
  href: string;
  pageReady: boolean;
};

export const volumeOneAssets: BookAssets = {
  front: "/images/books/volume-1/front-v2.webp",
  frontAvif: "/images/books/volume-1/front-v2.avif",
  frontSmall: "/images/books/volume-1/front-420-v2.webp",
  frontJpg: "/images/books/volume-1/front-v2.jpg",
  spine: "/images/books/volume-1/spine-v2.webp",
  back: "/images/books/volume-1/back-v2.webp",
  width: 1080,
  height: 1532,
  spineWidth: 139,
};

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

/** Manuscript page ranges per volume, from the supplied files. */
const PAGES: [number, number][] = [
  [1, 177],
  [178, 383],
  [384, 471],
  [472, 668],
  [669, 878],
  [879, 1077],
  [1078, 1340],
  [1341, 1443],
  [1444, 1642],
  [1609, 1900], // overlaps Volume 9 in the supplied file names — flagged for the client
];

export const books: Book[] = PAGES.map((pages, i) => {
  const number = i + 1;
  const base = {
    number,
    roman: ROMAN[i],
    slug: `volume-${number}`,
    manuscriptPages: pages,
    href: `/the-series/volume-${number}`,
    pageReady: number === 1,
  };
  if (number === 1) {
    return {
      ...base,
      // Working title — editable pending Stephen's approval. "Mistery" is intentional (Genesis 2:6).
      title: "I Know Where GOD Lives",
      titleLine: "Demystifying The Mistery",
      // Proposed subtitle — pending approval. (The supplied cover reads "…The First Nine Books Of Genesis".)
      subtitle: "An Exegesis of the First Nine Chapters of Genesis",
      status: "featured" as const,
      scripture: "Genesis 1–9 · King James Version",
      assets: volumeOneAssets,
    };
  }
  return { ...base, title: null, titleLine: null, subtitle: null, status: "in-manuscript" as const, scripture: null };
});

export const volumeOne = books[0];
export const totalVolumes = books.length;
