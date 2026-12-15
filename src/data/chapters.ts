/**
 * The homepage as chapters. Drives the fixed chapter index (right rail), the
 * locator (bottom left) and section anchors. Locators are scripture or
 * manuscript references that each chapter actually draws on — nothing more.
 */
export type Chapter = {
  id: string;
  numeral: string;
  title: string;
  locator: string;
  /** Ivory chapters flip the chrome to dark ink. */
  tone: "dark" | "light";
};

export const chapters: Chapter[] = [
  { id: "top", numeral: "I", title: "Where GOD lives", locator: "Genesis 1:1 — In the beginning", tone: "dark" },
  { id: "question", numeral: "II", title: "The questions", locator: "Genesis 2:6 — A mist from the earth", tone: "dark" },
  { id: "bigger-picture", numeral: "III", title: "The bigger picture", locator: "Genesis 1:6 — The firmament", tone: "light" },
  { id: "inside", numeral: "IV", title: "Inside Volume I", locator: "Manuscript pp. 1–177", tone: "dark" },
  { id: "collection", numeral: "V", title: "Ten volumes", locator: "Manuscript pp. 1–1900", tone: "dark" },
  { id: "volume-one", numeral: "VI", title: "Volume I", locator: "Genesis 1–9 · KJV", tone: "dark" },
  { id: "stephen", numeral: "VII", title: "The author", locator: "Born July 6th, 1959", tone: "dark" },
  { id: "words", numeral: "VIII", title: "In his words", locator: "From the manuscript", tone: "dark" },
  { id: "insights", numeral: "IX", title: "The notebook", locator: "Forthcoming", tone: "light" },
  { id: "begin", numeral: "X", title: "Begin", locator: "Genesis 1:3 — Let there be light", tone: "dark" },
];

export const chapter = (id: string) => chapters.find((c) => c.id === id)!;
