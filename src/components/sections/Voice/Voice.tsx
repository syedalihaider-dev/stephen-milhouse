"use client";

import { Fragment, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useGSAP } from "@/lib/animations/gsap";
import { riseIn } from "@/lib/animations/scroll";
import Kicker from "@/components/common/Kicker/Kicker";
import Marquee from "@/components/common/Marquee/Marquee";
import { authorWords, cite } from "@/data/content";
import { chapter } from "@/data/chapters";
import styles from "./Voice.module.css";

const ch = chapter("words");
const EASE = [0.16, 1, 0.3, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");

/** Larger type for shorter lines, so every quotation fills the frame. */
const sizeOf = (t: string) => (t.length < 50 ? styles.xl : t.length < 90 ? styles.lg : styles.md);

/**
 * VIII — In his words. One quotation at a time, set as large as it will go;
 * words arrive in sequence. Arrows, numbered index, keyboard and swipe.
 * Only exact extracts from the manuscript, each with its source.
 */
export default function Voice() {
  const root = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const n = authorWords.length;
  const quote = authorWords[i];

  const go = (next: number) => setI((next + n) % n);

  useGSAP(() => riseIn(root.current!), { scope: root });

  const words = quote.text.split(" ");

  return (
    <section id="words" ref={root} className={styles.section} data-tone="dark" aria-labelledby="words-title" aria-roledescription="carousel">
      <Marquee items={authorWords.slice(0, 3).map((w) => w.text)} className={styles.marquee} />

      <div
        className={styles.frame}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(i + 1);
          if (e.key === "ArrowLeft") go(i - 1);
        }}
      >
        <div className={styles.top}>
          <Kicker numeral={ch.numeral}>{ch.title}</Kicker>
          <h2 id="words-title" className="sr-only">
            Words from Stephen
          </h2>
          <p className={styles.index} aria-hidden="true">
            <span>{pad(i + 1)}</span>
            <span className={styles.indexOf}>/ {pad(n)}</span>
          </p>
        </div>

        <motion.div
          className={styles.stage}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.18}
          onDragEnd={(_, info) => {
            if (info.offset.x < -60) go(i + 1);
            else if (info.offset.x > 60) go(i - 1);
          }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.figure key={i} className={styles.figure} initial="in" animate="show" exit="out" aria-live="polite">
              <blockquote className={`${styles.quote} ${sizeOf(quote.text)}`}>
                {words.map((w, k) => (
                  <Fragment key={k}>
                  <span className={styles.mask}>
                    <motion.span
                      className={styles.word}
                      variants={{
                        in: { y: "105%" },
                        show: { y: 0, transition: { duration: 0.9, ease: EASE, delay: 0.04 * k } },
                        out: { y: "-105%", transition: { duration: 0.45, ease: [0.76, 0, 0.24, 1], delay: 0.012 * k } },
                      }}
                    >
                      {w}
                    </motion.span>
                  </span>{" "}
                  </Fragment>
                ))}
              </blockquote>
              <motion.figcaption
                className={styles.cite}
                variants={{ in: { opacity: 0 }, show: { opacity: 1, transition: { delay: 0.5, duration: 0.6 } }, out: { opacity: 0, transition: { duration: 0.2 } } }}
              >
                Stephen W. Milhouse · {cite(quote.source)}
              </motion.figcaption>
            </motion.figure>
          </AnimatePresence>
        </motion.div>

        <div className={styles.controls}>
          <button type="button" className={styles.arrow} onClick={() => go(i - 1)} aria-label="Previous quotation">
            <span aria-hidden="true">←</span>
          </button>
          <ol className={styles.dots}>
            {authorWords.map((w, k) => (
              <li key={k}>
                <button type="button" aria-label={`Quotation ${k + 1}`} aria-current={k === i || undefined} onClick={() => go(k)}>
                  <span className={styles.dotBar} />
                </button>
              </li>
            ))}
          </ol>
          <button type="button" className={styles.arrow} onClick={() => go(i + 1)} aria-label="Next quotation">
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
