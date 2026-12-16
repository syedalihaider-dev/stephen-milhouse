"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { revealWords, riseIn, scrubTimeline } from "@/lib/animations/scroll";
import { MQ } from "@/lib/constants/media";
import { getLenis } from "@/lib/store";
import Words from "@/components/common/Words/Words";
import { authorWords, cite } from "@/data/content";
import styles from "./Voice.module.css";

const n = authorWords.length;
/** Timeline units: each quotation travels in for MOVE, then holds for HOLD. */
const MOVE = 1;
const HOLD = 0.6;

/** Larger type for shorter lines, so every quotation sits well in its panel. */
const sizeOf = (t: string) => (t.length < 50 ? styles.lg : t.length < 85 ? styles.md : styles.sm);

/**
 * In his words: exact extracts from the manuscript, one at a time.
 *
 * With motion, the chapter holds still (CSS sticky) while scrolling carries a
 * row of quotations sideways; GSAP ScrollTrigger scrubs the row and pauses on
 * each one so it can be read. The same scroll drives it on touch screens.
 * Previous / next and the progress marks jump to a quotation.
 * Without motion: a native, swipeable row with the same controls.
 */
export default function Voice() {
  const root = useRef<HTMLElement>(null);
  const travel = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const scrubbed = useRef(false);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      revealWords(q(`.${styles.title}`)[0]);
      riseIn(q(`.${styles.head}`)[0]);

      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        scrubbed.current = true;
        const slides = q(`.${styles.slide}`);
        const bar = q(`.${styles.barFill}`)[0];
        // Distance between two slides, measured live so it survives resizes.
        const step = () => (slides[1] ? slides[1].offsetLeft - slides[0].offsetLeft : 0);
        const tl = scrubTimeline(travel.current!, { scrub: 0.9 });
        tl.to({}, { duration: HOLD * 0.6 });
        for (let i = 1; i < n; i++) {
          tl.to(track.current, { x: () => -step() * i, duration: MOVE, ease: "power2.inOut" }).to({}, { duration: HOLD });
        }

        let last = -1;
        tl.eventCallback("onUpdate", () => {
          const x = Number(gsap.getProperty(track.current, "x"));
          const s = step() || 1;
          const pos = -x / s; // fractional slide position
          slides.forEach((el, i) => {
            const d = Math.min(1, Math.abs(i - pos));
            el.style.setProperty("--focus", String(1 - d));
          });
          if (bar) gsap.set(bar, { scaleX: tl.progress() });
          const r = Math.round(pos);
          if (r !== last) {
            last = r;
            setActive(r);
          }
        });
        slides.forEach((el, i) => el.style.setProperty("--focus", i === 0 ? "1" : "0"));

        return () => {
          scrubbed.current = false;
          gsap.set(track.current, { clearProps: "transform" });
          slides.forEach((el) => el.style.removeProperty("--focus"));
        };
      });
    },
    { scope: root }
  );

  // Without motion the row scrolls natively: the quotation in view is active.
  useEffect(() => {
    if (window.matchMedia(MQ.motion).matches) return;
    const row = track.current;
    if (!row) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Array.from(row.children).indexOf(e.target))),
      { root: row.parentElement, threshold: 0.6 }
    );
    Array.from(row.children).forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  /** Go to a quotation: scroll the page (motion) or the row (no motion). */
  const go = (i: number) => {
    const next = Math.max(0, Math.min(n - 1, i));
    const el = travel.current;
    if (!el) return;
    if (!scrubbed.current) {
      const slide = track.current?.children[next] as HTMLElement | undefined;
      track.current?.parentElement?.scrollTo({ left: slide ? slide.offsetLeft - track.current.offsetLeft : 0, behavior: "smooth" });
      setActive(next);
      return;
    }
    const total = HOLD * 0.6 + (n - 1) * (MOVE + HOLD);
    // Quotation i holds from i·(MOVE+HOLD) − 0.4·HOLD to i·(MOVE+HOLD) + 0.6·HOLD.
    const at = next * (MOVE + HOLD) + HOLD * 0.1;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const y = top + ((el.offsetHeight - window.innerHeight) * at) / total;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(y, { duration: 1.2 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <section
      id="words"
      ref={root}
      className={styles.section}
      data-tone="dark"
      aria-labelledby="words-title"
      aria-roledescription="carousel"
    >
      <div ref={travel} className={styles.travel}>
        <div className={styles.stage}>
          <header className={styles.head}>
            <Words as="h2" id="words-title" className={styles.title} text="In his words" accent={["words"]} />
            <p className={styles.lede} data-rise="">
              Extracts from the working manuscript, exactly as Stephen wrote them.
            </p>
          </header>

          <div className={styles.viewport}>
            <ol ref={track} className={styles.track}>
              {authorWords.map((w, i) => (
                <li
                  key={w.text}
                  className={styles.slide}
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${n}`}
                  aria-current={i === active || undefined}
                >
                  <figure className={styles.figure}>
                    <span className={styles.mark} aria-hidden="true">
                      “
                    </span>
                    <blockquote className={`${styles.quote} ${sizeOf(w.text)}`}>{w.text}</blockquote>
                    <figcaption className={styles.cite}>
                      <span className={styles.citeName}>Stephen W. Milhouse</span>
                      <span className="label">{cite(w.source)}</span>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ol>
          </div>

          <div className={styles.controls}>
            <button type="button" className={styles.arrow} onClick={() => go(active - 1)} disabled={active === 0} aria-label="Previous quotation">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <div className={styles.progress}>
              <span className={styles.bar} aria-hidden="true">
                <span className={styles.barFill} />
              </span>
              <ol className={styles.marks}>
                {authorWords.map((w, i) => (
                  <li key={w.text}>
                    <button type="button" aria-label={`Quotation ${i + 1} of ${n}`} aria-current={i === active || undefined} onClick={() => go(i)} />
                  </li>
                ))}
              </ol>
            </div>
            <button type="button" className={styles.arrow} onClick={() => go(active + 1)} disabled={active === n - 1} aria-label="Next quotation">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
