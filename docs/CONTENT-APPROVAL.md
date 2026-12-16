# Website content: items awaiting approval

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

## 8. The Series and Volume 1 pages (Phase 2)

Two inner pages: `/the-series` and `/the-series/volume-1`. Copy lives in `src/data/series.ts` and `src/data/volume-one.ts`.

### What the Volume 1 manuscript contains

Source: `I Know Where GOD Lives volume 1 pages 1 to 177 10252026 corrected (2).docx`. The file has no Word heading styles. The headings below are the lines the author set large or bold, in the order they appear. **No chapter structure or part structure appears in the file**, so the site shows none: the proposed three-part structure is not used.

1. The Book · Author's Word · the title page ("I Know Where GOD LIVES", Demystifying The Mistery, Genesis Chapters 1-9, Vol 1.) · Disclosure · definitions · "How wee… we must be" (dated February 19, 2004) · Who are "we"? · dedication · Personal Guarantee · "Never knowing…" · reading instructions (dictionary, hyperlinks)
2. Deuteronomy 29:29 (headed "Chapter 29") · "What is an exegesis you ask?" · "The Road" (dated 01/10/87, revised 09/30/96)
3. **Reproduced from other writers:** English Translations of the Bible (Prof. Felix Just, S.J.) · Our English Bible – How it Came to Us · Online Translations of the Bible · Oremus Bible Browser · Bible Research (Challoner-Rheims) · Old Testament (Tore Kjeilen, LexicOrient) · "Another Bible ~ Another Gospel" (Robert M. Baker)
4. The author's transition to Genesis 1:2 ("I was convinced my search should begin here.")
5. Genesis Chapters 1–9, King James Bible with Strong's Dictionary
6. "Who or What is GOD?" · "Can GOD really ever be explained or clearly defined?" · then **reproduced**: Wikipedia articles (God, Theism and Deism, History of monotheism, Henotheism), dictionary entries, Bible commentaries (John Gill, Geneva notes, Jamieson-Fausset-Brown), with Author's Notes between them
7. **Reproduced:** the Hebrew and Greek alphabets (SpeedBible)
8. "Do you understand the words…" (the author) → Genesis 1:1 word by word ("create", "make", "heaven"), with dictionary entries
9. Author's notes on heaven and the atmosphere, then **reproduced** science references: Earth's atmosphere, Earth's structure (Eric W. Weisstein and others), and a periodic table. **The file ends partway through the "Element Groups (Families)" list.** Please confirm this is the complete Volume 1 file.

Questions for the author:

- Which of these sections are chapters, and what are their final titles? The page states that final chapter titles are awaiting approval.
- Will the reproduced material (item 3, and the reference stretches in items 6, 7 and 9) stay in the published book? It is quoted from other writers and sites, so it raises a permissions question. The site describes these stretches but never quotes them.
- **The front cover reads "An Exegesis Of The First Nine Books Of Genesis"**, but the proposed subtitle is "…First Nine *Chapters* of Genesis". The site shows the proposed wording, labelled "Proposed subtitle". Which is correct?

### New quotations used (exact, from the Volume 1 manuscript unless noted)

| Quotation | Section | Page |
| --- | --- | --- |
| "I use the words "we" and "are" instead of "I" and "am" to refer to "ourselves" because…as I've stated earlier "we are" all composite "beings" composed of Spirit…Body and Soul." | Who are "we"? | Volume 1 |
| "We are all on one "Road" or another. A journey no one can make for you. You have to walk it yourself one "step" at a time." | after "What is an exegesis" | Volume 1 |
| "I was convinced my search should begin here. I wanted to know more about this Spirit and I was curious about these waters." | before Genesis | Volume 1 |
| "I simply refuse to read over a word without completely understanding or comprehending its meaning." | "Do you understand the words…" | Volume 1 |
| "There are tremendous amounts of historical knowledge in The Holy Bible. There are also tremendous amounts of signs and symbols. Signs and symbols are for the conscious mind." | same | Volume 1 |
| "The next few pages scientifically explain heaven and how it relates to our earth's atmosphere. Don't get lost because science and The Bible have common explainable points." | Author's notes | Volume 1 |
| "If I made you go hmmm at any point in this book, then I am satisfied my goal was accomplished" | Author's Conclusion | Series page, Volume 10 |

