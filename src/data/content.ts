/**
 * Homepage copy.
 *
 * EDITORIAL RULES (see docs/CONTENT-APPROVAL.md):
 *  - Every `text` attributed to Stephen is an EXACT extract from the supplied
 *    manuscript (content-source/manuscripts) or from the supplied cover
 *    (public/images/stephen-milhouse-book-cover-updated.jpg). Spelling, capitals and
 *    punctuation are his — "Mistery", "wonderous", "GODS’" are intentional.
 *  - An ellipsis (…) inside an extract marks an omission made for length and
 *    is listed in the approval document.
 *  - The manuscript is a working compilation that also contains dictionary
 *    entries, encyclopedia pages and other writers' articles. Only Stephen's
 *    own commentary is quoted here.
 *  - Scripture is the King James Version (public domain), as used in the manuscript.
 *  - `approved: false` = extracted and verified, awaiting the author's sign-off.
 */

export type Source = {
  /** e.g. "Author’s Word" — the manuscript's own section label where one exists. */
  section?: string;
  volume?: number;
  /** "manuscript" or "cover" (the back cover of Volume 1). */
  from: "manuscript" | "cover";
};

export type Extract = { text: string; source: Source; approved: boolean };

export const cite = (s: Source) => {
  const where = s.from === "cover" ? "Volume 1, back cover" : s.volume ? `Manuscript, Volume ${s.volume}` : "Manuscript";
  return s.section ? `${s.section} — ${where}` : where;
};

/* ------------------------------------------------------------------ Hero */

export const hero = {
  kicker: "Stephen W. Milhouse",
  kickerNote: "A ten-volume literary project",
  /** Required headline, split for the typographic composition. */
  headline: ["I Know", "Where GOD", "Lives"],
  tagline: "And it’s not where you think.",
  ctas: {
    series: "Explore the Book Series",
    story: "Discover Stephen’s Story",
  },
};

/* ----------------------------------------------------- Central question */

export const centralQuestion = {
  label: "The central question",
  question: "Where does GOD live?",
  heart: {
    text: "Revealed to the heart of man. Not the heart that beats in your chest and pumps blood to your organs. The heart that “beats” in your head and pumps thoughts, ideas, visions and dreams to your “frame”.",
    source: { section: "Author’s Word", volume: 1, from: "manuscript" },
    approved: false,
  } satisfies Extract,
  mist: {
    scripture: { text: "But there went up a mist from the earth, and watered the whole face of the ground.", ref: "Genesis 2:6 (KJV)" },
    explanation: {
      text: "Also note that Mystery is purposely misspelled in the subtitle Demystifying The Mistery because I am referring to Genesis 2:6-8",
      source: { section: "Author’s Word", volume: 1, from: "manuscript" },
      approved: false,
    } satisfies Extract,
    closing: {
      text: "Signs and symbols are for the conscious minds. Individuals who read this book need to be conscious and open-minded. The answers will be revealed.",
      source: { section: "Author’s Word", volume: 1, from: "manuscript" },
      approved: false,
    } satisfies Extract,
  },
};

/**
 * The questions the manuscript itself asks — Stephen's own words, verbatim.
 * Shown in "The Question" chapter as the questions the project explores.
 */
export const questions: Extract[] = [
  { text: "Who or What is GOD?", source: { volume: 1, from: "manuscript" }, approved: false },
  { text: "Can GOD really ever be explained or clearly defined?", source: { volume: 1, from: "manuscript" }, approved: false },
  { text: "But just what is this spirit? Where did it/he/she/they come from?", source: { volume: 1, from: "manuscript" }, approved: false },
  { text: "What exactly is Light? - Physical or Spiritual?", source: { volume: 2, from: "manuscript" }, approved: false },
  { text: "Why did GOD create Man?", source: { volume: 2, from: "manuscript" }, approved: false },
  { text: "Where do you want, or plan, to spend eternity?", source: { section: "Author’s Word", volume: 1, from: "manuscript" }, approved: false },
];

/* ------------------------------------------------------ The bigger picture */

/**
 * A photograph hung beside a subject. Every plate is a real image from the
 * NASA image library (public domain; credits as NASA publishes them).
 * They illustrate the scripture; they are not evidence for the reading.
 */
export type Plate = {
  src: string;
  alt: string;
  /** What the photograph actually shows, from NASA's own description. */
  caption: string;
  credit: string;
};

