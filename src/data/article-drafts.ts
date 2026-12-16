import type { Article } from "./articles";

/**
 * DRAFTS FOR REVIEW: not published.
 *
 * These are not articles Stephen has written for the site. Each one sets out
 * a single passage from his manuscript, quoted exactly, so the client can
 * review the reading layout with real words instead of placeholder text.
 * Titles and standfirsts are site-written and flagged in `siteWritten`.
 *
 * They are only rendered when INSIGHTS_PREVIEW=drafts is set at build or
 * dev time (src/lib/insights.ts). Every page that shows them carries a
 * "Draft" banner and is excluded from search engines and the sitemap.
 *
 * Text normalisation: Volume 2 has "pre- existed" across a line break; it is
 * shown as "pre-existed", as on The Big Picture. Everything else, including
 * the author's spelling and spacing, is as written.
 */
export const articleDrafts: Article[] = [
  {
    slug: "who-are-we",
    category: "essay",
    title: "Who are “we”?",
    standfirst: "Why the ten volumes speak as “we”, in the author’s own words from the opening of Volume 1.",
    author: "Stephen W. Milhouse",
    publishedAt: null,
    status: "draft",
    body: [
      {
        type: "p",
        text: "Let “us” begin by saying: “we” are not theologian, Christian scholar, or modern day prophet. “We” are “man”. Highly spiritual man. Composed of body… soul and spirit. Each component is a separate and distinct entity combined to form an unique construct. The “body” is our physical manifestation visible to the “earthly” eye. It is the “frame” which “houses” the (brain /mind) where the “spirit” and the “soul” live. The “spirit” is a living entity which animates and gives “life” to the body and is “visible” to the “spiritual” eye. The “soul” provides “personality” and is metaphorically “visible” to both. “We” will go deeper into the definition of these terms later, but suffice it to say right now it is therefore appropriate to refer to “ourself” as… “we”.",
      },
      { type: "h2", text: "Who are “we”?" },
      {
        type: "p",
        text: "I use the words “we” and “are” instead of “I” and “am” to refer to “ourselves” because…as I’ve stated earlier “we are” all composite “beings” composed of Spirit…Body and Soul. You are Spirit first… then Body and finally Soul .“ I AM” is Gods’ Title/SELF EXISTANCE and therefore should be reserved for THE ALMIGHTY. We also believe GOD has chosen to bless “us” with “special gifts” and “Revelation Knowledge”. We have chosen to write these thoughts as our GOD/Spirit Guide has directed us.",
      },
      { type: "pull", text: "You are Spirit first… then Body and finally Soul" },
    ],
    sources: [
      { section: "Disclosure", volume: 1, from: "manuscript" },
      { section: "Who are “we”?", volume: 1, from: "manuscript" },
    ],
    siteWritten: ["standfirst"],
  },
  {
    slug: "let-there-be-light",
    category: "research",
    title: "Let there be light",
    standfirst: "Stephen’s note on Genesis 1:3 from Volume 2, where he reads the verse beside what astronomers call dark matter and dark energy.",
    author: "Stephen W. Milhouse",
    publishedAt: null,
    status: "draft",
    body: [
      { type: "scripture", text: "And God said, Let there be light: and there was light.", ref: "Genesis 1:3 (KJV)" },
      {
        type: "p",
        text: "This is where God brings light into “physical space” Physical space can also be thought of as the Natural. Leaving everything else to be considered as the “Supernatural” (see pg 730-). But it can also be explained this way: “Darkness”, (Dark Matter and Dark Energy) pre-existed Light Matter and Light Energy. The two can not peacefully co-exist in the same physical universe. One will cancel out ( or dominate ), the other. Light will cancel out darkness most every time. But scientist have noted instances where dark matter has prevailed over normal ( light ) matter.",
      },
      { type: "pull", text: "Light will cancel out darkness most every time." },
      {
        type: "note",
        label: "Scripture, interpretation and science",
        text: "Dark matter is inferred from its gravity and has not been observed directly; dark energy is the name for whatever drives the accelerating expansion of the universe. Reading them as the “darkness” of Genesis is Stephen’s interpretation of scripture, not a scientific finding. In the manuscript, the note is followed by news reports from 2006 on colliding galaxy clusters; they are other writers’ work and are not reproduced here.",
      },
    ],
    sources: [{ section: "Genesis 1:3", volume: 2, from: "manuscript" }],
    siteWritten: ["title", "standfirst", "notes"],
  },
  {
    slug: "the-heart-of-man",
    category: "essay",
    title: "The heart of man beats in the head",
    standfirst: "From Volume 6: where Stephen places the soul, and the answer that gives the series its title.",
    author: "Stephen W. Milhouse",
    publishedAt: null,
    status: "draft",
    body: [
      {
        type: "p",
        text: "The heart of man beats in the head not in the chest. The one organ of the body that cannot be substituted, transplanted, altered or tampered with in any major way. The organ that contains the essence of all that is y.o.u. Your personality, your memories, and your life experiences. The one and only organ of the body that distinguishes even identical twins from one another. The single most important organ of the human body... The Brain. The place where your soul is housed. The place where GOD lives in Man. For if you can define GOD in one word. That word would have to be L..O..V..E. And you love from your heart.",
      },
      { type: "pull", text: "The place where GOD lives in Man." },
      {
        type: "p",
        text: "Science and spirituality are converging the more man learns about himself and his surroundings. The universe is shrinking not in a physical sense but in the exploratory sense. With man being able to explore out further than ever before. But the real exploration needs to start “within” man himself. The deeper “inward” we look the further outward we can see. Until the day comes when we realize we no longer need our telescopes, satellites, or space shuttles to extend beyond our planet.",
      },
      {
        type: "note",
        label: "Faith and science",
        text: "Neuroscience studies the brain as the seat of thought, memory and personality. That the soul is housed there, and that GOD lives in man there, is Stephen’s theological reading, offered as faith, not as a scientific claim.",
      },
    ],
    sources: [{ volume: 6, from: "manuscript" }],
    siteWritten: ["standfirst", "notes"],
  },
];
