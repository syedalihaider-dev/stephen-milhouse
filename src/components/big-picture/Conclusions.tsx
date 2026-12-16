"use client";

import { Fragment, useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { riseIn } from "@/lib/animations/scroll";
import { MQ } from "@/lib/constants/media";
import { cite } from "@/data/content";
import { conclusions as c } from "@/data/big-picture";
import { scrollToHash } from "@/lib/store";
import styles from "./Conclusions.module.css";

/**
 * The author's own summary of the ten volumes, from the close of Volume 10,
 * set as a ledger with his numbering. Where items are left out, the gap is
 * shown rather than closed up. Number 13 is the hinge of the page: it points
 * down to the answer.
 */
export default function Conclusions() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      riseIn(q(`.${styles.head}`)[0]);
      riseIn(q(`.${styles.foot}`)[0]);
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        q(`.${styles.row}`).forEach((row) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: "top 88%", once: true } });
          tl.fromTo(row.querySelector(`.${styles.rule}`), { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: "power2.inOut" })
            .fromTo(row.querySelector(`.${styles.num}`), { autoAlpha: 0, x: -24 }, { autoAlpha: 1, x: 0, duration: 0.9, ease: "rise" }, 0.15)
            .fromTo(row.querySelector(`.${styles.item}`), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: "rise" }, 0.25);
        });
      });
    },
    { scope: root }
  );

  const items = c.items;

  return (
    <section ref={root} className={styles.section} data-tone="dark" aria-labelledby="conclusions-title">
      <header className={styles.head}>
        <p className={`label ${styles.label}`} data-rise="">
          {c.label}
        </p>
        <h2 id="conclusions-title" className={styles.title} data-rise="">
          “{c.title}”
        </h2>
        <figure className={styles.lead} data-rise="">
          <blockquote>“{c.lead.text}”</blockquote>
          <figcaption className="label">{cite(c.lead.source)}</figcaption>
        </figure>
      </header>

      <ol className={styles.ledger}>
        {items.map((it, i) => {
          const gap = i > 0 && it.n - items[i - 1].n > 1;
          const hinge = it.n === 13;
          return (
            <Fragment key={it.n}>
              {gap && (
                <li className={`${styles.row} ${styles.gapRow}`} aria-label={`Items ${items[i - 1].n + 1} to ${it.n - 1} are not shown`}>
                  <span className={styles.rule} aria-hidden="true" />
                  <span className={styles.num} aria-hidden="true">
                    {items[i - 1].n + 1}–{it.n - 1}
                  </span>
                  <span className={styles.item} aria-hidden="true">
                    …
                  </span>
                </li>
              )}
              <li className={`${styles.row} ${hinge ? styles.hinge : ""}`} value={it.n}>
                <span className={styles.rule} aria-hidden="true" />
                <span className={styles.num} aria-hidden="true">
                  {it.n}
                </span>
                <span className={styles.item}>
                  {it.text}
                  {hinge && (
                    <a
                      href="#answer"
                      className={styles.toAnswer}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToHash("#answer");
                      }}
                    >
                      The answer the books give
                    </a>
                  )}
                </span>
              </li>
            </Fragment>
          );
        })}
      </ol>

      <div className={styles.foot}>
        <p className={`label ${styles.source}`} data-rise="">
          {cite(c.source)}
        </p>
        <p className={styles.note} data-rise="">
          {c.note}
        </p>
      </div>
    </section>
  );
}
