"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { riseIn } from "@/lib/animations/scroll";
import { MQ } from "@/lib/constants/media";
import BookObject from "@/components/common/BookObject/BookObject";
import Button from "@/components/common/Button/Button";
import OrderButton from "@/components/common/OrderDialog/OrderButton";
import { volumeOne } from "@/data/books";
import { cite, featured } from "@/data/content";
import { seriesPage } from "@/data/series";
import styles from "./LeadVolume.module.css";

/**
 * Volume 1, the way into the series: the real book in the cover's purple and
 * gilt. As the section passes, the book turns slowly toward the reader.
 */
export default function LeadVolume() {
  const root = useRef<HTMLElement>(null);
  const assets = volumeOne.assets!;

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      riseIn(q(`.${styles.text}`)[0]);
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.fromTo(
          q(`.${styles.book}`)[0],
          { "--ry": "-46deg" },
          { "--ry": "-12deg", ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom 40%", scrub: 0.6 } }
        );
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className={styles.section} data-tone="dark" aria-labelledby="lead-title">
      <div className={styles.stage} aria-hidden="true">
        <div className={styles.halo} />
        <BookObject assets={assets} className={styles.book} />
        <div className={styles.plinth} />
      </div>

      <div className={styles.text}>
        <p className="label" data-rise="">
          {seriesPage.leadLabel} · Volume {volumeOne.roman}
        </p>
        <h2 id="lead-title" className={styles.title} data-rise="">
          {volumeOne.title}
          <em>{volumeOne.titleLine}</em>
        </h2>
        <p className={styles.subtitle} data-rise="">
          {volumeOne.subtitle}
          <span className={styles.tag}>Proposed subtitle</span>
        </p>
        <blockquote className={styles.desc} data-rise="">
          <p>{featured.description[0].text}</p>
          <footer className="label">{cite(featured.description[0].source)}</footer>
        </blockquote>
        <div className={styles.ctas} data-rise="">
          <Button variant="primary" href={volumeOne.href}>
            {seriesPage.leadCta}
          </Button>
          <OrderButton variant="text" />
        </div>
      </div>
    </section>
  );
}
