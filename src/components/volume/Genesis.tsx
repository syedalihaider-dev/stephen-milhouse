"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { riseIn } from "@/lib/animations/scroll";
import { MQ } from "@/lib/constants/media";
import { genesisOpenings } from "@/data/content";
import { volumeOnePage } from "@/data/volume-one";
import styles from "./Genesis.module.css";

/** The nine chapters Volume 1 sets out, each by its opening verse (KJV). */
export default function Genesis() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      riseIn(q(`.${styles.head}`)[0]);
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.fromTo(
          q(`.${styles.cell}`),
          { autoAlpha: 0, y: 30 },
          { autoAlpha: 1, y: 0, duration: 1, ease: "rise", stagger: 0.07, scrollTrigger: { trigger: q(`.${styles.grid}`)[0], start: "top 80%", once: true } }
        );
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className={styles.section} data-tone="dark" aria-labelledby="genesis-title">
      <header className={styles.head}>
        <p className="label" data-rise="">
          {volumeOnePage.genesisLabel}
        </p>
        <h2 id="genesis-title" className={styles.title} data-rise="">
          {volumeOnePage.genesisTitle}
        </h2>
        <p className={styles.lede} data-rise="">
          {volumeOnePage.genesisLede}
        </p>
      </header>
      <ol className={styles.grid}>
        {genesisOpenings.map((g) => (
          <li key={g.chapter} className={styles.cell}>
            <p className={styles.chapter}>Chapter {g.chapter}</p>
            <blockquote className={styles.verse}>
              <p>{g.text}</p>
            </blockquote>
            <p className={styles.ref}>Genesis {g.chapter}:1</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