The pages also reuse quotations already listed in section 1 (The Book, Author's Word, Disclosure, the poem's first line, Personal Guarantee, "The Truth does not belong to Man…", the Genesis 1:1 note) and the back-cover "About the Book" text. Isaiah 40:22 (KJV) is shown truncated, as the manuscript quotes it.

### Site wording (ours, needs review)

- Series page: "One working manuscript, set out in ten volumes. Volume 1 opens it." · the intro paragraph · "Where each volume sits in the manuscript" · "Manuscript page ranges, as given in the supplied files." · "Begin here".
- Volume 1 page: "Genesis, from the first verse to the covenant with Noah" · "How Volume 1 runs" and its introduction · the one-line descriptions of manuscript sections that have no heading of their own (shown in plain sans, unlike the manuscript's headings) · the three cover captions · "Two kinds of reading, kept apart" and the **editorial note**:
  > "Volume 1 reproduces reference material on Earth's atmosphere, its structure and the chemical elements. That material describes established science. Where the author connects it with scripture, the connection is his interpretation. It is not a scientific finding, and this site presents it as interpretation."
- Meta descriptions for both pages (`series.ts`, `volume-one.ts`).

### Facts and data

- **Manuscript page ranges overlap.** Volume 9's file name says pp. 1444–1642 and Volume 10's says pp. 1609–1900. The series page draws both as given. Please confirm.
- **Details listed:** series, volume number, author, working title, proposed subtitle (labelled), Genesis Chapters 1–9 KJV with Strong's Dictionary, manuscript pp. 1–177. ISBN, publisher, formats, page count, price and publication date are **not shown at all** until they are confirmed.
- **Purchase:** "Order Volume 1" still opens the "Ordering opens soon" notice. No retailer link is shown. On inner pages, "Get notified" goes to the homepage sign-up form.
- **No download.** There is no approved sample file, so nothing can be downloaded. The manuscripts are not served.
- **Volumes 2–10** show only their numeral, "Title to be announced", their manuscript page range and "In manuscript". Their cloth boards are the same typographic placeholders used on the homepage, not covers.

## 9. About Stephen page (Phase 3, `/about-stephen`)

Sources: the back cover ("About the Author"), and the Volume 1, 6, 8 and 10 manuscripts. All copy is in `src/data/about-stephen.ts`.

### No portrait

No photograph of Stephen was supplied. The page does **not** use a generated or stock portrait. In the place a portrait would go, it shows a gilt frame holding his own words from the Volume 1 Disclosure ("Let "us" begin by saying: "we" are not theologian…"). Supply an approved photograph (with photographer credit and permission) if one should replace it.

### Quotations used (exact)

| Quotation | Where on the page | Source |
| --- | --- | --- |
| "Let "us" begin by saying: "we" are not theologian, Christian scholar, or modern day prophet. "We" are "man". Highly spiritual man." | Hero frame | Volume 1, Disclosure |
| "I recall being mystified as a young child watching my dad driving the family car (a 1960 Plymouth with push button transmission). I was fascinated by all the buttons!" | Stations: Westside | Volume 6 |
| "…in 1976, and began my quest toward Spiritual enlightenment." | Stations: 1976 | Volume 8 |
| "I chose the Air Force, got through Boot Camp and divinely obtained an Honorable Discharge after serving less than six months of active duty." | Stations: After school | Volume 8 |
| "Some days I didn't have twenty cents in my pocket to buy a cup of coffee." | Stations: Age 19 | Volume 8 |
| "I passed with very high scores and shortly afterward was called to The Chicago Police Training Academy." | Stations: The Force | Volume 8 |
| "The more I look back at my life, the more I realize just how blessed it truly is." | Stations: 1990 | Volume 8 |
| "…an extremely condensed version up to this point in my still evolving life." | Stations introduction | Volume 8 |
| "The Road" (first four lines only), with its dating line "by: stephen milhouse 01/10/87 Revised09/30/96" | Manuscript leaf | Volume 1 |
| "People who know us would most likely agree that we are the last person they would expect to author a book of this nature or magnitude." | The road | Volume 1, Disclosure |
| "It was the first Bible I ever knew about even though I grew up Catholic." | The road | Volume 1 |
| "Before you begin reading this book, go out and invest some money $$$ in a good dictionary" | Method II | Volume 1 |
| "Repeat this process for any of the thousands of links provided." | Method III | Volume 1 |
| "I am a man of a logical and spiritual mind." | Perspective headline | Volume 6 |
| "Why not let logic take you as far as possible? You can always fill in the gap, if there is any, with faith and belief." | Perspective | Volume 6 |
| "It is not "our" intent to start a religious argument. "We" are by no means religious. Religious people frighten "us"." | Perspective | Volume 1, Disclosure |
| "By what name a person chooses to call OUR GOD and precisely how anyone wishes to worship HIM, "we" believe, is as irrelevant to GOD as it should be to "us"." | Perspective | Volume 1 |
| "I am in no way disputing Gods' existence. I am, in fact, applauding His brilliance." | Perspective | Volume 6 |
| "Our job is not to worship a book but Worship OUR GOD and reach the level of Spiritual Perfection necessary to be of service and make a difference here and beyond." | The manuscript | Volume 10, Author's Conclusion |
| "If you've learned anything you might not have known before then I did my job." | Closing | Volume 10, Author's Conclusion |

### Sensitive personal material (Volume 8 testimony)

The station summaries are **our paraphrase** of his testimony in Volume 8 and the back cover. Please approve each one; they mention adoption, homelessness, drug use and a prison sentence (released Christmas Eve 1990), because the author tells that story himself. Deliberately **left out**:

- the names of his adoptive parents, wives, children and his lawyer
- finances and claims about wealth
- the specifics of drug use, the car crash, the offence (armed robbery) and the second sentence
- the personal email addresses that appear in the manuscript (never shown on the site)

### Facts to confirm

- **Birth date** (July 6th, 1959) and adoption at about nine months: back cover and Volume 8. The date is also in the page's structured data (`birthDate`). Remove it if he prefers it private.
- **Station dates and labels are approximate** ("Westside, 1960s", "After school", "Age 19", "The night shift", "The Force"). Volume 8 gives an order of events but few dates.
- **"For more than thirty-eight years"** and "Thirty-eight years on one road": based on "The Road" being dated 01/10/87. Emails reproduced in the manuscript (2004: "over 17yrs"; 2021: "35yrs") point the same way, but they are not quoted. Please confirm the figure, and that the hero line "Veteran, police officer, computer technician and poet" describes him as he wishes.
- **St. Joseph Catholic High School, Westchester, Illinois**, graduation at sixteen: Volume 8 only.

### Site wording (ours, needs review)

The hero lede; the station summaries; "A life in stations"; "Thirty-eight years on one road" and the note under the poem; the three method descriptions; the note explaining his use of "we"; "Everything he has lived runs into the ten volumes" and its paragraph ("more than 1,800 manuscript pages"); the meta description.

### Assets

- Back cover of Volume 1 (`volumeOneAssets.back`), shown as a turning object in "The manuscript". No new images were added.

## 10. The Big Picture page (Phase 3, `/the-big-picture`)

Sources: the Volume 1, 2, 6 and 10 manuscripts and the King James Bible. All copy is in `src/data/big-picture.ts`. The page separates four kinds of statement and labels each: **Scripture** (KJV text), **Stephen's reading** (his interpretation, quoted), **Research** (other writers' work, described but never quoted) and **Science** (short notes in our words on what is established). Nothing on the page presents his interpretation as a scientific finding.

