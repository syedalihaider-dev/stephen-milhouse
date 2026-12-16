# Stephen W. Milhouse: author website

Website for *I Know Where GOD Lives*, a ten-volume project by Stephen W. Milhouse: the homepage (Phase 1), plus The Series (`/the-series`) and Volume 1 (`/the-series/volume-1`) (Phase 2), and About Stephen (`/about-stephen`) and The Big Picture (`/the-big-picture`) (Phase 3).

Design concept, "Not Where You Think": the book stands in front of the word GOD and displaces it. The book's 6 × 9 trim recurs as the pages, the cell and the final door. The identity is taken from the Volume 1 cover: inscriptional capitals, a Garamond italic, royal purple and gilt.

Typography (defined once in `src/lib/fonts.ts`, mapped to tokens in `globals.css`):

- **Cinzel**: the wordmark and a few monumental lines of capitals (the cover's Trajan-style lettering)
- **Cormorant Garamond**: headings and quotations
- **Hanken Grotesk**: reading text, navigation, labels and buttons

Tokens: `--font-display`, `--font-serif`, `--font-sans`, `--font-label`; sizes `--fs-*`, weights `--fw-*`, line heights `--lh-*`, tracking `--ls-*`.

Next.js (App Router) · TypeScript · CSS Modules · GSAP + ScrollTrigger · Lenis · React Three Fiber (hero book only) · Framer Motion (UI transitions). No Tailwind, no UI kits.

## Commands

```bash
npm run dev      # development
npm run build    # production build
npm run start    # serve the build
npm run lint
npm run assets   # re-crop cover images, OG image and apple icon from public/images/stephen-milhouse-book-cover-updated.jpg
```

## Configuration

- `NEXT_PUBLIC_SITE_URL`: canonical domain (default `https://www.stephenwmilhouse.com`). Used for metadata, canonical, sitemap and robots.
- Purchase link, newsletter endpoint, contact details and socials: `src/data/site.ts`. Each is `null` or empty until supplied, and the UI shows an honest placeholder.

## Where things live

| Path | Contents |
| --- | --- |
| `src/data/` | All copy and book data. Edit here, not in components. Photograph credits and captions live beside the copy in `content.ts`. |
| `src/components/chrome/` | Opening sequence, header and full-screen menu |
| `src/components/sections/` | One folder per homepage section, each with a co-located CSS Module |
| `src/components/common/` | Button, wordmark, masked words, CSS 3D book, order dialog, smooth scroll |
| `src/components/three/` | WebGL hero book (desktop with motion only; CSS 3D fallback elsewhere) |
| `public/images/` | Volume 1 cover crops, NASA photographs (`plates/`, `stephen/`) and cover crops for the notebook |
| `src/lib/animations/` | GSAP registration, custom eases, shared hero-book pose, scroll helpers (`scrubTimeline`, `revealWords`, `riseIn`, `drawPaths`) |
| `content-source/manuscripts/` | Source manuscripts (not served publicly) |
| `src/app/the-series/` | The Series page and the Volume 1 page |
| `src/components/series/`, `src/components/volume/`, `src/components/inner/` | Sections for the inner pages; `inner/` holds pieces they share (breadcrumbs, closing quotation, related links) |
| `src/data/series.ts`, `src/data/volume-one.ts` | Copy and verified manuscript material for the inner pages |
| `src/app/about-stephen/`, `src/components/about/` | About Stephen: portrait frame (no photograph supplied), life stations, "The Road", perspective, the manuscript |
| `src/app/the-big-picture/`, `src/components/big-picture/` | The Big Picture: aperture hero, origin spread, Genesis map, four voices, conclusions, the answer |
| `src/data/about-stephen.ts`, `src/data/big-picture.ts` | Copy for the Phase 3 pages. Manuscript quotations are exact and carry their volume; site-written copy is marked in comments |
| `src/lib/seo.ts` | Metadata helper for inner pages (canonical, Open Graph incl. `profile` type, Twitter) |
| `docs/CONTENT-APPROVAL.md` | Everything awaiting the author's sign-off |

## Adding pages later

- **Planned routes** are listed in `src/data/navigation.ts` (`plannedPages`). Setting `ready: true` adds a page to the footer links and the sitemap.
- **Volume pages**: each book in `src/data/books.ts` has an `href` (`/the-series/volume-N`) and a `pageReady` flag. Volume 1 is ready. Set `pageReady: true` when a volume gets its own page, and give it `title`, `assets` and `status` when its details are confirmed: the series page, the footer and the sitemap pick them up.
- **Navigation**: header and footer links use real routes (`/the-series`, `/the-big-picture`, `/about-stephen`) or homepage anchors (`/#inside`). On the homepage, anchor links scroll smoothly instead of reloading.
- **The opening sequence** plays on the homepage only. Arriving on an inner page skips it.

## Motion and accessibility

- An inline script in `layout.tsx` sets `html[data-motion="on"]` unless reduced motion is requested.
- Scroll scenes are CSS `position: sticky` stages inside tall sections, scoped under that attribute. Each section has one GSAP timeline scrubbed across it. There are no pin-spacers.
- Without the attribute (no JavaScript, or reduced motion) every section falls back to a static, readable stacked layout.
- Some scenes (the Bigger Picture gallery, Inside Volume 1) are scroll-driven on desktop only (992px and up). Tablets and phones get a stacked or swipeable layout instead.
- The opening sequence plays once per session (`sessionStorage`). It can be skipped by click or Esc, and is skipped entirely under reduced motion.
- **Scroll-driven scenes:** the Bigger Picture gallery (desktop), and "In his words", a scroll-driven quotation slider on every screen size that pauses on each quotation. Without motion the slider is a native swipeable row with the same controls.
- **Phase 3 scenes:** About Stephen has a horizontal "life in stations" track and a turning back cover; The Big Picture has a closing aperture over the Webb deep field, an opening book spread, a scrubbed Genesis 1–9 map, cards dealt from a stack and a rising "heart to head" answer. All are desktop (or ≥768px) with motion; phones and reduced motion get stacked static layouts.
- **Content rule (Big Picture):** scripture, Stephen’s interpretation, other writers’ research and science are labelled separately. Science notes are site wording and are listed in `docs/CONTENT-APPROVAL.md` §10.
- **Header tone:** they follow each section's `data-tone`. A section that changes tone while on screen (the finale's door) marks itself `data-tone-live` and dispatches a `swm:tone` window event.