export type Subject = {
  id: string;
  title: string;
  scripture?: { text: string; ref: string };
  extract: Extract;
  /** Editorial context that separates interpretation from established science. */
  context?: string;
  plate: Plate;
};

const plate = (id: string, p: Omit<Plate, "src">): Plate => ({
  src: `/images/plates/${id}.webp`,
  ...p,
});

export const biggerPicture = {
  label: "The Bigger Picture",
  title: "Genesis, read in the light of the heavens",
  intro: {
    text: "Stephen Milhouse leads readers on an enlightening expedition, blending rigorous research with accessible language, to make the complexities of these ancient texts more understandable and comprehensible to modern day readers.",
    source: { section: "About the Book", from: "cover" },
    approved: false,
  } satisfies Extract,
  note: "Subjects as they appear in Stephen’s working manuscript. The interpretations are the author’s own; where science is mentioned, the context note marks what is established and what is interpretation. Photographs: NASA image library.",
  subjects: [
    {
      id: "creation",
      title: "Creation",
      plate: plate("creation", {
        alt: "Towering columns of gas and dust in the Eagle Nebula, seen against a field of stars",
        caption: "The “Pillars of Creation” in the Eagle Nebula, in near-infrared light",
        credit: "NASA, ESA / Hubble",
      }),
      scripture: { text: "In the beginning God created the heaven and the earth.", ref: "Genesis 1:1" },
      extract: {
        text: "You can create and/or make something from nothing if you are GOD, but if you are man, the best you can ever hope to do is make something from something that pre-exists.",
        source: { section: "Genesis 1:1", volume: 1, from: "manuscript" },
        approved: false,
      },
    },
    {
      id: "firmament",
      title: "The heaven & the firmament",
      plate: plate("firmament", {
        alt: "The Moon above the thin blue band of Earth’s atmosphere, photographed from orbit",
        caption: "The Moon, Earth’s limb and its thin blue atmosphere, from the International Space Station",
        credit: "NASA · Expedition 51",
      }),
      scripture: { text: "And God said, Let there be a firmament in the midst of the waters, and let it divide the waters from the waters.", ref: "Genesis 1:6" },
      extract: {
        text: "The heaven (lower case) here is another name for our atmosphere but can also signify the space (firmament) that is home to our sun and moon.",
        source: { section: "Author’s Note", volume: 1, from: "manuscript" },
        approved: false,
      },
    },
    {
      id: "waters",
      title: "The waters of the deep",
      plate: plate("waters", {
        alt: "Glowing clouds of gas rising like cliffs beneath a starry blue sky",
        caption: "The “Cosmic Cliffs” of the Carina Nebula, a star-forming region 7,600 light-years away",
        credit: "NASA, ESA, CSA, STScI / Webb",
      }),
      scripture: { text: "And the Spirit of God moved upon the face of the waters.", ref: "Genesis 1:2" },
      extract: {
        text: "But what waters were being referred to?? Certainly not any waters on the Earth",
        source: { section: "Genesis 1:2", volume: 2, from: "manuscript" },
        approved: false,
      },
    },
    {
      id: "light",
      title: "Light & darkness",
      plate: plate("light", {
        alt: "A band of sunrise light along Earth’s curved horizon, with night below",
        caption: "An orbital sunrise over the dark Earth, from the International Space Station",
        credit: "NASA · Expedition 24",
      }),
      scripture: { text: "And God saw the light, that it was good: and God divided the light from the darkness.", ref: "Genesis 1:4" },
      extract: {
        text: "GOD is the bringer of light. GOD brought light into the darkness. Therefore darkness was already.",
        source: { section: "Genesis 1:4", volume: 2, from: "manuscript" },
        approved: false,
      },
    },
    {
      id: "dark-matter",
      title: "Dark matter & dark energy",
      plate: plate("dark-matter", {
        alt: "A dense cluster of galaxies with a violet haze overlaid across its centre",
        caption: "Galaxy cluster Abell 1689; the violet overlay maps dark matter inferred from gravitational lensing",
        credit: "NASA, ESA / Hubble",
      }),
      extract: {
        text: "Normal (light) matter is separating from dark (matter) as galaxies collide in deep space.",
        source: { section: "Genesis 1:4", volume: 2, from: "manuscript" },
        approved: false,
      },
      context:
        "Astronomers infer dark matter and dark energy from gravity and the expansion of the universe; what they are has not been determined. Stephen reads these observations through Genesis — an interpretation, not a scientific finding.",
    },
    {
      id: "triad",
      title: "Body, soul & spirit",
      plate: plate("triad", {
        alt: "Earth rising above the grey horizon of the Moon",
        caption: "Earth rising over the lunar horizon, from the Lunar Reconnaissance Orbiter",
        credit: "NASA / Goddard / Arizona State University",
      }),
      scripture: { text: "and I pray God your whole spirit and soul and body be preserved blameless", ref: "1 Thessalonians 5:23" },
      extract: {
        text: "Each man and woman born into this world is a being made of three (3) distinct components",
        source: { section: "Disclosure", volume: 1, from: "manuscript" },
        approved: false,
      },
    },
    {
      id: "scientist",
      title: "The ultimate scientist",
      plate: plate("scientist", {
        alt: "Thousands of distant galaxies scattered across black space",
        caption: "Webb’s First Deep Field: galaxy cluster SMACS 0723 and the galaxies behind it",
        credit: "NASA, ESA, CSA, STScI / Webb",
      }),
      extract: {
        text: "Try thinking of GOD in more scientific terms. Think of GOD as THE ULTIMATE SCIENTIST.",
        source: { volume: 6, from: "manuscript" },
        approved: false,
      },
      context: "A theological framing from the manuscript. It describes Stephen’s way of reading scripture, not a scientific result.",
    },
  ] satisfies Subject[],
};

