"use client";

import { useRef, type CSSProperties } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { revealWords, riseIn } from "@/lib/animations/scroll";
import { MQ } from "@/lib/constants/media";
import Words from "@/components/common/Words/Words";
import BookObject from "@/components/common/BookObject/BookObject";
import PendingVolume from "@/components/sections/Collection/PendingVolume";
import Breadcrumbs, { type Crumb } from "@/components/inner/Breadcrumbs/Breadcrumbs";
import { books } from "@/data/books";
import { site } from "@/data/site";
import { seriesPage } from "@/data/series";
import styles from "./SeriesHero.module.css";

/**
 * The series, seen whole: ten volumes standing one behind another, Volume 1
 * in front in its real cover, the other nine as plain cloth boards. Scrolling
 * away draws the line of books apart, like walking past them.
 */
export default function SeriesHero({ trail }: { trail: Crumb[] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      revealWords(q(`.${styles.title}`)[0], { start: "top 95%" });
      riseIn(root.current!, { start: "top 95%" });
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.fromTo(
          q(`.${styles.lift}`),
          { autoAlpha: 0, xPercent: 18 },
          { autoAlpha: 1, xPercent: 0, duration: 1.4, ease: "rise", stagger: { each: 0.07, from: "end" }, delay: 0.2 }
        );
        gsap.fromTo(
          q(`.${styles.procession}`)[0],
          { "--spread": 1 },
          { "--spread": 1.45, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 } }
        );
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className={styles.hero} data-tone="dark" aria-labelledby="series-title">
      <div className={styles.text}>
        <Breadcrumbs trail={trail} />
        <p className={`label ${styles.label}`} data-rise="">
          {seriesPage.label} · {books.length} volumes
        </p>
        <h1 id="series-title" className={styles.titleWrap}>
          <Words text={site.series} className={styles.title} accent={["GOD"]} />
        </h1>
        <p className={styles.lede} data-rise="">
          {seriesPage.lede}
        </p>
        <p className={styles.intro} data-rise="">
          {seriesPage.intro}
        </p>
      </div>

      <div className={styles.procession} aria-hidden="true">
        {books.map((b, i) => (
          <div key={b.slug} className={styles.vol} style={{ "--i": i } as CSSProperties}>
            <div className={styles.lift}>
              {b.assets ? <BookObject assets={b.assets} className={styles.book} priority /> : <PendingVolume book={b} className={styles.book} />}
            </div>
          </div>
        ))}
        <div className={styles.floor} />
      </div>
    </section>
  );
}
