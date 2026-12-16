"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { revealWords, riseIn } from "@/lib/animations/scroll";
import { MQ } from "@/lib/constants/media";
import Words from "@/components/common/Words/Words";
import Button from "@/components/common/Button/Button";
import { cite } from "@/data/content";
import { volumeOne, volumeOneAssets } from "@/data/books";
import { life } from "@/data/about-stephen";
import styles from "./Manuscript.module.css";

/**
 * Where the life goes: into the book. The back cover of Volume 1, where his
 * biography is printed, turns towards the reader; beside it, the plain facts
 * of the work and the way on to the ten volumes.
 */
export default function Manuscript() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      revealWords(q(`.${styles.title}`)[0]);
      riseIn(q(`.${styles.text}`)[0]);
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.fromTo(
          q(`.${styles.board}`),
          { rotateY: 26, rotateX: 4, y: 40 },
          { rotateY: -8, rotateX: 0, y: -30, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.8 } }
        );
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className={styles.section} data-tone="dark" aria-labelledby="manuscript-title">
      <figure className={styles.cover}>
        <div className={styles.board}>
          <Image
            src={volumeOneAssets.back}
            alt={life.backCover.alt}
            width={1079}
            height={1532}
            sizes="(min-width: 992px) 30vw, (min-width: 576px) 60vw, 80vw"
            className={styles.img}
          />
        </div>
        <figcaption className={`label ${styles.caption}`}>{life.backCover.caption}</figcaption>
      </figure>

      <div className={styles.text}>
        <p className={`label ${styles.label}`} data-rise="">
          {life.label}
        </p>
        <Words as="h2" id="manuscript-title" className={styles.title} text={life.title} accent={["ten", "volumes"]} />
        <p className={styles.body} data-rise="">
          {life.text}
        </p>
        <figure className={styles.quote} data-rise="">
          <blockquote>“{life.conclusion.text}”</blockquote>
          <figcaption className="label">{cite(life.conclusion.source)}</figcaption>
        </figure>
        <div className={styles.ctas} data-rise="">
          <Button href="/the-series">{life.ctaSeries}</Button>
          <Button variant="text" href={volumeOne.href}>
            {life.ctaVolume}
          </Button>
        </div>
      </div>
    </section>
  );
}