### Quotations used (exact)

| Quotation | Where | Source |
| --- | --- | --- |
| "The deeper "inward" we look the further outward we can see." | Hero (inside the aperture) | Volume 6 |
| Deuteronomy 29:29 (KJV), in full | Origin epigraph | King James Bible |
| "We are all on The Road to discovery - uncovering ourselves and, THE GOD who created us." | Origin | Volume 1 |
| "I was convinced my search should begin here. I wanted to know more about this Spirit and I was curious about these waters." | Origin | Volume 1 |
| Genesis 1:3 (KJV) | Four voices | King James Bible |
| ""Darkness", (Dark Matter and Dark Energy) pre-existed Light Matter and Light Energy." | Four voices: Stephen's reading | Volume 2 |
| "Light will cancel out darkness most every time." | same | Volume 2 |
| "Science and spirituality are converging the more man learns about himself and his surroundings." | "Stephen's view" | Volume 6 |
| "Let's hope and pray there was enough here for you to draw your own conclusion because it is your soul and eternity that is at stake." | Conclusions | Volume 10, Author's Conclusion |
| Items 1, 2, 3, 4, 5, 12, 13 and 14 of his numbered list | Conclusions ledger | Volume 10, Author's Conclusion |
| "The heart of man beats in the head not in the chest." / "The organ that contains the essence of all that is y.o.u. Your personality, your memories, and your life experiences." / "The Brain. The place where your soul is housed. The place where GOD lives in Man." | The answer | Volume 6 |
| "For if you can define GOD in one word. That word would have to be L..O..V..E. And you love from your heart." | The answer | Volume 6 |
| "Revealed to the heart of man. Not the heart that beats in your chest and pumps blood to your organs." | "First stated in Volume 1" | Volume 1, Author's Word |
| "AND NOW YOU CAN SAY:" / "I KNOW WHERE GOD LIVES" | Final lines | Volume 10 (the last two lines of the file) |

