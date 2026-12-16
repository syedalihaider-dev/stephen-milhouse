"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { riseIn } from "@/lib/animations/scroll";
import { cite } from "@/data/content";
import { origin } from "@/data/big-picture";
import styles from "./Origin.module.css";

/**
 * Where the search begins, set as an open book: the verse Volume 1 places
 * before Genesis on the left leaf, the author's own first steps on the
 * right. The spread opens from the spine as it arrives.
 */
export default function Origin() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      riseIn(root.current!, { start: "top 75%", stagger: 0.12 });
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const st = { trigger: q(`.${styles.spread}`)[0], start: "top 85%", end: "top 30%", scrub: 0.8 };
        gsap.fromTo(q(`.${styles.left}`), { rotateY: 28, transformOrigin: "100% 50%" }, { rotateY: 0, ease: "power2.out", scrollTrigger: st });
        gsap.fromTo(q(`.${styles.right}`), { rotateY: -28, transformOrigin: "0% 50%" }, { rotateY: 0, ease: "power2.out", scrollTrigger: st });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className={styles.section} data-tone="light" aria-labelledby="origin-title">
      <h2 id="origin-title" className={`label ${styles.label}`} data-rise="">
        {origin.label}
      </h2>

      <div className={styles.spread}>
        <figure className={styles.left}>
          <p className={`label ${styles.kind}`}>Scripture · The King James Bible</p>
          <blockquote className={styles.verse}>
            <p>{origin.epigraph.text}</p>
          </blockquote>
          <figcaption className={styles.ref}>{origin.epigraph.ref}</figcaption>
          <p className={styles.note}>{origin.epigraphNote}</p>
        </figure>

        <span className={styles.spine} aria-hidden="true" />

        <div className={styles.right}>
          <p className={`label ${styles.kind}`}>Stephen’s reading</p>
          <figure className={styles.reading}>
            <blockquote>“{origin.road.text}”</blockquote>
            <figcaption className="label">{cite(origin.road.source)}</figcaption>
          </figure>
          <figure className={`${styles.reading} ${styles.second}`}>
            <blockquote>“{origin.begin.text}”</blockquote>
            <figcaption className="label">{cite(origin.begin.source)}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
