"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { riseIn } from "@/lib/animations/scroll";
import { MQ } from "@/lib/constants/media";
import { cite } from "@/data/content";
import { perspective as p } from "@/data/about-stephen";
import styles from "./Perspective.module.css";

/**
 * How he reads. His own sentence, "a logical and spiritual mind", is set as
 * two hands of type that begin apart (inscriptional capitals for logic, the
 * gilt italic for spirit) and close into one line as the reader arrives.
 * Below it, four convictions in his words.
 */
export default function Perspective() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      riseIn(q(`.${styles.tenets}`)[0], { stagger: 0.1 });
      riseIn(q(`.${styles.we}`)[0]);
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const st = { trigger: q(`.${styles.headline}`)[0], start: "top 92%", end: "center 45%", scrub: 0.8 };
        gsap.fromTo(q(`.${styles.logical}`), { xPercent: -38 }, { xPercent: 0, ease: "power1.out", scrollTrigger: st });
        gsap.fromTo(q(`.${styles.spiritual}`), { xPercent: 38 }, { xPercent: 0, ease: "power1.out", scrollTrigger: st });
        gsap.fromTo(q(`.${styles.hinge}`), { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: st });
        gsap.fromTo(q(`.${styles.quiet}`), { autoAlpha: 0 }, { autoAlpha: 1, ease: "none", scrollTrigger: st });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className={styles.section} data-tone="dark" aria-labelledby="perspective-title">
      <p className={`label ${styles.label}`}>{p.label}</p>

      <figure className={styles.head}>
        <blockquote>
          <h2 id="perspective-title" className={styles.headline}>
            <span className={styles.quiet}>I am a man of a</span>{" "}
            <span className={styles.pair}>
              <span className={styles.logical}>logical</span>
              <span className={styles.hinge} aria-hidden="true" />
              <span className={styles.spiritual}>
                <span className={styles.quiet}>and</span> spiritual
              </span>
            </span>{" "}
            <span className={styles.quiet}>mind.</span>
          </h2>
        </blockquote>
        <figcaption className={`label ${styles.cite}`}>Stephen W. Milhouse · {cite(p.headline.source)}</figcaption>
      </figure>

      <ul className={styles.tenets}>
        {p.tenets.map((t, i) => (
          <li key={t.title} className={styles.tenet} data-rise="">
            <p className={styles.tenetHead}>
              <span className={styles.tenetNum} aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="label">{t.title}</span>
            </p>
            <blockquote className={styles.tenetQuote}>
              <p>“{t.extract.text}”</p>
            </blockquote>
            <p className={`label ${styles.tenetCite}`}>{cite(t.extract.source)}</p>
          </li>
        ))}
      </ul>

      <aside className={styles.we} aria-label="Why he writes “we”">
        <p className={styles.weMark} aria-hidden="true">
          <span>Spirit</span>
          <span>Body</span>
          <span>Soul</span>
        </p>
        <p className={styles.weText}>{p.weNote}</p>
      </aside>
    </section>
  );
}
