/**
 * About Stephen — /about-stephen.
 *
 * SOURCES
 *  - Volume 1 back cover ("About the Author"), already used on the homepage.
 *  - The Volume 1 manuscript: Disclosure, the poem "The Road", the passage
 *    on where the search begins.
 *  - The Volume 6 manuscript: the passage on logic and faith.
 *  - The Volume 8 manuscript: Stephen's own "extremely condensed" testimony.
 *  - The Volume 10 manuscript: the Author's Conclusion.
 *
 * EDITORIAL RULES (as data/content.ts):
 *  - `Extract.text` is copied exactly from the source (spelling, capitals and
 *    punctuation are the author's). `…` marks an omission made for length.
 *  - Site-written copy is kept in plain strings and listed for review in
 *    docs/CONTENT-APPROVAL.md (section 9).
 *  - The Volume 8 testimony names family members, former partners, children,
 *    a lawyer, finances and offences. None of that is used. Only the stations
 *    below were taken, and every one is marked for the author's approval.
 *  - No portrait has been supplied, so none is shown or generated.
 */

import type { Extract, Source } from "./content";

const ms = (volume: number, text: string, section?: string): Extract => ({
  text,
  source: { section, volume, from: "manuscript" },
  approved: false,
});

const cover: Source = { section: "About the Author", from: "cover" };

export const aboutPage = {
  metaTitle: "About Stephen W. Milhouse",
  metaDescription:
    "Stephen W. Milhouse, author of I Know Where GOD Lives: born in Chicago in 1959, raised on the Westside, and the author of a ten-volume exegesis of Genesis 1–9, written over more than thirty-eight years. His story, in his own words.",
  label: "About the author",
  relatedLabel: "Continue",
};

/* ------------------------------------------------------------- Portrait */

/** The hero: a frame where a portrait would hang, holding his self-description. */
export const portrait = {
  name: ["Stephen W.", "Milhouse"],
  /** Disclosure, Volume 1. Shown line by line in the frame. */
  self: ms(1, "Let “us” begin by saying: “we” are not theologian, Christian scholar, or modern day prophet. “We” are “man”. Highly spiritual man.", "Disclosure"),
  frameLabel: "A portrait, in his own words",
  facts: ["Born July 6th, 1959", "Raised on the “Westside” of Chicago", "Author of I Know Where GOD Lives"],
  factsSource: cover,
  /** Site copy. */
  lede: "Veteran, police officer, computer technician and poet. For more than thirty-eight years, the author of one book in ten volumes.",
};

/* -------------------------------------------------------------- Stations */

export type Station = {
  id: string;
  /** A year or period where the source gives one. */
  when: string;
  title: string;
  /** Site summary of what the source says. */
  text?: string;
  extract?: Extract;
  /** One source, or several where the station draws on both the cover and the manuscript. */
  source: Source | Source[];
  /** Material from the Volume 8 testimony — needs explicit sign-off. */
  sensitive?: boolean;
};

/**
 * The life, in the order Stephen tells it. Facts come from the back cover or
 * from his own testimony (Volume 8); the summaries are the site's.
 */
export const stations: Station[] = [
  {
    id: "born",
    when: "1959",
    title: "Born into mystery",
    text: "Born on July 6th, 1959, with nothing on record about his biological parents. He was adopted at about nine months of age.",
    source: [cover, { volume: 8, from: "manuscript" }],
    sensitive: true,
  },
  {
    id: "westside",
    when: "1960s",
    title: "The Westside",
    text: "Raised on Chicago’s Westside by an African American Christian/Catholic couple. His father served as a Chicago Police Officer for over 28 years. He was baptized Catholic and played guitar for Sunday Mass.",
    extract: ms(6, "I recall being mystified as a young child watching my dad driving the family car (a 1960 Plymouth with push button transmission). I was fascinated by all the buttons!"),
    source: [cover, { volume: 8, from: "manuscript" }],
    sensitive: true,
  },
  {
    id: "quest",
    when: "1976",
    title: "The quest begins",
    text: "He graduated from St. Joseph Catholic High School in Westchester, Illinois, at sixteen.",
    extract: ms(8, "…in 1976, and began my quest toward Spiritual enlightenment."),
    source: { volume: 8, from: "manuscript" },
    sensitive: true,
  },
  {
    id: "air-force",
    when: "After school",
    title: "The US Air Force",
    extract: ms(8, "I chose the Air Force, got through Boot Camp and divinely obtained an Honorable Discharge after serving less than six months of active duty."),
    source: { volume: 8, from: "manuscript" },
    sensitive: true,
  },
  {
    id: "street",
    when: "Age 19",
    title: "On the street",
    text: "Back in Chicago, he spent all he had and was homeless for several months, moving from one faith to another as he went.",
    extract: ms(8, "Some days I didn’t have twenty cents in my pocket to buy a cup of coffee."),
    source: { volume: 8, from: "manuscript" },
    sensitive: true,
  },
  {
    id: "daley",
    when: "The night shift",
    title: "The 28th floor",
    text: "A data processing job with the City of Chicago, on the night shift in the Daley Center. With no home and his first pay three weeks away, he slept at work.",
    source: { volume: 8, from: "manuscript" },
    sensitive: true,
  },
  {
    id: "police",
    when: "The Force",
    title: "Chicago Police Officer",
    extract: ms(8, "I passed with very high scores and shortly afterward was called to The Chicago Police Training Academy."),
    source: { volume: 8, from: "manuscript" },
    sensitive: true,
  },
  {
    id: "cell",
    when: "1990",
    title: "The cell",
    text: "Drug use and the choices that came with it ended in a prison sentence. He was released on Christmas Eve 1990. In his account, it was alone in the cell that he saw how much of what he had prayed for on the street had already been given.",
    extract: ms(8, "The more I look back at my life, the more I realize just how blessed it truly is."),
    source: { volume: 8, from: "manuscript" },
    sensitive: true,
  },
];

