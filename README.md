# Stephen W. Milhouse: author website

Phase 1 homepage for *I Know Where GOD Lives*, a ten-volume project by Stephen W. Milhouse.

Design concept, "Not Where You Think": the book stands in front of the word GOD and displaces it. The book's 6 × 9 trim recurs as the frame of the monogram, the pages, the cell and the final door. The page reads as ten chapters (I–X), each indexed on the right rail with a scripture or manuscript "locator" in the left margin.

Next.js (App Router) · TypeScript · CSS Modules · GSAP + ScrollTrigger · Lenis · React Three Fiber (hero book only) · Framer Motion (UI transitions). No Tailwind, no UI kits.

## Commands

```bash
npm run dev      # development
npm run build    # production build
npm run start    # serve the build
npm run lint
npm run assets   # re-crop cover images, OG image and apple icon from public/images/stephen-milhouse-book-cover.jpg
```

## Configuration

- `NEXT_PUBLIC_SITE_URL`: canonical domain (default `https://www.stephenwmilhouse.com`). Used for metadata, canonical, sitemap and robots.
- Purchase link, newsletter endpoint, contact details and socials: `src/data/site.ts`. Each is `null` or empty until supplied, and the UI shows an honest placeholder.

## Where things live

| Path | Contents |
| --- | --- |
| `src/data/` | All copy and book data. Edit here, not in components. `chapters.ts` holds the ten chapters (numeral, name, locator, tone). |
| `src/components/chrome/` | Opening sequence, header and full-screen menu, chapter rail and locator |
| `src/components/sections/` | One folder per homepage section, each with a co-located CSS Module |
| `src/components/common/` | Button, logo/monogram, kicker, masked words, marquee, CSS 3D book, order dialog, smooth scroll |
| `src/components/three/` | WebGL hero book (desktop with motion only; CSS 3D fallback elsewhere) |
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
- Some scenes (exhibition, book, collection) are scroll-driven on desktop only (992px and up). Tablets and phones get native scroll-snap rows instead.
- The opening sequence plays once per session (`sessionStorage`). It can be skipped by click or Esc, and is skipped entirely under reduced motion.
- **Header and rail tone:** they follow each section's `data-tone`. A section that changes tone while on screen (the finale's door) marks itself `data-tone-live` and dispatches a `swm:tone` window event.
