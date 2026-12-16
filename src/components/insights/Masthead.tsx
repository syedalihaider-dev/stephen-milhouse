"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { MQ } from "@/lib/constants/media";
import Breadcrumbs, { type Crumb } from "@/components/inner/Breadcrumbs/Breadcrumbs";
import { insightsPage as c } from "@/data/insights-page";
import styles from "./Masthead.module.css";

/**
 * The masthead of a literary journal: double rules, a strapline of the four
 * kinds of writing, and the title set large with the ampersand in gilt
 * italic. The rules draw across, the title rises line by line, and on scroll
 * the ampersand drifts slower than the words around it.
 */
export default function Masthead({ trail }: { trail: Crumb[] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const tl = gsap.timeline({ defaults: { ease: "rise" }, delay: 0.15 });
        tl.fromTo(q(`.${styles.rule}`), { scaleX: 0 }, { scaleX: 1, duration: 1.3, ease: "power2.inOut", stagger: 0.12 })
          .fromTo(q(`.${styles.top} > *`), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.08 }, 0.3)
          .fromTo(q(`.${styles.word}`), { yPercent: 105 }, { yPercent: 0, duration: 1.2, stagger: 0.1 }, 0.35)
          .fromTo(q(`.${styles.amp}`), { autoAlpha: 0, scale: 0.86, rotate: -6 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: 1.5 }, 0.55)
          .fromTo(q(`.${styles.intro}`), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1 }, 0.9);

        gsap.to(q(`.${styles.amp}`), {
          yPercent: 18,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 },
        });
      });
    },
    { scope: root }
  );

  const [first, amp, last] = c.masthead.title;

  return (
    <header ref={root} className={styles.masthead} data-tone="light">
      <div className={styles.top}>
        <div className={styles.crumbs}>
          <Breadcrumbs trail={trail} />
        </div>
        <p className={styles.strap}>{c.masthead.strap}</p>
      </div>
      <span className={styles.rule} aria-hidden="true" />
      <span className={`${styles.rule} ${styles.ruleThin}`} aria-hidden="true" />

      <h1 className={styles.title} aria-label={`${first} ${amp} ${last}`}>
        <span className={styles.line} aria-hidden="true">
          <span className={styles.word}>{first}</span>
        </span>
        <span className={styles.amp} aria-hidden="true">
          {amp}
        </span>
        <span className={`${styles.line} ${styles.lineLast}`} aria-hidden="true">
          <span className={styles.word}>{last}</span>
        </span>
      </h1>

      <span className={`${styles.rule} ${styles.ruleThin}`} aria-hidden="true" />
      <div className={styles.foot}>
        <p className={styles.kicker}>{c.masthead.kicker}</p>
        <p className={styles.intro}>{c.intro}</p>
      </div>
    </header>
  );
}
