"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { MQ } from "@/lib/constants/media";
import Breadcrumbs, { type Crumb } from "@/components/inner/Breadcrumbs/Breadcrumbs";
import { contactPage as c } from "@/data/contact";
import styles from "./ContactHero.module.css";

/**
 * "Write to Stephen": the invitation set large on midnight, beside a seal
 * made from the wordmark itself (the series title and the author's name
 * run around a ring, with the wordmark's gilded "W." at its centre). The
 * ring turns very slowly; with reduced motion it stays still. Below, three
 * short steps say how getting in touch works.
 */
export default function ContactHero({ trail }: { trail: Crumb[] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap
          .timeline({ defaults: { ease: "rise" }, delay: 0.1 })
          .fromTo(q(`.${styles.word}`), { yPercent: 110 }, { yPercent: 0, duration: 1.2, stagger: 0.12 })
          .fromTo(q(`.${styles.label}, .${styles.lede}`), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.1 }, 0.35)
          .fromTo(q(`.${styles.seal}`), { autoAlpha: 0, scale: 0.9, rotate: -30 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: 1.8 }, 0.3)
          .fromTo(q(`.${styles.step}`), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.1 }, 0.8);
        // On scroll the seal drifts up a little slower than the page.
        gsap.to(q(`.${styles.seal}`), { yPercent: -12, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 } });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className={styles.hero} data-tone="dark" aria-labelledby="contact-title">
      <div className={styles.text}>
        <Breadcrumbs trail={trail} />
        <p className={`label ${styles.label}`}>{c.hero.label}</p>
        <h1 id="contact-title" className={styles.title}>
          <span className={styles.line}>
            <span className={styles.word}>{c.hero.title[0]}</span>
          </span>
          <span className={`${styles.line} ${styles.accent}`}>
            <span className={styles.word}>{c.hero.title[1]}</span>
          </span>
        </h1>
        <p className={styles.lede}>{c.hero.lede}</p>
      </div>

      <div className={styles.seal} aria-hidden="true">
        <svg viewBox="0 0 400 400" className={styles.ring}>
          <defs>
            <path id="seal-path" d="M200,200 m-150,0 a150,150 0 1,1 300,0 a150,150 0 1,1 -300,0" />
          </defs>
          <circle cx="200" cy="200" r="182" className={styles.rule} />
          <circle cx="200" cy="200" r="118" className={styles.rule} />
          <text className={styles.ringText}>
            <textPath href="#seal-path" textLength="938" lengthAdjust="spacing">
              {c.hero.seal}
            </textPath>
          </text>
        </svg>
        <span className={styles.initial}>W.</span>
      </div>

      <ol className={styles.steps}>
        {c.how.map((s, i) => (
          <li key={s.title} className={styles.step}>
            <span className={styles.stepNum} aria-hidden="true">
              {["I", "II", "III"][i]}
            </span>
            <h2 className={styles.stepTitle}>{s.title}</h2>
            <p className={styles.stepText}>{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
