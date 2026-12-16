"use client";

import { useRef, type CSSProperties } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { revealWords, riseIn, scrubTimeline } from "@/lib/animations/scroll";
import Words from "@/components/common/Words/Words";
import { books } from "@/data/books";
import { genesisOpenings } from "@/data/content";
import { between, genesisVerses, mapCopy, markers } from "@/data/big-picture";
import styles from "./GenesisMap.module.css";

const TOTAL = genesisVerses.reduce((a, b) => a + b, 0);
const STARTS = genesisVerses.map((_, i) => genesisVerses.slice(0, i).reduce((a, b) => a + b, 0));
/** "3:14" → position along the 235 verses of Genesis 1–9. */
const pos = (ref: string) => {
  const [c, v] = ref.split(":").map(Number);
  return STARTS[c - 1] + v - 1;
};
const roman = (n: number) => books[n - 1].roman;
/** Index of the last value that is ≤ x (values ascending); -1 if none. */
const lastAtOrBefore = (values: number[], x: number) => values.reduce((found, s, i) => (s <= x ? i : found), -1);
const MOTION_WIDE = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";

/**
 * Genesis 1–9 as one band, each chapter as wide as it has verses, with a
 * mark wherever a volume's verse-by-verse reading begins. On wider screens
 * the stage holds and a reading head travels the band: the chapter it is in
 * opens above, and the volume that reads it is named.
 */
export default function GenesisMap() {
  const root = useRef<HTMLElement>(null);
  const travel = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      revealWords(q(`.${styles.title}`)[0]);
      riseIn(q(`.${styles.head}`)[0]);
      riseIn(q(`.${styles.between}`)[0], { stagger: 0.1 });

      const mm = gsap.matchMedia();
      mm.add(MOTION_WIDE, () => {
        const chapters = q(`.${styles.chapter}`);
        const vols = q(`.${styles.vol}`);
        const ticks = q(`.${styles.marker}`);
        const segs = q(`.${styles.seg}`);
        const markerPos = markers.map((m) => pos(m.at));
        let last = { c: -1, m: -1 };

        const set = (p: number) => {
          const v = Math.min(TOTAL - 1, p * TOTAL);
          const c = lastAtOrBefore(STARTS, v);
          const m = lastAtOrBefore(markerPos, v);
          if (c === last.c && m === last.m) return;
          last = { c, m };
          chapters.forEach((el, i) => el.toggleAttribute("data-active", i === c));
          segs.forEach((el, i) => el.toggleAttribute("data-active", i === c));
          vols.forEach((el, i) => el.toggleAttribute("data-active", i === m));
          ticks.forEach((el, i) => el.toggleAttribute("data-passed", i <= m));
        };
        set(0);

        const tl = scrubTimeline(travel.current!, { scrub: 0.6 });
        tl.fromTo(q(`.${styles.readHead}`), { left: "0%" }, { left: "100%", duration: 1 }, 0);
        tl.eventCallback("onUpdate", () => set(tl.progress()));
        return () => [...chapters, ...vols, ...ticks, ...segs].forEach((el) => {
          el.removeAttribute("data-active");
          el.removeAttribute("data-passed");
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className={styles.section} data-tone="dark" aria-labelledby="map-title">
      <div ref={travel} className={styles.travel}>
        <div className={styles.stage}>
          <header className={styles.head}>
            <p className={`label ${styles.label}`} data-rise="">
              {mapCopy.label}
            </p>
            <Words as="h2" id="map-title" className={styles.title} text={mapCopy.title} accent={["ten"]} />
            <p className={styles.lede} data-rise="">
              {mapCopy.lede}
            </p>
          </header>
          <div className={styles.readout}>
            <ol className={styles.chapters} aria-label="Genesis, chapters 1 to 9: how each opens">
              {genesisOpenings.map((g, i) => (
                <li key={g.chapter} className={styles.chapter}>
                  <p className={styles.chapterNum}>
                    <span className="label">Genesis</span>
                    <span className={styles.numeral}>{g.chapter}</span>
                  </p>
                  <blockquote className={styles.opening}>
                    <p>{g.text}</p>
                  </blockquote>
                  <p className={`label ${styles.verses}`}>{genesisVerses[i]} verses · King James Version</p>
                </li>
              ))}
            </ol>

            <ol className={styles.vols} aria-label="Where each volume’s verse-by-verse reading begins">
              {markers.map((m) => (
                <li key={m.volume} className={styles.vol}>
                  <span className={styles.volNum}>Volume {roman(m.volume)}</span>
                  <span className={styles.volRange}>
                    {m.to ? `Genesis ${m.at} – ${m.to}` : m.volume === 1 ? `Genesis 1–9 in full · reads ${m.at}` : `Genesis ${m.at}`}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className={styles.band} aria-hidden="true">
            <div className={styles.segs}>
              {genesisVerses.map((n, i) => (
                <span key={i} className={styles.seg} style={{ flexGrow: n } as CSSProperties}>
                  <span className={styles.segNum}>{i + 1}</span>
                </span>
              ))}
            </div>
            {markers.map((m) => (
              <span key={m.volume} className={styles.marker} style={{ left: `${(pos(m.at) / TOTAL) * 100}%` }}>
                <span className={styles.markerLabel}>{roman(m.volume)}</span>
              </span>
            ))}
            <span className={styles.readHead} />
          </div>
        </div>
      </div>

      <div className={styles.between}>
        <h3 className={`label ${styles.betweenTitle}`} data-rise="">
          {mapCopy.betweenTitle}
        </h3>
        <ul className={styles.betweenList}>
          {between.map((b) => (
            <li key={b.volume} data-rise="">
              <span className={styles.volNum}>Volume {roman(b.volume)}</span>
              <span>{b.text}</span>
            </li>
          ))}
        </ul>
        <p className={styles.note} data-rise="">
          {mapCopy.note}
        </p>
      </div>
    </section>
  );
}
