"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { drawPaths, riseIn } from "@/lib/animations/scroll";
import { MQ } from "@/lib/constants/media";
import Breadcrumbs, { type Crumb } from "@/components/inner/Breadcrumbs/Breadcrumbs";
import { cite } from "@/data/content";
import { aboutPage, portrait } from "@/data/about-stephen";
import styles from "./Portrait.module.css";

/** Split the Disclosure into the lines it falls into when read aloud. */
const selfLines = portrait.self.text.split(/(?<=[:,.])\s/);

/**
 * A portrait without a photograph. No picture of the author has been
 * supplied, so the frame on the gallery wall holds the way he describes
 * himself in the first pages of Volume 1, under a single light. The frame
 * is the book's 6 × 9.
 */
export default function Portrait({ trail }: { trail: Crumb[] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const tl = gsap.timeline({ delay: 0.15 });
        tl.fromTo(q(`.${styles.nameLine}`), { yPercent: 105 }, { yPercent: 0, duration: 1.3, ease: "rise", stagger: 0.12 })
          .fromTo(q(`.${styles.light}`), { autoAlpha: 0, scaleY: 0.6 }, { autoAlpha: 1, scaleY: 1, duration: 1.8, ease: "power2.out" }, 0.1)
          .add(drawPaths(root.current!, { duration: 1.8, ease: "power2.inOut" }) ?? [], 0.3)
          .fromTo(q(`.${styles.selfLine}`), { autoAlpha: 0, y: 16, filter: "blur(6px)" }, { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 1.1, ease: "rise", stagger: 0.14 }, 0.9)
          .fromTo(q(`.${styles.plaque}`), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, 1.8);

        // Leaving: the portrait rises a little slower than the page; the light dims.
        gsap.to(q(`.${styles.frameWrap}`), { yPercent: -10, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
        gsap.to(q(`.${styles.light}`), { autoAlpha: 0.25, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
      });
      riseIn(root.current!, { start: "top 95%" });
    },
    { scope: root }
  );

  return (
    <section ref={root} className={styles.hero} data-tone="dark" aria-labelledby="about-title">
      <div className={styles.text}>
        <Breadcrumbs trail={trail} />
        <p className={`label ${styles.label}`} data-rise="">
          {aboutPage.label}
        </p>
        <h1 id="about-title" className={styles.name}>
          {portrait.name.map((n, i) => (
            <span key={n} className={styles.nameMask}>
              <span className={`${styles.nameLine} ${i === 1 ? styles.nameLast : ""}`}>{n}</span>
            </span>
          ))}
        </h1>
        <ul className={styles.facts} data-rise="">
          {portrait.facts.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <p className={`label ${styles.factsSource}`} data-rise="">
          {cite(portrait.factsSource)}
        </p>
        <p className={styles.lede} data-rise="">
          {portrait.lede}
        </p>
      </div>

      <div className={styles.frameWrap}>
        <span className={styles.light} aria-hidden="true" />
        <figure className={styles.frame}>
          <svg className={styles.frameSvg} viewBox="0 0 200 300" preserveAspectRatio="none" fill="none" aria-hidden="true">
            <rect x="1" y="1" width="198" height="298" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" pathLength={1} data-draw="" />
            <rect x="9" y="9" width="182" height="282" stroke="currentColor" strokeWidth="0.6" vectorEffect="non-scaling-stroke" pathLength={1} data-draw="" />
          </svg>
          <blockquote className={styles.self}>
            {selfLines.map((l) => (
              <span key={l} className={styles.selfLine}>
                {l}{" "}
              </span>
            ))}
          </blockquote>
          <figcaption className={styles.plaque}>
            <span className={styles.plaqueTitle}>{portrait.frameLabel}</span>
            <span className="label">{cite(portrait.self.source)}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
