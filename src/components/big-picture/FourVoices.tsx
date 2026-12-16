"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { revealWords, riseIn, scrubTimeline } from "@/lib/animations/scroll";
import { MQ } from "@/lib/constants/media";
import Words from "@/components/common/Words/Words";
import { cite } from "@/data/content";
import { layers, specimen as s } from "@/data/big-picture";
import styles from "./FourVoices.module.css";

const layer = (id: (typeof layers)[number]["id"]) => layers.find((l) => l.id === id)!;

/**
 * Four kinds of text, kept apart. One verse is read four ways: scripture,
 * Stephen's interpretation, the research reproduced beside it, and what
 * science has established. On desktop the four sheets arrive as one stack,
 * as they sit together in the manuscript, and are dealt out side by side.
 * Each keeps its own typographic voice so they can never be confused.
 */
export default function FourVoices() {
  const root = useRef<HTMLElement>(null);
  const travel = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      revealWords(q(`.${styles.title}`)[0]);
      riseIn(q(`.${styles.head}`)[0]);
      riseIn(q(`.${styles.after}`)[0], { stagger: 0.12 });

      const mm = gsap.matchMedia();
      mm.add(MQ.desktop, () => {
        const deck = q(`.${styles.deck}`)[0] as HTMLElement;
        const sheets = q(`.${styles.sheet}`) as HTMLElement[];
        // How far each sheet must travel to sit on the first one.
        // Layout offsets, not bounding boxes, so a refresh mid-animation measures the same.
        const toStack = (i: number) => deck.clientWidth / 2 - (sheets[i].offsetLeft + sheets[i].offsetWidth / 2);
        const tl = scrubTimeline(travel.current!, { scrub: 0.8 });
        sheets.forEach((el, i) => {
          tl.fromTo(
            el,
            { x: () => toStack(i), y: i * 10, rotate: (i - 1.5) * 2.2 },
            { x: 0, y: 0, rotate: 0, duration: 0.6, ease: "power2.inOut" },
            0.1 + i * 0.06
          );
          tl.fromTo(el.querySelectorAll("[data-body]"), { autoAlpha: 0.15 }, { autoAlpha: 1, duration: 0.3 }, 0.45 + i * 0.06);
        });
        tl.fromTo(q(`.${styles.verdict}`), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.25 }, 0.85).to({}, { duration: 0.2 });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className={styles.section} data-tone="light" aria-labelledby="voices-title">
      <header className={styles.head}>
        <p className={`label ${styles.label}`} data-rise="">
          {s.label}
        </p>
        <Words as="h2" id="voices-title" className={styles.title} text={s.title} accent={["four"]} />
        <p className={styles.lede} data-rise="">
          {s.lede}
        </p>
      </header>

      <div ref={travel} className={styles.travel}>
        <div className={styles.stage}>
          <ol className={styles.deck}>
            {/* 1. Scripture */}
            <li className={`${styles.sheet} ${styles.scripture}`}>
              <Kind name={layer("scripture").name} voice={layer("scripture").voice} n={1} />
              <div data-body="">
                <blockquote className={styles.verse}>
                  <p>{s.scripture.text}</p>
                </blockquote>
                <p className={`label ${styles.ref}`}>{s.scripture.ref}</p>
              </div>
              <p className={styles.explain}>{layer("scripture").explain}</p>
            </li>

            {/* 2. Stephen's interpretation */}
            <li className={`${styles.sheet} ${styles.reading}`}>
              <Kind name={layer("reading").name} voice={layer("reading").voice} n={2} />
              <div data-body="" className={styles.readingBody}>
                {s.reading.map((r) => (
                  <blockquote key={r.text}>
                    <p>{r.text}</p>
                  </blockquote>
                ))}
                <p className={`label ${styles.ref}`}>{cite(s.reading[0].source)}</p>
              </div>
              <p className={styles.explain}>{layer("reading").explain}</p>
            </li>

            {/* 3. Research reproduced in the manuscript */}
            <li className={`${styles.sheet} ${styles.research}`}>
              <Kind name={layer("research").name} voice={layer("research").voice} n={3} />
              <p data-body="" className={styles.plain}>
                {s.research}
              </p>
              <p className={styles.explain}>{layer("research").explain}</p>
            </li>

            {/* 4. Science, in the site's words */}
            <li className={`${styles.sheet} ${styles.science}`}>
              <Kind name={layer("science").name} voice={layer("science").voice} n={4} />
              <div data-body="" className={styles.plainStack}>
                {s.science.map((t) => (
                  <p key={t} className={styles.plain}>
                    {t}
                  </p>
                ))}
              </div>
              <p className={styles.explain}>{layer("science").explain}</p>
            </li>
          </ol>

          <p className={styles.verdict}>{s.verdict}</p>
        </div>
      </div>

      <div className={styles.after}>
        <figure className={styles.view} data-rise="">
          <p className={`label ${styles.viewKind}`}>Stephen’s view</p>
          <blockquote>“{s.view.text}”</blockquote>
          <figcaption className="label">{cite(s.view.source)}</figcaption>
        </figure>
        <p className={styles.viewNote} data-rise="">
          {s.viewNote}
        </p>
      </div>
    </section>
  );
}

function Kind({ name, voice, n }: { name: string; voice: string; n: number }) {
  return (
    <p className={styles.kind}>
      <span className={styles.kindNum} aria-hidden="true">
        {n}
      </span>
      <span className={styles.kindName}>{name}</span>
      <span className={`label ${styles.kindVoice}`}>{voice}</span>
    </p>
  );
}
