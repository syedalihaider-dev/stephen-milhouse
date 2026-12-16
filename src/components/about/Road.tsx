"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { revealWords, riseIn } from "@/lib/animations/scroll";
import { MQ } from "@/lib/constants/media";
import Words from "@/components/common/Words/Words";
import { cite } from "@/data/content";
import { road } from "@/data/about-stephen";
import styles from "./Road.module.css";

/**
 * The writing. His earliest dated poem, typed out as a manuscript leaf the
 * way he set it (capitals, lower-case pronouns for the stranger), beside the
 * plain story of how the book is made: a Bible, a dictionary, a library of
 * links. On paper, because this is the page where the book is written.
 */
export default function Road() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      revealWords(q(`.${styles.title}`)[0]);
      riseIn(q(`.${styles.text}`)[0]);
      riseIn(q(`.${styles.method}`)[0], { stagger: 0.12 });
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        // The leaf is typed out, line by line, as it comes into view.
        const lines = q(`.${styles.poemLine}`);
        gsap.fromTo(
          lines,
          { clipPath: "inset(0 100% 0 0)" },
          { clipPath: "inset(0 0% 0 0)", duration: 1.2, ease: "steps(28)", stagger: 0.9, scrollTrigger: { trigger: q(`.${styles.leaf}`)[0], start: "top 70%", once: true } }
        );
        gsap.fromTo(q(`.${styles.leaf}`), { rotate: -2.5, y: 40 }, { rotate: -0.6, y: -20, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className={styles.section} data-tone="light" aria-labelledby="road-title">
      <div className={styles.grid}>
        <figure className={styles.leaf}>
          <p className={styles.folio} aria-hidden="true">
            55
          </p>
          <blockquote className={styles.poem}>
            <p className={styles.poemTitle}>{road.poemTitle}</p>
            {road.lines.map((l) => (
              <p key={l} className={styles.poemLine}>
                {l}
              </p>
            ))}
          </blockquote>
          <figcaption className={styles.poemMeta}>
            <span>{road.poemMeta}</span>
            <span className="label">{cite(road.poemSource)}</span>
          </figcaption>
        </figure>

        <div className={styles.text}>
          <p className={`label ${styles.label}`} data-rise="">
            {road.label}
          </p>
          <Words as="h2" id="road-title" className={styles.title} text={road.title} accent={["road"]} />
          <p className={styles.note} data-rise="">
            {road.note}
          </p>
          <figure className={styles.unlikely} data-rise="">
            <blockquote>“{road.unlikely.text}”</blockquote>
            <figcaption className="label">{cite(road.unlikely.source)}</figcaption>
          </figure>
          <figure className={styles.start} data-rise="">
            <blockquote>“{road.start.text}”</blockquote>
            <figcaption className="label">{cite(road.start.source)}</figcaption>
          </figure>
        </div>
      </div>

      <ol className={styles.method} aria-label="How the book is made">
        {road.method.map((m, i) => (
          <li key={m.title} className={styles.tool} data-rise="">
            <span className={styles.toolNum} aria-hidden="true">
              {["I", "II", "III"][i]}
            </span>
            <h3 className={styles.toolTitle}>{m.title}</h3>
            <p className={styles.toolText}>{m.text}</p>
            {m.extract && (
              <figure className={styles.toolQuote}>
                <blockquote>“{m.extract.text}”</blockquote>
                <figcaption className="label">{cite(m.extract.source)}</figcaption>
              </figure>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
