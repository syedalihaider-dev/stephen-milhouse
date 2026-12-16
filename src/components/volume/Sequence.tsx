"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/animations/gsap";
import { riseIn } from "@/lib/animations/scroll";
import { MQ } from "@/lib/constants/media";
import { books } from "@/data/books";
import { continues, kindLabel, sequence, volumeOnePage } from "@/data/volume-one";
import styles from "./Sequence.module.css";

/**
 * How Volume 1 runs, in the manuscript's own order. A gilt rule draws down
 * the margin as you read; each section's mark lights as the rule reaches it.
 * The author's writing, the scripture and the reproduced reference material
 * are labelled and styled apart.
 */
export default function Sequence() {
  const root = useRef<HTMLElement>(null);
  const next = books[1];

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      riseIn(q(`.${styles.head}`)[0]);
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const list = q(`.${styles.list}`)[0];
        gsap.fromTo(
          q(`.${styles.fill}`)[0],
          { scaleY: 0 },
          { scaleY: 1, ease: "none", scrollTrigger: { trigger: list, start: "top 60%", end: "bottom 60%", scrub: 0.4 } }
        );
        q(`.${styles.entry}`).forEach((entry) => {
          gsap.fromTo(
            entry,
            { autoAlpha: 0.15, y: 24 },
            { autoAlpha: 1, y: 0, duration: 0.9, ease: "rise", scrollTrigger: { trigger: entry, start: "top 82%", once: true } }
          );
          // The mark lights once the drawing rule reaches it.
          ScrollTrigger.create({
            trigger: entry,
            start: "top 60%",
            onEnter: () => entry.classList.add(styles.reached),
            onLeaveBack: () => entry.classList.remove(styles.reached),
          });
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="inside-volume" className={styles.section} data-tone="dark" aria-labelledby="sequence-title">
      <header className={styles.head}>
        <p className="label" data-rise="">
          {volumeOnePage.sequenceLabel}
        </p>
        <h2 id="sequence-title" className={styles.title} data-rise="">
          {volumeOnePage.sequenceTitle}
        </h2>
        <p className={styles.lede} data-rise="">
          {volumeOnePage.sequenceLede}
        </p>
        <ul className={styles.key} data-rise="" aria-label="Key">
          {(Object.keys(kindLabel) as (keyof typeof kindLabel)[]).map((k) => (
            <li key={k} data-kind={k}>
              {kindLabel[k]}
            </li>
          ))}
        </ul>
      </header>

      <div className={styles.body}>
        <div className={styles.rail} aria-hidden="true">
          <span className={styles.fill} />
        </div>
        <ol className={styles.list}>
          {sequence.map((e) => (
            <li key={e.id} className={styles.entry} data-kind={e.kind}>
              <span className={styles.mark} aria-hidden="true" />
              <p className={styles.kind}>{kindLabel[e.kind]}</p>
              {e.heading ? (
                <h3 className={styles.heading}>{e.heading}</h3>
              ) : (
                <h3 className={styles.described}>{e.note}</h3>
              )}
              {e.heading && e.note && <p className={styles.note}>{e.note}</p>}
              {e.extract && (
                <blockquote className={styles.extract}>
                  <p>{e.extract.text}</p>
                </blockquote>
              )}
              {e.meta && <p className={styles.meta}>{e.meta}</p>}
            </li>
          ))}
        </ol>
      </div>

      <footer className={styles.continues}>
        <p className={styles.contText}>{continues.text}</p>
        <p className={styles.contVerse}>{continues.verse}</p>
        <p className="label">
          Volume {next.roman} · {next.title ?? "Title to be announced"}
        </p>
      </footer>
    </section>
  );
}