/* ------------------------------------------------------ Inside Volume 1 */

export type Folio = {
  id: string;
  /** Section label exactly as it appears in the manuscript. */
  label: string;
  kind: "text" | "poem" | "genesis" | "question";
  extract?: Extract;
  lines?: string[];
  meta?: string;
};

export const genesisOpenings: { chapter: number; text: string }[] = [
  { chapter: 1, text: "In the beginning God created the heaven and the earth." },
  { chapter: 2, text: "Thus the heavens and the earth were finished, and all the host of them." },
  { chapter: 3, text: "Now the serpent was more subtil than any beast of the field which the LORD God had made." },
  { chapter: 4, text: "And Adam knew Eve his wife; and she conceived, and bare Cain, and said, I have gotten a man from the LORD." },
  { chapter: 5, text: "This is the book of the generations of Adam." },
  { chapter: 6, text: "And it came to pass, when men began to multiply on the face of the earth, and daughters were born unto them," },
  { chapter: 7, text: "And the LORD said unto Noah, Come thou and all thy house into the ark;" },
  { chapter: 8, text: "And God remembered Noah, and every living thing, and all the cattle that was with him in the ark:" },
  { chapter: 9, text: "And God blessed Noah and his sons, and said unto them, Be fruitful, and multiply, and replenish the earth." },
];

