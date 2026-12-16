/**
 * Volume 1 page — /the-series/volume-1.
 *
 * SOURCE: content-source/manuscripts/
 *   "I Know Where GOD Lives volume 1 pages 1 to 177 10252026 corrected (2).docx"
 *
 * Same editorial rules as data/content.ts:
 *  - `Extract.text` is copied exactly from the manuscript (spelling, capitals
 *    and punctuation are the author's). `…` marks an omission for length.
 *  - The manuscript has no Word heading styles; section names below are the
 *    lines the author set large and bold. Where a stretch of the manuscript has
 *    no heading of its own, `heading` is null and `note` is the website's own
 *    plain description, shown in a different style so the two never mix.
 *  - The draft also reproduces other writers' material (dictionary entries,
 *    encyclopedia pages, articles on Bible translation, science references).
 *    Those stretches are marked `kind: "reference"` and are never quoted as
 *    Stephen's words. Their sources are listed in docs/CONTENT-APPROVAL.md.
 *  - Nothing here proposes chapter titles or a part structure. The order is
 *    the order of the supplied file.
 */

import type { Extract } from "./content";

export type SequenceKind =
  /** Stephen's own writing. */
  | "author"
  /** Scripture, King James Version. */
  | "scripture"
  /** Material reproduced from other sources. */
  | "reference";

export type SequenceEntry = {
  id: string;
  /** The manuscript's own heading, exactly as set. Null when it has none. */
  heading: string | null;
  /** Website description — used when there is no heading, or to say what a stretch contains. */
  note?: string;
  kind: SequenceKind;
  extract?: Extract;
  /** A date, scripture reference or similar detail printed in the manuscript. */
  meta?: string;
};

const ms = (text: string, section?: string): Extract => ({
  text,
  source: { section, volume: 1, from: "manuscript" },
  approved: false,
});

export const kindLabel: Record<SequenceKind, string> = {
  author: "The author",
  scripture: "Scripture · KJV",
  reference: "Reference material",
};

/** The order in which the Volume 1 manuscript runs (pp. 1–177). */
export const sequence: SequenceEntry[] = [
  {
    id: "the-book",
    heading: "The Book",
    kind: "author",
    extract: ms("Whether you’re sure or unsure of your beliefs, this Book will move you to seek The Truth", "The Book"),
  },
  {
    id: "authors-word",
    heading: "Author’s Word",
    kind: "author",
    extract: ms("Pay more attention to what is written… than how it is written, so that the why it was written can be revealed.", "Author’s Word"),
  },
  {
    id: "title-page",
    heading: "“I Know Where GOD LIVES”",
    note: "The title page: Demystifying The Mistery · Genesis Chapters 1-9 · Vol 1.",
    kind: "author",
    meta: "By: Stephen W. Milhouse",
  },
  {
    id: "disclosure",
    heading: "Disclosure",
    kind: "author",
    extract: ms("Let “us” begin by saying: “we” are not theologian, Christian scholar, or modern day prophet. “We” are “man”.", "Disclosure"),
  },
  {
    id: "how-wee",
    heading: "“How wee… we must be”",
    note: "A poem.",
    kind: "author",
    extract: ms("We see GOD in the trees. We see GOD in the breeze.", "“How wee… we must be”"),
    meta: "By: Stephen Milhouse February 19, 2004",
  },
  {
    id: "who-are-we",
    heading: "Who are “we”?",
    kind: "author",
    extract: ms("I use the words “we” and “are” instead of “I” and “am” to refer to “ourselves” because…as I’ve stated earlier “we are” all composite “beings” composed of Spirit…Body and Soul.", "Who are “we”?"),
  },
  {
    id: "guarantee",
    heading: "Personal Guarantee",
    kind: "author",
    extract: ms("This book will challenge and change how you view life, death, self and GOD.", "Personal Guarantee"),
  },
  {
    id: "deuteronomy",
    heading: "Chapter 29",
    note: "Deuteronomy 29:29, set as the book’s epigraph.",
    kind: "scripture",
    meta: "The Fifth Book of Moses, called Deuteronomy",
  },
  {
    id: "exegesis",
    heading: "What is an exegesis you ask?",
    note: "Dictionary definitions of the word, then the author’s account of his own “Road”.",
    kind: "author",
    extract: ms("We are all on one “Road” or another. A journey no one can make for you. You have to walk it yourself one “step” at a time."),
  },
  {
    id: "the-road",
    heading: "The Road",
    note: "A poem.",
    kind: "author",
    meta: "by: stephen milhouse 01/10/87 Revised09/30/96",
  },
  {
    id: "english-bible",
    heading: "English Translations of the Bible",
    note: "Background reading on how the Bible came into English, and on its translations, reproduced from other writers.",
    kind: "reference",
  },
  {
    id: "search-begins",
    heading: null,
    note: "The author explains where his search begins: Genesis 1:2.",
    kind: "author",
    extract: ms("I was convinced my search should begin here. I wanted to know more about this Spirit and I was curious about these waters."),
  },
  {
    id: "genesis",
    heading: "The First Book of Moses, called Genesis",
    note: "Genesis Chapters 1 to 9 in full, from the King James Bible with Strong’s Dictionary.",
    kind: "scripture",
  },
  {
    id: "questions",
    heading: "Who or What is GOD?",
    note: "The questions the study begins with, followed by reference readings on the idea of God, monotheism and henotheism.",
    kind: "author",
    extract: ms("Can GOD really ever be explained or clearly defined?"),
  },
  {
    id: "alphabets",
    heading: "The Hebrew Alphabet",
    note: "The Hebrew and Greek alphabets, as reference.",
    kind: "reference",
  },
  {
    id: "the-words",
    heading: null,
    note: "Why the book reads scripture word by word.",
    kind: "author",
    extract: ms("I simply refuse to read over a word without completely understanding or comprehending its meaning."),
  },
  {
    id: "in-the-beginning",
    heading: null,
    note: "Genesis 1:1, word by word: “create” and “make”, “heaven”.",
    kind: "author",
    extract: ms("GOD created the heaven and the earth as opposed to “making” the heaven and the earth.", "Genesis 1:1"),
  },
  {
    id: "atmosphere",
    heading: null,
    note: "Reference readings on Earth’s atmosphere, its structure and the chemical elements, with the author’s notes.",
    kind: "reference",
  },
];