**Text normalisation:** Volume 2 reads "pre- existed" across a line break. The site shows "pre-existed".

### Science and interpretation (please review)

These notes are **our wording**, written to keep established science apart from his reading. They make no claim beyond general, widely accepted facts, but a reviewer should check them:

- Research note: Volume 2 reproduces news reports from 2006 onward on colliding galaxy clusters such as the Bullet Cluster. The site describes them and does not quote them.
- Science notes: dark matter is inferred from its gravity and has not been observed directly; dark energy names whatever drives the accelerating expansion of the universe, first reported in 1998.
- Verdict: "Reading these as the "darkness" of Genesis is Stephen's interpretation. It is offered as a reading of scripture, not as a scientific finding."
- The answer: "Neuroscience studies the brain as the seat of thought, memory and personality. That the soul is housed there, and that GOD lives in man there, is Stephen's theological reading, offered as faith, not as a scientific claim."

**Deliberately left out:**

- A passage near the Volume 6 brain material repeats the "we only use 10% of our brain" idea. That is a myth, so it is not used.
- Conclusion items **6–11** (Lucifer and the devil, the cattle passage, King James and chattel slavery, GOD's real enemy) are shown only as a gap ("6–11"), not quoted. Several are contested historical claims that would need sourcing and the author's approval before they appear. Please decide whether any should be shown.
- A passage in Volume 3 written by a third party (Vanessa) is not used.

### Genesis map (needs confirmation)

The map of Genesis 1–9 places volumes on the chapters from the "Chapter N verse N" headings in each file: V1 1:1 · V2 1:2–1:5 · V5 1:8–2:1 · V6 2:2–2:22 · V7 2:23–3:13 · V8 3:14–8:22 · V9 9:1–9:29. Gaps and questions:

- Genesis 1:6–1:7 has no heading in any file.
- Volumes 3, 4 and 10 have no verse headings, so they are listed beside the map with our one-line summaries: "Angels, Satan and spiritual warfare", "The Revelation, and writings left out of the Bible, such as the Book of Enoch", "King James and the making of his Bible, then the Author's Conclusion". Please confirm.
- Verse counts per chapter come from the KJV (31, 25, 24, 26, 32, 22, 24, 22, 29).

### Site wording (ours, needs review)

The hero introduction; the Deuteronomy note; the map title and text; the four layer explanations; the Four voices lede; the "Stephen's view" note; the conclusions note ("A selection from the author's list of fourteen; the numbers are his…"); the meta description.

### Assets

- NASA/ESA/CSA/STScI Webb First Deep Field (`scientist.webp`, already on the site), credited on the page. No new images.

### Navigation changes affecting approved pages

- The header and footer item "The Bigger Picture" (which pointed at the homepage section) is now **"The Big Picture"** and links to `/the-big-picture`. "About Stephen" now links to `/about-stephen` instead of the homepage section. Please approve the new label.
- The Related links at the foot of The Series and Volume 1 now point to the new pages (data change only; the pages' layout is unchanged).
- The homepage was not modified: its "Discover Stephen's Story" button still scrolls to the homepage's Stephen section. Say if it should open `/about-stephen` instead.

## 11. Insights & Updates (Phase 4, `/insights` and `/insights/[slug]`)

**No articles were supplied.** The page is live with an honest empty state ("Nothing has been published yet.") and the four departments it will carry (Essays, Research notes, Author updates, Series news), each marked "No entries yet". No article, date, quotation or image has been invented. Category filters appear only when two or more departments have published pieces.

### Needed to publish

- Approved articles from Stephen (or approval to adapt manuscript passages into articles), each with: title, standfirst (one-sentence summary), category, publication date, body text, and sources.
- Optional: a lead image per article, only if supplied with permission and credit.
- Decision on who approves and publishes pieces, and whether a CMS should be connected (the code is ready for one: `src/lib/insights.ts`).

### Review drafts (not published)

Three drafts are included **for review only** in `src/data/article-drafts.ts`. They are shown only in a build run with `INSIGHTS_PREVIEW=drafts`; a normal production build does not show them, and draft URLs return the not-found page. Each draft page is marked "Draft preview", carries `noindex`, and is excluded from the sitemap and structured data.

| Draft | Category | Text (exact, from the manuscript) | Site-written, needs approval |
| --- | --- | --- | --- |
| Who are "we"? | Essay | Volume 1, Disclosure (first paragraph) and "Who are "we"?" (full paragraph); pulled line "You are Spirit first… then Body and finally Soul" | Standfirst |
| Let there be light | Research note | Genesis 1:3 (KJV); Volume 2 note on Genesis 1:3 (full paragraph, "pre- existed" shown as "pre-existed"); pulled line "Light will cancel out darkness most every time." | Title, standfirst, and the labelled note "Scripture, interpretation and science" (same science wording as The Big Picture §10) |
| The heart of man beats in the head | Essay | Volume 6: "The heart of man beats in the head…" paragraph and "Science and spirituality are converging…" paragraph; pulled line "The place where GOD lives in Man." | Standfirst and the labelled note "Faith and science" |

Deliberately left out of the Volume 6 draft: the neighbouring passages on "10% of the brain" (a myth) and the personal remark about probation (sensitive). Please say whether any of these drafts should be published, revised or dropped.

### Site wording (ours, needs review)

Meta description; masthead strapline; the introduction ("The ten volumes took more than thirty-eight years to write…", which relies on the unconfirmed figure in §9); the empty-state wording; the four department descriptions; "Where the writing comes from".

## 12. Media & Interviews (Phase 4, `/media`)

**No media was supplied**: no interviews, podcasts, video appearances, press coverage, outlet names, logos or endorsements. The page shows an empty screen ("None has been added yet.") and the four kinds of media it will carry, each "Nothing listed yet". There are no thumbnails, play buttons or outlet names that could suggest an interview took place. Items appear only when genuine, checked entries are added to `src/data/media.ts`.

### Needed to publish

- Each genuine media item: title, outlet, date, link (checked), type (interview, podcast, video, press), running time where relevant; for video, the YouTube or Vimeo ID; optionally a still supplied with permission.
- **Press contact** (`contact.press` in `src/data/site.ts`). Until it is set, the page says a contact will be published once confirmed.
- **Press resources**, listed on the page with their true status, nothing downloadable:
  - Author photograph: not supplied.
  - Short biography (from "About the Author" on the cover): awaiting approval.
  - Volume 1 cover for press use: awaiting approval. The cover is shown on the page as the book's image; it is not offered for download.
  - Book details (ISBN, publisher, formats, publication date): not supplied.
  - Review copies: not supplied.

### Content shown (confirmed data only)

- Fact sheet: author; series title; "Ten, from one continuous manuscript"; Volume 1 "Demystifying The Mistery (working title)"; "Genesis 1–9 · King James Version"; availability "Not yet on sale" (from `purchase.status`).
- "About the book": the first paragraph of the back cover's "About the Book" (already listed in §1).

### Site wording (ours, needs review)

Meta description; "Interviews, podcasts, video appearances and press coverage will be gathered here as they are published."; "None has been added yet."; programme titles and the four descriptions; "Background for interviews and features" and its introduction; the press-contact note; the resource descriptions; "Background reading".

### Navigation changes affecting approved pages

- The header and footer item "Insights" now opens `/insights` instead of scrolling to the homepage notebook. The homepage notebook itself is unchanged and still shows "No entries yet" (it now reads from the same article and media data, so published items will appear there automatically).
- Footer: the column that listed Media & Interviews, Contact and Store under "Coming pages" is now headed "More pages" because Media & Interviews exists; Contact and Store are still marked "Soon". This is the only change to an approved component in this phase.
- Media & Interviews is reached from the footer and from related links; it is not in the header menu. Say if it should be.

## 13. Contact (Phase 5, `/contact` and `/api/contact`)

The form works end to end in code. **It cannot deliver mail yet**, because no recipient address or email-service account has been supplied. Until one is configured, the page shows a notice that the form is not yet connected. Any message sent is refused with a clear "not sent" error. Nothing is stored and no success message is shown.

### Needed before the form can deliver mail

1. **A recipient address, confirmed in writing by the client.** The site will not invent one. The two personal addresses in the manuscript are deliberately not used on the site.
2. **An email-delivery account.** The code uses [Resend](https://resend.com) through its REST API. No package is installed. Another provider can be swapped in by changing `deliver()` in `src/lib/contact/server.ts`.
3. **A sending address on a domain verified with that provider**, for example `Website <contact@stephenwmilhouse.com>`. The domain's DNS records (SPF/DKIM) must be added as the provider instructs.
4. **Environment variables on the host**, set only in the server environment, never in `NEXT_PUBLIC_*`:

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes | Provider API key (secret) |
| `CONTACT_RECIPIENT_EMAIL` | Yes | The confirmed address that receives messages |
| `CONTACT_FROM_EMAIL` | Yes | Sender on the verified domain, `Name <address>` or a bare address |
| `CONTACT_RATE_SALT` | Recommended | Any random string; salts the hashed network address used for rate limiting |
| `CONTACT_EMAIL_API_URL` | No | Testing only (points delivery at a mock server). Leave unset in production. |

5. **A real test submission** once these are set. One message must actually arrive at the recipient before launch. **This has not been done:** only a local mock provider was used in testing.

### Decisions for the client

- **Privacy policy.** None exists. The notice under the form says what happens to the data and that "A full privacy policy will be published on this site." When a policy page is ready (`legalPages` in `src/data/navigation.ts`), the form links to it automatically. The privacy notice should be reviewed, ideally by whoever writes the policy.
- **Header menu.** Contact is reached from the footer and the page's own links. It is not in the header menu. Say if it should be.
- **Footer contact column** still reads "Contact details coming soon" (approved component, unchanged). It changes only if a public email address is supplied for `contact.email` in `src/data/site.ts`. That address can differ from the private form recipient.
- **Inquiry types.** Six types, as briefed. The chosen type is shown in the email subject, e.g. `[Website · Speaking Engagements] …`. Say if any should route to a different recipient.

### Site wording (ours, needs review)

Meta description; hero "Write to Stephen" and its introduction; the three "how it works" steps; the side notes for media, speaking and readers; "Dear Stephen," / "From"; field hints and error messages; the privacy notice; the not-connected notice; the success message ("Thank you. Your letter is on its way." and "Your message has been accepted for delivery to Stephen…"); the closing "Begin where the books begin." The seal text ("I Know Where GOD Lives · Stephen W. Milhouse") uses only the series title and author name.

### Technical notes for the developer or host

- **Rate limiting:** 3 messages per visitor per 10 minutes, kept in memory per server instance. On serverless hosting each instance has its own count, so this slows abuse rather than stopping it outright. A shared store such as Redis or Upstash would make it global. Visitors are identified by the first `x-forwarded-for` address. That is reliable on Vercel and behind a trusted proxy, but can be spoofed if the app is exposed directly.
- **Duplicate protection:** each form submission carries an ID. A repeat of an already-delivered ID returns the original result without sending again, and is also passed to the provider as an idempotency key. The record of delivered IDs is kept in memory for 30 minutes.
- **No storage:** messages are not written to a database or log. Only the error type is logged on provider failure, never the message or address.

### Flag on an approved page (not changed)

- The About page's browser-tab title reads "About Stephen W. Milhouse · Stephen W. Milhouse" because the site-wide title template repeats the name. The Contact page avoids this ("Contact · Stephen W. Milhouse"). Say if the About title should be shortened to "About Stephen".