export const insideVolume = {
  /** The manuscript's own title page, line for line. */
  titlePage: ["“I Know Where GOD LIVES”", "Demystifying The Mistery", "By: Stephen W. Milhouse", "Genesis Chapters 1-9", "Vol 1."],
  label: "Inside Volume 1",
  title: "The first leaves of the manuscript",
  lede: "Genesis Chapters 1–9, Vol 1. — in the order the working manuscript opens.",
  note: "Section names are taken from the working manuscript; final chapter titles await the author’s approval.",
  folios: [
    {
      id: "the-book",
      label: "The Book",
      kind: "text",
      extract: {
        text: "Whether you’re sure or unsure of your beliefs, this Book will move you to seek The Truth",
        source: { section: "The Book", volume: 1, from: "manuscript" },
        approved: false,
      },
    },
    {
      id: "authors-word",
      label: "Author’s Word",
      kind: "text",
      extract: {
        text: "Pay more attention to what is written… than how it is written, so that the why it was written can be revealed.",
        source: { section: "Author’s Word", volume: 1, from: "manuscript" },
        approved: false,
      },
    },
    {
      id: "disclosure",
      label: "Disclosure",
      kind: "text",
      extract: {
        text: "Let “us” begin by saying: “we” are not theologian, Christian scholar, or modern day prophet. “We” are “man”.",
        source: { section: "Disclosure", volume: 1, from: "manuscript" },
        approved: false,
      },
    },
    {
      id: "how-wee",
      label: "“How wee… we must be”",
      kind: "poem",
      meta: "By: Stephen Milhouse February 19, 2004",
      lines: [
        "We see GOD in the trees. We see GOD in the breeze.",
        "We see GOD in a little bitty baby’s knees.",
        "We see GOD in the air.",
        "We see GOD in your face…",
        "We see GOD in your hair …",
        "We see GOD in every place …in every thing… everywhere.",
      ],
    },
    {
      id: "guarantee",
      label: "Personal Guarantee",
      kind: "text",
      extract: {
        text: "This book will challenge and change how you view life, death, self and GOD.",
        source: { section: "Personal Guarantee", volume: 1, from: "manuscript" },
        approved: false,
      },
    },
    {
      id: "genesis",
      label: "Genesis Chapters 1–9",
      kind: "genesis",
      meta: "King James Bible, with Strong’s Dictionary",
    },
    {
      id: "defined",
      label: "A question",
      kind: "question",
      extract: {
        text: "Can GOD really ever be explained or clearly defined?",
        source: { volume: 1, from: "manuscript" },
        approved: false,
      },
    },
    {
      id: "beginning",
      label: "In the beginning",
      kind: "text",
      extract: {
        text: "GOD created the heaven and the earth as opposed to “making” the heaven and the earth.",
        source: { section: "Genesis 1:1", volume: 1, from: "manuscript" },
        approved: false,
      },
    },
  ] satisfies Folio[],
  continues: "The manuscript continues in Volume 2 with Genesis 1:2 —",
  continuesVerse: "“And the earth was without form, and void; and darkness was upon the face of the deep.”",
};

/* --------------------------------------------------------- Collection */

export const collection = {
  label: "The Collection",
  title: "Ten volumes. One continuous manuscript.",
  lede: "Volume 1 opens the series. The remaining volumes are part of the same working manuscript; their titles, covers and release plans will be announced when confirmed.",
  pending: "Title to be announced",
  pendingStatus: "In manuscript · details forthcoming",
};

/* ------------------------------------------------------ Featured volume */

export const featured = {
  label: "Featured · Volume 1",
  description: [
    {
      text: "Embark on a wondrous journey exploring the mysteries of the most awesome book ever written: The King James Bible starting in Genesis, with the first nine chapters. This meticulously crafted book offers profound exploration and insights, uncovering mysteries never before told or spoken of.",
      source: { section: "About the Book", from: "cover" },
      approved: false,
    },
    {
      text: "Whether you are a devout believer seeking deeper spiritual understanding, a student of ancient history and literature, or simply curious about the origins of Judeo-Christian traditions and history, I Know Where God Lives, offers a rich tapestry of knowledge and insight.",
      source: { section: "About the Book", from: "cover" },
      approved: false,
    },
  ] satisfies Extract[],
  themes: ["Body, soul & spirit", "Light & darkness", "The firmament", "Create & make"],
  excerpt: {
    label: "From the opening pages",
    text: "“You’re still reading!…Then you are ready. Ready to begin a journey more wonderous than any you could have ever imagined. A journey that will take you to a place you never dreamt possible. For…",
    close: "I KNOW WHERE GOD LIVES",
    source: { section: "The Book", volume: 1, from: "manuscript" } as Source,
    approved: false,
  },
  pendingNote: "Formats, pricing and availability will be announced once publishing arrangements are confirmed.",
};

/* ------------------------------------------------------- Meet Stephen */

