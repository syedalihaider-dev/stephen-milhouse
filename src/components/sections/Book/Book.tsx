"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { scrubTimeline, riseIn } from "@/lib/animations/scroll";
import { MQ } from "@/lib/constants/media";
import { getLenis } from "@/lib/store";
import Kicker from "@/components/common/Kicker/Kicker";
import { volumeOne } from "@/data/books";
import { insideVolume } from "@/data/content";
import { chapter } from "@/data/chapters";
import Page, { type PageData } from "./Page";
import styles from "./Book.module.css";

const ch = chapter("inside");

/** The opening pages of the manuscript, in order. */
const PAGES: PageData[] = [
  { kind: "title", label: "Title page", lines: insideVolume.titlePage },
  ...insideVolume.folios.map((f) => ({ kind: "folio" as const, label: f.label, folio: f })),
  { kind: "end", label: "Continues in Volume 2" },
];

/** Leaves: the cover carries page 0 on its back; every leaf after carries two pages. */
const LEAVES: { front: number | "cover"; back: number }[] = [{ front: "cover", back: 0 }];
for (let p = 1; p + 1 < PAGES.length; p += 2) LEAVES.push({ front: p, back: p + 1 });
/** The last page rests on the right, under every leaf. */
const BASE = PAGES.length - 1;

/** Spread on which a page is visible (0 = closed cover; spread s shows pages 2s-2 | 2s-1). */
const spreadOf = (pageIndex: number) => Math.floor(pageIndex / 2) + 1;

/**
 * IV — Enter the book.
 *
 * Desktop: the real Volume 1 lies closed; scrolling opens the cover and
 * turns the leaves through the manuscript's opening sections — the title
 * page, The Book, Author's Word, Disclosure, the 2004 poem, the Personal
 * Guarantee — to the Genesis chapters. The contents list tracks each spread.
 * Touch / reduced motion: the same pages, as a row to swipe through.
 */
export default function Book() {
  const root = useRef<HTMLElement>(null);
  const travel = useRef<HTMLDivElement>(null);
  const cover = volumeOne.assets!;

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      riseIn(q(`.${styles.head}`)[0]);
      const mm = gsap.matchMedia();
      mm.add(MQ.desktop, () => {
        const leaves = q(`.${styles.leaf}`);
        const toc = q(`.${styles.tocItem}`);
        const n = leaves.length;
        leaves.forEach((l, i) => gsap.set(l, { zIndex: n - i }));

        const tl = scrubTimeline(travel.current!, { scrub: 0.8 });
        tl.fromTo(q(`.${styles.spread}`), { xPercent: -25, rotateX: 16, scale: 0.92 }, { xPercent: 0, rotateX: 0, scale: 1, duration: 1, ease: "power2.inOut" }, 0);
        const mids: number[] = [];
        // The endpaper only exists once the cover is open.
        tl.fromTo(q(`.${styles.endpaper}`), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.05 }, 0.8);
        leaves.forEach((leaf, i) => {
          const start = i === 0 ? 0.35 : 1.4 + (i - 1) * 1.1;
          tl.to(leaf, { rotateY: -180, duration: 0.95, ease: "power2.inOut" }, start).set(leaf, { zIndex: 20 + i }, start + 0.47);
          mids.push(start + 0.47);
        });
        tl.to({}, { duration: 0.5 });

        const setSpread = (s: number) => toc.forEach((t) => t.toggleAttribute("data-active", Number(t.getAttribute("data-spread")) === s));
        setSpread(0);
        let current = 0;
        tl.eventCallback("onUpdate", () => {
          const s = mids.filter((m) => tl.time() >= m).length;
          if (s !== current) {
            current = s;
            setSpread(s);
          }
        });
      });
    },
    { scope: root }
  );

  /** Contents → jump to the spread that shows the page. */
  const toPage = (pageIndex: number) => {
    const el = travel.current;
    const s = spreadOf(pageIndex);
    if (!el || !window.matchMedia(MQ.desktop).matches) {
      document.getElementById(`pg-${pageIndex}`)?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
      return;
    }
    const total = 1.4 + (LEAVES.length - 1) * 1.1 + 0.5;
    const at = s === 0 ? 0 : s === 1 ? 1.3 : 1.4 + (s - 2) * 1.1 + 1;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const y = top + ((el.offsetHeight - window.innerHeight) * Math.min(at, total)) / total;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(y, { duration: 1.4 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <section id="inside" ref={root} className={styles.section} data-tone="dark" aria-labelledby="inside-title">
      <div ref={travel} className={styles.travel}>
        <div className={styles.stage}>
          <header className={styles.head}>
            <Kicker numeral={ch.numeral}>{insideVolume.label}</Kicker>
            <h2 id="inside-title" className={styles.title} data-rise="">
              Open the book.
              <em> Read where it begins.</em>
            </h2>
            <p className={styles.lede} data-rise="">
              {insideVolume.lede}
            </p>
          </header>

          <nav className={styles.toc} aria-label="Contents of the opening pages">
            <p className="label">Contents</p>
            <ol>
              {PAGES.map((p, i) => (
                <li key={p.label}>
                  <button type="button" className={styles.tocItem} data-spread={spreadOf(i)} onClick={() => toPage(i)}>
                    <span className={styles.tocNum}>{i === 0 ? "i" : String(i).padStart(2, "0")}</span>
                    <span>{p.label}</span>
                  </button>
                </li>
              ))}
            </ol>
            <p className={styles.tocNote}>{insideVolume.note}</p>
          </nav>

          <div className={styles.desk}>
            <div className={styles.spread}>
              <div className={styles.endpaper} aria-hidden="true" />
              <div className={styles.base}>
                <Page page={PAGES[BASE]} index={BASE} />
              </div>
              {LEAVES.map((leaf, i) => (
                <div key={i} className={styles.leaf}>
                  <div className={`${styles.face} ${styles.front}`}>
                    {leaf.front === "cover" ? (
                      <div className={styles.cover}>
                        <picture>
                          {cover.frontAvif && <source srcSet={cover.frontAvif} type="image/avif" />}
                          { }
                          <img src={cover.front} alt={`${volumeOne.title} — Volume 1, front cover`} width={cover.width} height={cover.height} loading="lazy" decoding="async" />
                        </picture>
                      </div>
                    ) : (
                      <Page page={PAGES[leaf.front]} index={leaf.front} />
                    )}
                  </div>
                  <div className={`${styles.face} ${styles.back}`}>
                    <Page page={PAGES[leaf.back]} index={leaf.back} side="left" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
