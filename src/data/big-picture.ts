/**
 * The Big Picture — /the-big-picture.
 *
 * The ideas behind I Know Where GOD Lives, told as one movement: from the
 * question, through Genesis and the way the books read it, to the answer
 * the manuscript gives.
 *
 * SOURCES: the Volume 1, 2, 6 and 10 manuscripts (content-source/manuscripts)
 * and the King James Version (public domain).
 *
 * EDITORIAL RULES
 *  - `Extract.text` is the author's exact wording. `…` marks an omission.
 *  - Every passage is labelled for what it is: scripture, Stephen's reading,
 *    reference material reproduced in the manuscript, or established science
 *    stated in this site's own words. The four never share a style.
 *  - Reference material written by others (news reports, encyclopedias,
 *    dictionaries) is described, never quoted as Stephen's.
 *  - Science notes are the site's own, deliberately short, and limited to
 *    what is uncontroversial. They are listed for review in
 *    docs/CONTENT-APPROVAL.md (section 10).
 */

import type { Extract } from "./content";

const ms = (volume: number, text: string, section?: string): Extract => ({
  text,
  source: { section, volume, from: "manuscript" },
  approved: false,
});

export const bigPicturePage = {
  metaTitle: "The Big Picture — I Know Where GOD Lives",
  metaDescription:
    "The ideas behind I Know Where GOD Lives by Stephen W. Milhouse: the question at its centre, Genesis 1–9 read word by word, how scripture, interpretation, research and science are kept apart, and the answer the ten volumes give.",
  relatedLabel: "Continue",
};

/* ------------------------------------------------------------------ Hero */

export const aperture = {
  label: "The Big Picture",
  headline: ["I Know", "Where GOD", "Lives"],
  tagline: "And it’s not where you think.",
  /** Volume 6 — the turn of the whole page: from the heavens, inward. */
  inward: ms(6, "The deeper “inward” we look the further outward we can see."),
  plate: {
    src: "/images/plates/scientist.webp",
    alt: "Thousands of distant galaxies scattered across black space",
    caption: "Webb’s First Deep Field: galaxy cluster SMACS 0723 and the galaxies behind it",
    credit: "NASA, ESA, CSA, STScI / Webb",
  },
  /** Site copy. */
  intro:
    "Most people look up when they picture where GOD lives. Over ten volumes, Stephen W. Milhouse reads the first nine chapters of Genesis word by word, and arrives somewhere else.",
};

/* ------------------------------------------------------------ The origin */

export const origin = {
  label: "Where the search begins",
  /** The verse the manuscript sets before Genesis. */
  epigraph: {
    text: "The secret things belong unto the LORD our God: but those things which are revealed belong unto us and to our children for ever, that we may do all the words of this law.",
    ref: "Deuteronomy 29:29 (KJV)",
  },
  /** Site copy. */
  epigraphNote: "Volume 1 sets this verse before Genesis: what is revealed belongs to the reader.",
  road: ms(1, "We are all on The Road to discovery - uncovering ourselves and, THE GOD who created us."),
  begin: ms(1, "I was convinced my search should begin here. I wanted to know more about this Spirit and I was curious about these waters."),
};

/* ------------------------------------------------------- Genesis 1–9 map */

/** Verses per chapter, Genesis 1–9 (King James Version). */
export const genesisVerses = [31, 25, 24, 26, 32, 22, 24, 22, 29];

export type Marker = {
  volume: number;
  /** "chapter:verse" where the volume's verse-by-verse headings begin. */
  at: string;
  /** Where its headings end, if the volume runs over a stretch. */
  to?: string;
};

/**
 * Where each volume's verse-by-verse reading begins and ends, taken from the
 * "Chapter N verse N" headings in the supplied files. Volume 1 sets out all
 * nine chapters and reads Genesis 1:1.
 */
export const markers: Marker[] = [
  { volume: 1, at: "1:1" },
  { volume: 2, at: "1:2", to: "1:5" },
  { volume: 5, at: "1:8", to: "2:1" },
  { volume: 6, at: "2:2", to: "2:22" },
  { volume: 7, at: "2:23", to: "3:13" },
  { volume: 8, at: "3:14", to: "8:22" },
  { volume: 9, at: "9:1", to: "9:29" },
];

/** Volumes without verse headings: what their files open with (site description). */
export const between = [
  { volume: 3, text: "Angels, Satan and spiritual warfare" },
  { volume: 4, text: "The Revelation, and writings left out of the Bible, such as the Book of Enoch" },
  { volume: 10, text: "King James and the making of his Bible, then the Author’s Conclusion" },
];

export const mapCopy = {
  label: "Genesis 1–9",
  title: "Nine chapters, ten volumes",
  /** Site copy. */
  lede: "The whole collection reads just nine chapters of the Bible. Each band below is one chapter, drawn to its number of verses; the marks show where each volume’s verse-by-verse reading begins.",
  betweenTitle: "Between the verses",
  note: "From the verse headings in the supplied manuscript files. Final volume contents await the author’s confirmation.",
};

/* ----------------------------------------------------- Four ways of reading */

export type Layer = {
  id: "scripture" | "reading" | "research" | "science";
  name: string;
  /** Who is speaking. */
  voice: string;
  /** Site copy: what this kind of text is. */
  explain: string;
};

