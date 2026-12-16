# Stephen W. Milhouse: author website

Phase 1 homepage for *I Know Where GOD Lives*, a ten-volume project by Stephen W. Milhouse.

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
| `docs/CONTENT-APPROVAL.md` | Everything awaiting the author's sign-off |

## Adding pages later

- **Planned routes** are listed in `src/data/navigation.ts` (`plannedPages`). Setting `ready: true` adds a page to the footer links and the sitemap.
- **Volume pages**: each book in `src/data/books.ts` has an `href` (`/series/volume-N`) and a `pageReady` flag.

## Motion and accessibility

- An inline script in `layout.tsx` sets `html[data-motion="on"]` unless reduced motion is requested.
- Scroll scenes are CSS `position: sticky` stages inside tall sections, scoped under that attribute. Each section has one GSAP timeline scrubbed across it. There are no pin-spacers.
- Without the attribute (no JavaScript, or reduced motion) every section falls back to a static, readable stacked layout.
- Some scenes (the Bigger Picture gallery, Inside Volume 1) are scroll-driven on desktop only (992px and up). Tablets and phones get a stacked or swipeable layout instead.
- The opening sequence plays once per session (`sessionStorage`). It can be skipped by click or Esc, and is skipped entirely under reduced motion.
- **Scroll-driven scenes:** the Bigger Picture gallery (desktop), and "In his words", a scroll-driven quotation slider on every screen size that pauses on each quotation. Without motion the slider is a native swipeable row with the same controls.
- **Header tone:** they follow each section's `data-tone`. A section that changes tone while on screen (the finale's door) marks itself `data-tone-live` and dispatches a `swm:tone` window event.
