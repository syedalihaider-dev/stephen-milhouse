"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { scrubTimeline } from "@/lib/animations/scroll";
import { MQ } from "@/lib/constants/media";
import Kicker from "@/components/common/Kicker/Kicker";
import { centralQuestion, cite, questions } from "@/data/content";
import { chapter } from "@/data/chapters";
import styles from "./Question.module.css";

const ch = chapter("question");

/** Where each question stands in space when it reaches the reader (vw / svh). */
const PLACES = [
  { x: -10, y: -12, s: "caps" },
  { x: 8, y: 10, s: "italic" },
  { x: -5, y: -4, s: "roman" },
  { x: 9, y: -14, s: "caps" },
  { x: -9, y: 12, s: "italic" },
  { x: 0, y: 0, s: "roman" },
] as const;

/**
 * II — The questions.
 *
 * Stephen's own questions travel out of the dark towards the reader, each
 * standing somewhere new in the space before it passes by. Then the
 * manuscript's answer lights word by word, and the misspelling that names
 * the book — "Mistery" — resolves into the mist of Genesis 2:6.
 */
export default function Question() {
  const root = useRef<HTMLElement>(null);
  const heartWords = centralQuestion.heart.text.split(" ");

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const tl = scrubTimeline(root.current!, { scrub: 0.9 });
        const items = q(`.${styles.q}`);
        const small = () => window.innerWidth < 768;
        // The chapter's own question recedes into the dark first…
        tl.fromTo(q(`.${styles.opener}`), { z: 0, autoAlpha: 1 }, { z: -1800, autoAlpha: 0, duration: 1, ease: "power2.in" }, 0);
        const O = 0.7;
        // …then Stephen's questions travel out of it, one at a time.
        items.forEach((el, i) => {
          const p = PLACES[i % PLACES.length];
          gsap.set(el, {
            xPercent: -50,
            yPercent: -50,
            x: () => (p.x * window.innerWidth * (small() ? 0.25 : 1)) / 100,
            y: () => (p.y * window.innerHeight * (small() ? 0.5 : 1)) / 100,
          });
          const t = O + i * 1.15;
          tl.fromTo(el, { z: -2600, autoAlpha: 0 }, { z: 0, autoAlpha: 1, duration: 1, ease: "power2.out" }, t).to(
            el,
            { z: 1100, autoAlpha: 0, filter: "blur(12px)", duration: 0.45, ease: "power2.in" },
            t + 1.1
          );
        });
        const a = O + items.length * 1.15 + 0.5;
        tl.fromTo(q(`.${styles.counter}`), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.3 }, a - 0.6)
          .fromTo(q(`.${styles.answer}`), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, a)
          .fromTo(q(`.${styles.hw}`), { opacity: 0.14 }, { opacity: 1, stagger: 0.05, duration: 0.2 }, a + 0.1)
          .to(q(`.${styles.answer}`), { autoAlpha: 0, y: -40, duration: 0.4 }, a + 2.6)
          .fromTo(q(`.${styles.mistFrame}`), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, a + 2.9)
          .fromTo(q(`.${styles.mistWord} span`), { yPercent: 100 }, { yPercent: 0, stagger: 0.1, duration: 0.5, ease: "power3.out" }, a + 2.9)
          .fromTo(q(`.${styles.vapour}`), { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.2, ease: "power1.out" }, a + 3.2)
          .to(q(`.${styles.ery}`), { opacity: 0.18, x: "0.08em", duration: 0.6 }, a + 3.4)
          .fromTo(q(`.${styles.mistText}`), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, stagger: 0.15, duration: 0.5 }, a + 3.6)
          .to({}, { duration: 0.6 });

        // Counter follows the questions.
        items.forEach((_, i) => {
          tl.call(() => {
            const c = root.current?.querySelector<HTMLElement>(`.${styles.counterNow}`);
            if (c) c.textContent = String(i + 1).padStart(2, "0");
          }, [], O + i * 1.15 + 0.5);
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="question" ref={root} className={styles.section} data-tone="dark" aria-labelledby="question-title">
      <div className={styles.stage}>
        <div className={styles.head}>
          <Kicker numeral={ch.numeral}>{ch.title}</Kicker>
          <h2 id="question-title" className={styles.title}>
            {centralQuestion.question}
          </h2>
        </div>

        <p className={styles.opener} aria-hidden="true">
          Where does <em>GOD</em> live?
        </p>

        <ol className={styles.tunnel}>
          {questions.map((item, i) => {
            const p = PLACES[i % PLACES.length];
            return (
              <li
                key={item.text}
                className={`${styles.q} ${styles[p.s]}`}
              >
                <p className={styles.qText}>{item.text}</p>
                <p className={styles.qSrc}>{cite(item.source)}</p>
              </li>
            );
          })}
        </ol>

        <p className={styles.counter} aria-hidden="true">
          <span className={styles.counterNow}>01</span> / {String(questions.length).padStart(2, "0")} — questions from the manuscript
        </p>

        <figure className={styles.answer}>
          <p className="label">The manuscript’s answer</p>
          <blockquote className={styles.heart}>
            {heartWords.map((w, i) => (
              <span key={i} className={styles.hw}>
                {w}{" "}
              </span>
            ))}
          </blockquote>
          <figcaption className={styles.cite}>{cite(centralQuestion.heart.source)}</figcaption>
        </figure>

        <div className={styles.mistFrame}>
          <div className={styles.vapour} aria-hidden="true" />
          <p className={styles.mistWord} aria-label="Mistery">
            <span>
              <b>MIST</b>
            </span>
            <span className={styles.ery}>ERY</span>
          </p>
          <div className={styles.mistGrid}>
            <figure className={styles.mistText}>
              <blockquote className={styles.verse}>“{centralQuestion.mist.scripture.text}”</blockquote>
              <figcaption className="label">{centralQuestion.mist.scripture.ref}</figcaption>
            </figure>
            <figure className={styles.mistText}>
              <blockquote className={styles.note}>“{centralQuestion.mist.explanation.text}”</blockquote>
              <figcaption className="label">Stephen W. Milhouse · {cite(centralQuestion.mist.explanation.source)}</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