export const stationsCopy = {
  label: "The road so far",
  title: "A life in stations",
  lede: "From his own account in the manuscript and the biography on the back of Volume 1. He calls it “an extremely condensed version up to this point in my still evolving life.”",
  /** What the cover adds, as the cover says it. */
  sidesLead: "His own list of the sides of society he has lived on:",
  sides: ["Chicago Police Officer", "convicted felon", "recovered addict", "Homeless Veteran", "Business Entrepreneur", "Computer Technician"],
  sidesSource: cover,
};

/* --------------------------------------------------------------- Writing */

/** The Road (Volume 1): the opening lines of the poem, set as he set them. */
export const road = {
  label: "The writing",
  title: "Thirty-eight years on one road",
  poemTitle: "THE ROAD",
  poemMeta: "by: stephen milhouse 01/10/87 Revised09/30/96",
  /** Exact, including the lower-case pronouns for the stranger. */
  lines: [
    "AS I WAS WALKING DOWN THE ROAD",
    "A STRANGER CAME MY WAY he ASKED WHERE I WAS GOING I REALLY COULD NOT SAY",
    "he SAID THAT he WOULD HELP ME IN ANY WAY he COULD",
    "IF I WOULD ONLY WALK WITH him THOUGH I DID NOT FEEL I SHOULD . . .",
  ],
  poemSource: { section: "The Road", volume: 1, from: "manuscript" } as Source,
  /** Site copy. */
  note: "The earliest dated writing in the manuscript. The poem runs on: the stranger leads him to a house with no windows, in a valley dark as night.",
  unlikely: ms(1, "People who know us would most likely agree that we are the last person they would expect to author a book of this nature or magnitude.", "Disclosure"),
  start: ms(1, "It was the first Bible I ever knew about even though I grew up Catholic."),
  /** Site copy: what the work is, in plain terms. */
  method: [
    {
      title: "The King James Bible",
      text: "Genesis, verse by verse, from the King James Version with Strong’s Dictionary, which gives the Hebrew behind each English word.",
    },
    {
      title: "A good dictionary",
      text: "He reads no word he does not understand, and asks his readers to do the same before they begin.",
      extract: ms(1, "Before you begin reading this book, go out and invest some money $$$ in a good dictionary"),
    },
    {
      title: "A library of links",
      text: "Written as an e-book, the manuscript links out to dictionaries, encyclopedias, commentaries and science references, set beside the author’s notes.",
      extract: ms(1, "Repeat this process for any of the thousands of links provided."),
    },
  ],
};

/* ----------------------------------------------------------- Perspective */

export const perspective = {
  label: "How he reads",
  /** Volume 6: set as the section's title. */
  headline: ms(6, "I am a man of a logical and spiritual mind."),
  tenets: [
    {
      title: "Logic first",
      extract: ms(6, "Why not let logic take you as far as possible? You can always fill in the gap, if there is any, with faith and belief."),
    },
    {
      title: "Not religious",
      extract: ms(1, "It is not “our” intent to start a religious argument. “We” are by no means religious. Religious people frighten “us”.", "Disclosure"),
    },
    {
      title: "Many names",
      extract: ms(1, "By what name a person chooses to call OUR GOD and precisely how anyone wishes to worship HIM, “we” believe, is as irrelevant to GOD as it should be to “us”."),
    },
    {
      title: "Not a doubter",
      extract: ms(6, "I am in no way disputing Gods’ existence. I am, in fact, applauding His brilliance."),
    },
  ],
  /** Site copy explaining the "we" he writes in. */
  weNote:
    "He writes as “we”, not “I”: in his account each person is a composite of spirit, body and soul, and “I AM” belongs to GOD alone. The Disclosure that opens Volume 1 explains it.",
};

/* ---------------------------------------------------------- The ten volumes */

export const life = {
  label: "One life, one manuscript",
  title: "Everything he has lived runs into the ten volumes",
  /** Site copy. */
  text: "The study begins at Genesis 1:1 and keeps to the first nine chapters. It grew into more than 1,800 manuscript pages, set out in ten volumes. Volume 1 opens the series.",
  backCover: {
    alt: "The back cover of Volume 1, with the About the Book and About the Author texts",
    caption: "Volume 1, back cover: the published biography",
  },
  conclusion: ms(10, "Our job is not to worship a book but Worship OUR GOD and reach the level of Spiritual Perfection necessary to be of service and make a difference here and beyond.", "Author’s Conclusion"),
  ctaSeries: "Explore the ten volumes",
  ctaVolume: "Begin with Volume 1",
};

/** Closing words — exact, from the Volume 10 manuscript. */
export const aboutClosing: Extract = ms(10, "If you’ve learned anything you might not have known before then I did my job.", "Author’s Conclusion");