export const stephen = {
  label: "Meet the author",
  name: ["Stephen W.", "Milhouse"],
  born: "Born July 6th, 1959",
  raised: "Raised on the “Westside” of Chicago",
  /** Cover biography, split into beats. Exact text from the back cover. */
  beats: [
    {
      title: "Born into mystery",
      text: "STEPHEN MILHOUSE was born on July 6th, 1959, into circumstances shrouded in mystery, with little known about his biological parents—no names, ages, ethnicities, or origins on record.",
    },
    {
      title: "Rooted in faith",
      text: "Adopted and nurtured by an African American Christian/Catholic couple, Stephen’s upbringing was rooted in faith and resilience. Growing up in the turbulent 1960s on the “Westside” of Chicago, amidst the aftermath of the Martin Luther King Jr. and John F. Kennedy assassinations, Stephen navigated a challenging environment with courage and determination.",
    },
  ],
  sidesLead:
    "After a brief time in the US Air Force and being Honorably Discharged, Stephen has spent time experiencing, studying and documenting, through his poetry, various sides of society, as a",
  sides: ["Chicago Police Officer", "convicted felon", "recovered addict", "Homeless Veteran", "Business Entrepreneur", "Computer Technician"],
  calling:
    "His diverse life experiences led him to a profound realization: his calling to educate and enlighten others.",
  bioSource: { section: "About the Author", from: "cover" } as Source,
  testimony: {
    text: "It was while sitting alone in my private 6ft by 9ft cell talking to GOD and receiving revelation after revelation … that I realized just how important and special I was in Gods’ MASTER PLAN.",
    source: { volume: 8, from: "manuscript" },
    approved: false,
  } satisfies Extract,
  journey: {
    text: "We are all on one “Road” or another. A journey no one can make for you. You have to walk it yourself one “step” at a time.",
    source: { volume: 1, from: "manuscript" },
    approved: false,
  } satisfies Extract,
  /** Follows the journey line in the manuscript. */
  years: {
    text: "This journey, (the writing of this book), has taken me over thirty-eight years.",
    source: { volume: 1, from: "manuscript" },
    approved: false,
  } satisfies Extract,
  /** Project history. `confirmed: false` renders an "awaiting confirmation" marker. */
  history: [
    { year: "c. 1987", text: "The work on I Know Where GOD Lives begins.", confirmed: false },
    { year: "2004", text: "“How wee… we must be” — dated February 19, 2004 in the manuscript.", confirmed: true },
    { year: "Today", text: "Ten volumes in manuscript, reading Genesis 1–9. Volume 1 leads the series.", confirmed: true },
  ],
};

/* ------------------------------------------------- Words from the author */

export const authorWords: Extract[] = [
  {
    text: "The Truth does not belong to Man. The Truth is a Spirit.",
    source: { volume: 1, from: "manuscript" },
    approved: false,
  },
  {
    text: "We believe no single person has a monopoly on the TRUTH as it pertains to GOD.",
    source: { section: "Disclosure", volume: 1, from: "manuscript" },
    approved: false,
  },
  {
    text: "Open your mind and save your soul…",
    source: { volume: 1, from: "manuscript" },
    approved: false,
  },
  {
    text: "You cannot have a testimony without a test!",
    source: { volume: 8, from: "manuscript" },
    approved: false,
  },
  {
    text: "Our brains connect us to the universe. Our spirits connect us to GOD and each other.",
    source: { section: "Author’s Conclusion", volume: 10, from: "manuscript" },
    approved: false,
  },
  {
    text: "If I made you go hmmm at any point in this book, then I am satisfied my goal was accomplished",
    source: { section: "Author’s Conclusion", volume: 10, from: "manuscript" },
    approved: false,
  },
];

/* ---------------------------------------------------------- Insights */

export const insightsCopy = {
  label: "Insights & Updates",
  title: "The notebook",
  lede: "Essays, project notes and conversations from Stephen will be published here — nothing has been posted yet.",
  /** Each channel is pictured by the book it serves: crops of the supplied Volume 1 cover. */
  channels: [
    {
      kind: "insight",
      name: "Insights",
      note: "Essays on Genesis, scripture and science",
      image: { src: "/images/notebook/cover-detail-v2.webp", alt: "Detail of the Volume 1 cover: the gilt title above the Earth held in two hands", caption: "Volume 1 cover, detail" },
    },
    {
      kind: "update",
      name: "Project updates",
      note: "News from the ten-volume manuscript",
      image: { src: "/images/notebook/cover-front-spine-v2.webp", alt: "The front cover and spine of Volume 1, I Know Where GOD Lives", caption: "Volume 1, front cover and spine" },
    },
    {
      kind: "media",
      name: "Media & interviews",
      note: "Conversations and appearances",
      image: { src: "/images/notebook/cover-back-v2.webp", alt: "The back cover of Volume 1, with About the Book and About the Author", caption: "Volume 1, back cover" },
    },
  ] as const,
  empty: "No entries yet",
};

/* --------------------------------------------------- Final invitation */

export const finale = {
  label: "Begin",
  title: ["Explore the Bigger Picture.", "Start with the Books."],
  newsletterTitle: "Stay close to the series",
  newsletterLede: "Be first to hear when Volume 1 can be ordered and when new insights are published.",
};
