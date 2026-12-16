"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { riseIn } from "@/lib/animations/scroll";
import { MQ } from "@/lib/constants/media";
import { volumeOne } from "@/data/books";
import { cite, featured, insideVolume } from "@/data/content";
import { volumeOnePage } from "@/data/volume-one";
import styles from "./About.module.css";

/**
 * About the book, on paper: the back cover shown flat beside its own text,
 * then the manuscript's title page and its opening invitation.
 */
export default function About() {
  const root = useRef<HTMLElement>(null);
  const assets = volumeOne.assets!;

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      riseIn(root.current!);
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.fromTo(
          q(`.${styles.cover}`)[0],
          { clipPath: "inset(12% 0 12% 0)" },
          { clipPath: "inset(0% 0 0% 0)", ease: "none", scrollTrigger: { trigger: q(`.${styles.cover}`)[0], start: "top 95%", end: "center 55%", scrub: 0.6 } }
        );
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className={styles.section} data-tone="light" aria-labelledby="about-title">
      <figure className={styles.cover}>
        <Image src={assets.back} alt="The back cover of Volume 1, with About the Book and About the Author" width={assets.width} height={assets.height} sizes="(min-width: 992px) 30vw, 80vw" />
        <figcaption className="label">Volume 1, back cover</figcaption>
      </figure>

      <div className={styles.text}>
        <p className={`label ${styles.label}`} data-rise="">
          {volumeOnePage.aboutLabel}
        </p>
        <h2 id="about-title" className={styles.title} data-rise="">
          Genesis, from the first verse to the covenant with Noah
        </h2>
        {featured.description.map((d) => (
          <p key={d.text.slice(0, 24)} className={styles.desc} data-rise="">
            {d.text}
          </p>
        ))}
        <p className={`label ${styles.cite}`} data-rise="">
          {cite(featured.description[0].source)}
        </p>

        <div className={styles.titlePage} data-rise="">
          <p className={`label ${styles.tpLabel}`}>The manuscript’s title page</p>
          <div className={styles.tpSheet}>
            {insideVolume.titlePage.map((line, i) => (
              <p key={line} className={styles[`tp${i}`]}>
                {line}
              </p>
            ))}
          </div>
        </div>

        <figure className={styles.excerpt} data-rise="">
          <blockquote>
            {featured.excerpt.text} <span>{featured.excerpt.close}</span>
          </blockquote>
          <figcaption className="label">{cite(featured.excerpt.source)}</figcaption>
        </figure>
      </div>
    </section>
  );
}
