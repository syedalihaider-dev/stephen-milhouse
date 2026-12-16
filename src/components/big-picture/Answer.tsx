"use client";

import { Fragment, useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { riseIn, scrubTimeline } from "@/lib/animations/scroll";
import { MQ } from "@/lib/constants/media";
import Button from "@/components/common/Button/Button";
import { cite } from "@/data/content";
import { volumeOne } from "@/data/books";
import { answer, finalWords } from "@/data/big-picture";
import styles from "./Answer.module.css";

/** "L..O..V..E." → the letters and the dots between them, as he spaces it. */
const loveParts = answer.love.word.match(/[A-Z]|\.+/g) ?? [];

/**
 * The answer. A single point of light climbs a gilt line from the chest to
 * the head, as the author moves the heart, while his three sentences are
 * read one at a time. Then the one word, spelled out as he spells it, and the
 * last line of Volume 10, set in the cover's capitals.
 */
export default function Answer() {
  const root = useRef<HTMLElement>(null);
  const travel = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      riseIn(q(`.${styles.context}`)[0], { stagger: 0.12 });
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, () => {
        const lines = q(`.${styles.line}`);
        const n = lines.length;
        const tl = scrubTimeline(travel.current!, { scrub: 0.8 });
        tl.fromTo(q(`.${styles.point}`), { top: "100%" }, { top: "0%", duration: n, ease: "power1.inOut" }, 0).fromTo(
          q(`.${styles.trail}`),
          { scaleY: 0 },
          { scaleY: 1, duration: n, ease: "power1.inOut" },
          0
        );
        lines.forEach((el, i) => {
          tl.fromTo(el, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: "power2.out" }, i);
          if (i < n - 1) tl.to(el, { autoAlpha: 0.28, duration: 0.3 }, i + 0.75);
        });
        tl.fromTo(q(`.${styles.marks}`), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 0).to({}, { duration: 0.5 });

        // The word, letter by letter.
        gsap.fromTo(
          q(`.${styles.lovePart}`),
          { autoAlpha: 0, y: "0.3em" },
          { autoAlpha: 1, y: 0, duration: 0.9, ease: "rise", stagger: 0.16, scrollTrigger: { trigger: q(`.${styles.love}`)[0], start: "top 70%", once: true } }
        );

        // The last line of the books.
        gsap.fromTo(
          q(`.${styles.finalWord}`),
          { yPercent: 110 },
          { yPercent: 0, duration: 1.3, ease: "rise", stagger: 0.09, scrollTrigger: { trigger: q(`.${styles.final}`)[0], start: "top 70%", once: true } }
        );
        gsap.fromTo(
          q(`.${styles.finalAfter}`),
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 1, ease: "rise", stagger: 0.1, delay: 0.6, scrollTrigger: { trigger: q(`.${styles.final}`)[0], start: "top 70%", once: true } }
        );
      });
    },
    { scope: root }
  );

  return (
    <section id="answer" ref={root} className={styles.section} data-tone="dark" aria-labelledby="answer-title">
      <div ref={travel} className={styles.travel}>
        <div className={styles.stage}>
          <div className={styles.column} aria-hidden="true">
            <span className={`${styles.marks} ${styles.markHead}`}>The head</span>
            <span className={styles.track}>
              <span className={styles.trail} />
              <span className={styles.point} />
            </span>
            <span className={`${styles.marks} ${styles.markChest}`}>The chest</span>
          </div>

          <div className={styles.text}>
            <h2 id="answer-title" className={`label ${styles.label}`}>
              {answer.label}
            </h2>
            <blockquote className={styles.lines}>
              {answer.lines.map((l) => (
                <p key={l.text} className={styles.line}>
                  “{l.text}”
                </p>
              ))}
            </blockquote>
            <p className={`label ${styles.cite}`}>Stephen W. Milhouse · {cite(answer.lines[0].source)}</p>
          </div>
        </div>
      </div>

      <figure className={styles.love}>
        <blockquote>
          <p className={styles.loveBefore}>“{answer.love.before}</p>
          <p className={styles.loveWord}>
            {loveParts.map((p, i) => (
              <span key={i} className={`${styles.lovePart} ${p.startsWith(".") ? styles.loveDots : ""}`}>
                {p}
              </span>
            ))}
          </p>
          <p className={styles.loveAfter}>{answer.love.after}”</p>
        </blockquote>
        <figcaption className="label">{cite(answer.loveSource.source)}</figcaption>
      </figure>

      <div className={styles.context}>
        <figure className={styles.first} data-rise="">
          <p className={`label ${styles.firstLabel}`}>{answer.firstLabel}</p>
          <blockquote>“{answer.first.text}”</blockquote>
          <figcaption className="label">{cite(answer.first.source)}</figcaption>
        </figure>
        <aside className={styles.science} data-rise="" aria-label="Science and interpretation">
          <p className={`label ${styles.scienceLabel}`}>Science · this website</p>
          <p>{answer.context}</p>
        </aside>
      </div>

      <div className={styles.final}>
        <p className={`label ${styles.finalLead}`}>{finalWords.lead}</p>
        <p className={styles.finalLine}>
          {finalWords.line.split(" ").map((w, i, all) => (
            <Fragment key={i}>
              <span className={styles.finalMask}>
                <span className={`${styles.finalWord} ${w === "GOD" ? styles.god : ""}`}>{w}</span>
              </span>
              {i < all.length - 1 ? " " : null}
            </Fragment>
          ))}
        </p>
        <p className={`label ${styles.finalCite} ${styles.finalAfter}`}>The last line of the manuscript · {cite(finalWords.source)}</p>
        <div className={`${styles.ctas} ${styles.finalAfter}`}>
          <Button href={volumeOne.href}>{finalWords.ctaVolume}</Button>
          <Button variant="text" href="/the-series">
            {finalWords.ctaSeries}
          </Button>
        </div>
      </div>
    </section>
  );
}
