# Homepage content: items awaiting approval

Everything on the homepage is either quoted word for word from Stephen's manuscript and the Volume 1 cover, or is a neutral placeholder. Nothing has been invented. The items below need a yes, a no, or a correction from Stephen before launch.

All copy lives in `src/data/`. To change a line, edit it there; no component needs touching.

| File | Holds |
| --- | --- |
| `site.ts` | Domain, purchase link, newsletter endpoint, contact details, social links |
| `books.ts` | The ten volumes: titles, status, page ranges, cover assets |
| `content.ts` | Every quotation and line of section copy, each with its source |
| `insights.ts` | Articles and updates (empty until real posts exist) |

## 1. Quotations used on the page

Every extract in `content.ts` is marked `approved: false` until Stephen signs it off. Each is shown with its source: manuscript volume and section, or "Volume 1, back cover".

**Editorial shortening.** One quotation was shortened by us:

> "It was while sitting alone in my private 6ft by 9ft cell talking to GOD and receiving revelation after revelation **…** that I realized just how important and special I was in Gods' MASTER PLAN." (Volume 8)

The words removed are "and waiting to be released back 'into the world' on that day,". Please confirm the shortened form is acceptable.

All other ellipses on the page (for example "How wee… we must be", "We see GOD in every place …in every thing… everywhere.", "Open your mind and save your soul…") are Stephen's own and appear exactly as in the manuscript.

**Outer parentheses removed.** In the manuscript (Volume 1) this sentence sits inside a pair of parentheses. The page shows it without the outer pair:

> "This journey, (the writing of this book), has taken me over thirty-eight years."

**The six questions.** The "Questions" chapter shows six questions exactly as they appear in the manuscript:

1. "Who or What is GOD?" (Volume 1)
2. "Can GOD really ever be explained or clearly defined?" (Volume 1)
3. "But just what is this spirit? Where did it/he/she/they come from?" (Volume 1)
4. "What exactly is Light? - Physical or Spiritual?" (Volume 2)
5. "Why did GOD create Man?" (Volume 2)
6. "Where do you want, or plan, to spend eternity?" (Author's Word, Volume 1)

**Title page.** "Inside Volume 1" opens on the manuscript's own title page: "“I Know Where GOD LIVES” / Demystifying The Mistery / By: Stephen W. Milhouse / Genesis Chapters 1-9 / Vol 1."

**Spelling kept as supplied.** "Mistery", "wonderous", "Gods'", "How wee…" and the capitalisation of "GOD" are reproduced as written.

## 2. Sensitive personal material

The "Meet Stephen" section uses the author biography from the Volume 1 back cover, including:

- birth circumstances and adoption;
- "Chicago Police Officer, convicted felon, recovered addict, Homeless Veteran";
- the prison-cell testimony from Volume 8.

The material is Stephen's own published wording. Please confirm he is comfortable with it appearing on the homepage, and in this prominence.

## 3. Facts to confirm

| Item | Current treatment | Question |
| --- | --- | --- |
| Start of the work, c. 1987 | Shown with a "date awaiting confirmation" tag | Is 1987 correct? |
| Volume 1 subtitle | "An Exegesis of the First Nine **Chapters** of Genesis" (as briefed) | The printed cover reads "…First Nine **Books** Of Genesis". Which is correct? |
| Working title | "I Know Where GOD Lives: Demystifying The Mistery" | Final title confirmed? |
| Volume 10 page range | pp. 1609–1900 (from the file name) | Overlaps Volume 9 (pp. 1444–1642). Which range is right? |
| Volume 9 manuscript | The supplied file is headed "Vol. 7" inside | Is this the correct Volume 9 file? |
| Section names in "Inside Volume 1" | Taken from the manuscript headings | Are these the final chapter titles? |

## 4. Site wording that is not from the manuscript

These lines were written for the site. They are labels and navigation, not claims, but Stephen should see them:

- **Section headings** written for the site, such as "In his words" and "Extracts from the working manuscript, exactly as Stephen wrote them."
- **Photographs** in "The Bigger Picture" come from the NASA image library (public domain). Each print carries a caption taken from NASA's own description of the image and a credit line. They illustrate the scripture beside them; they are not presented as evidence for Stephen's reading. See section 7.
- **Volumes 2–10** are shown as plain purple cloth boards and spines with a gilt volume numeral and "Forthcoming", with "Title to be announced". No covers were invented. Spine widths on the shelf follow each volume's manuscript page count.
- **The opening sequence** reads "Where does GOD live?", the central question already used in the brief. The hero pairs the title with the tagline "And it's not where you think."

## 5. Science and interpretation

The "Bigger Picture" section pairs scripture with Stephen's reading of it. Where a subject touches on science, a short **Context** note separates established science from Stephen's interpretation. These notes are ours, not Stephen's, and should be reviewed. The one most worth checking is on dark matter and dark energy:

> "Astronomers infer dark matter and dark energy from gravity and the expansion of the universe; what they are has not been determined. Stephen reads these observations through Genesis — an interpretation, not a scientific finding."

## 6. Missing items that block launch features

The page is built so each item switches on by editing one value. Until then it shows an honest placeholder.

| Needed | Where it goes | Until supplied |
| --- | --- | --- |
| Purchase arrangement (store, URL, formats, price) | `site.ts` → `purchase` | "Order Volume 1" opens an "Ordering opens soon" notice |
| Newsletter provider / endpoint | `site.ts` → `newsletter.endpoint` | Form validates, then states clearly that the address was **not** saved |
| Contact email / press contact | `site.ts` → `contact` | "Contact details coming soon" |
| Social media profiles | `site.ts` → `socials` | No social icons shown |
| Author photography | — | No portrait; his name is set as monumental type instead |
| Titles and covers for Volumes 2–10 | `books.ts` | "Title to be announced" with typographic spines |
| Articles / updates | `insights.ts` | Empty "notebook" channels with "No entries yet" |
| Privacy policy and terms | Planned pages | Footer links marked "Soon" |

Personal email addresses appear in the manuscript. They have deliberately **not** been used anywhere on the site.

## 7. Assets

- The Volume 1 cover is the updated official wraparound file (`public/images/stephen-milhouse-book-cover-updated.jpg`), cropped into front, spine and back, plus the notebook crops and the Open Graph image (`npm run assets` regenerates them all). No artwork was generated or altered. The previous cover file has been removed.
- **Photography** (all from the NASA image library, public domain; credit lines shown on the page):
  - "The Bigger Picture": Pillars of Creation (NASA, ESA / Hubble); the Moon over Earth's atmosphere (NASA, Expedition 51); the Cosmic Cliffs of the Carina Nebula (NASA, ESA, CSA, STScI / Webb); an orbital sunrise (NASA, Expedition 24); galaxy cluster Abell 1689 (NASA, ESA / Hubble); Earth rising over the Moon (NASA / Goddard / Arizona State University); Webb's First Deep Field (NASA, ESA, CSA, STScI / Webb).
  - "Meet Stephen": Chicago at night, photographed from the International Space Station (NASA, Expedition 7).
  - Files are in `public/images/plates/` and `public/images/stephen/`. Please confirm Stephen is happy with these pairings.
- **The notebook** pictures each channel with a crop of the supplied Volume 1 cover (front detail, front and spine, back cover). Nothing new was drawn.
- The manuscript `.docx` files were moved from `public/` to `content-source/manuscripts/`. In `public/` anyone could have downloaded them from the live site. They are about 75 MB; decide whether they belong in the repository at all.