export const layers: Layer[] = [
  {
    id: "scripture",
    name: "Scripture",
    voice: "The King James Bible",
    explain: "The text being read, quoted exactly, with Strong’s Dictionary for the Hebrew behind each word.",
  },
  {
    id: "reading",
    name: "Interpretation",
    voice: "Stephen’s reading",
    explain: "The author’s own argument. Quoted in his words, spelling and capitals, and always attributed to him.",
  },
  {
    id: "research",
    name: "Research",
    voice: "Other writers, reproduced",
    explain: "Dictionaries, encyclopedias, commentaries and news reports the manuscript gathers. Described on this site, never presented as his writing.",
  },
  {
    id: "science",
    name: "Science",
    voice: "This website",
    explain: "Where a reading leans on science, a short note in plain words says what is established and what is not.",
  },
];

/** One verse, read four ways: Genesis 1:3, in Volume 2. */
export const specimen = {
  label: "Four ways of reading",
  title: "One verse, four voices",
  /** Site copy. */
  lede: "The books move between scripture, interpretation, other writers’ research and science. Here they are kept apart, using the verse on which Volume 2 builds its reading of light and darkness.",
  scripture: { text: "And God said, Let there be light: and there was light.", ref: "Genesis 1:3 (KJV)" },
  /** "pre- existed" in the file is a line-break artefact, shown as "pre-existed". */
  reading: [
    ms(2, "“Darkness”, (Dark Matter and Dark Energy) pre-existed Light Matter and Light Energy.", "Genesis 1:3"),
    ms(2, "Light will cancel out darkness most every time.", "Genesis 1:3"),
  ],
  research:
    "Beside this verse, Volume 2 reproduces news reports from 2006 onward on colliding galaxy clusters such as the Bullet Cluster, which astronomers took as strong evidence that dark matter exists. They are other writers’ work and are not quoted here.",
  science: [
    "Dark matter is inferred from its gravity; it has not been observed directly, and what it is remains unknown. “Dark” means only that it neither gives off nor absorbs light.",
    "Dark energy is the name for whatever is driving the accelerating expansion of the universe, first reported in 1998.",
  ],
  verdict:
    "Reading these as the “darkness” of Genesis is Stephen’s interpretation. It is offered as a reading of scripture, not as a scientific finding.",
  /** His view of the relationship, labelled as his view. */
  view: ms(6, "Science and spirituality are converging the more man learns about himself and his surroundings."),
  viewNote: "The author’s view of where knowledge is heading. It is not a scientific consensus.",
};

/* ------------------------------------------------- The author's conclusions */

export const conclusions = {
  label: "What the ten volumes set out to show",
  title: "At minimum you should now know",
  lead: ms(10, "Let’s hope and pray there was enough here for you to draw your own conclusion because it is your soul and eternity that is at stake.", "Author’s Conclusion"),
  /** A selection from the author's numbered list of fourteen. Numbers are his. */
  items: [
    { n: 1, text: "We are all made up of three parts body … spirit and soul." },
    { n: 2, text: "The difference between the spirit and the soul." },
    { n: 3, text: "Your spirit is both male and female." },
    { n: 4, text: "Where the spirit comes from and where it goes when you pass from this life." },
    { n: 5, text: "What happens to your soul when you pass and the importance of protecting it." },
    { n: 12, text: "GOD is The Ultimate Scientist." },
    { n: 13, text: "Where GOD Lives." },
    { n: 14, text: "We were all created by THE SAME GOD" },
  ],
  source: { section: "Author’s Conclusion", volume: 10, from: "manuscript" } as const,
  note: "A selection from the author’s list of fourteen; the numbers are his. These are the conclusions he argues for, offered for readers to test, not established facts.",
};

/* -------------------------------------------------------------- The answer */

export const answer = {
  label: "The answer the books give",
  /** Volume 6, in the order he writes them. */
  lines: [
    ms(6, "The heart of man beats in the head not in the chest."),
    ms(6, "The organ that contains the essence of all that is y.o.u. Your personality, your memories, and your life experiences."),
    ms(6, "The Brain. The place where your soul is housed. The place where GOD lives in Man."),
  ],
  /** The word, spaced as he spaces it. */
  love: { before: "For if you can define GOD in one word. That word would have to be", word: "L..O..V..E.", after: "And you love from your heart." },
  loveSource: ms(6, "For if you can define GOD in one word. That word would have to be L..O..V..E. And you love from your heart."),
  /** The same idea where it first appears (homepage uses the full passage). */
  first: ms(1, "Revealed to the heart of man. Not the heart that beats in your chest and pumps blood to your organs.", "Author’s Word"),
  firstLabel: "First stated in Volume 1",
  context:
    "Neuroscience studies the brain as the seat of thought, memory and personality. That the soul is housed there, and that GOD lives in man there, is Stephen’s theological reading, offered as faith, not as a scientific claim.",
};

/** The last lines of Volume 10, exactly. */
export const finalWords = {
  lead: "AND NOW YOU CAN SAY:",
  line: "I KNOW WHERE GOD LIVES",
  source: { section: "Author’s Conclusion", volume: 10, from: "manuscript" } as const,
  ctaVolume: "Begin with Volume 1",
  ctaSeries: "See all ten volumes",
};