/** Where the manuscript goes next (verified in the Volume 2 file). */
export const continues = {
  text: "The manuscript continues in Volume 2 with Genesis 1:2 —",
  verse: "“And the earth was without form, and void; and darkness was upon the face of the deep.”",
};

/** The hero's three faces of the book — what the reader is looking at. */
export const faces = [
  { id: "front", label: "Front cover", text: "The official Volume 1 cover." },
  { id: "spine", label: "Spine", text: "The title and the author’s name." },
  { id: "back", label: "Back cover", text: "About the Book and About the Author." },
] as const;

/** Author's own words on how the book reads scripture and science. */
export const scienceAndScripture = {
  label: "Scripture & science",
  title: "Two kinds of reading, kept apart",
  author: ms(
    "The next few pages scientifically explain heaven and how it relates to our earth’s atmosphere. Don’t get lost because science and The Bible have common explainable points.",
    "Author’s notes"
  ),
  editorial: [
    "Volume 1 reproduces reference material on Earth’s atmosphere, its structure and the chemical elements. That material describes established science.",
    "Where the author connects it with scripture, the connection is his interpretation. It is not a scientific finding, and this site presents it as interpretation.",
  ],
  verse: { text: "It is he that sitteth upon the circle of the earth, and the inhabitants thereof are as grasshoppers; that stretcheth out the heavens as a curtain…", ref: "Isaiah 40:22 (KJV), quoted in the manuscript" },
};

/** Short passages from the manuscript, shown together. */
export const passages: Extract[] = [
  ms("The Truth does not belong to Man. The Truth is a Spirit."),
  ms("We believe no single person has a monopoly on the TRUTH as it pertains to GOD.", "Disclosure"),
  ms("There are tremendous amounts of historical knowledge in The Holy Bible. There are also tremendous amounts of signs and symbols. Signs and symbols are for the conscious mind."),
];

/** The page's own framing copy (site-written; listed for approval). */
export const volumeOnePage = {
  metaTitle: "Volume 1 — I Know Where GOD Lives: Demystifying The Mistery",
  metaDescription:
    "Volume 1 of I Know Where GOD Lives by Stephen W. Milhouse: Demystifying The Mistery, reading Genesis Chapters 1–9 in the King James Version. The official cover, the manuscript’s opening sections and verified details.",
  label: "Volume I of ten",
  aboutLabel: "About the book",
  sequenceLabel: "Inside the manuscript",
  sequenceTitle: "How Volume 1 runs",
  sequenceLede:
    "In the order of the working manuscript. Headings set in the serif are the manuscript’s own; the plainer lines are this site’s descriptions. Final chapter titles are awaiting the author’s approval.",
  genesisLabel: "The text it reads",
  genesisTitle: "Genesis, Chapters 1 to 9",
  genesisLede: "Volume 1 sets out the nine chapters in full, from the King James Bible with Strong’s Dictionary. Each opens:",
  passagesLabel: "From the manuscript",
  detailsLabel: "Details",
  detailsNote: "Only confirmed details are listed. Publisher, formats, page count and price will appear here once they are confirmed.",
  relatedLabel: "Continue",
};
