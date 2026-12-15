"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { chapters } from "@/data/chapters";
import { scrollToHash } from "@/lib/store";
import styles from "./ChapterRail.module.css";

/**
 * The page's table of contents, always present (desktop):
 *  - right edge: the ten chapter numerals; the current one is lit, and its
 *    name runs vertically above them (names of the others show on hover).
 *  - bottom left: the locator — the scripture or manuscript reference the
 *    current chapter draws on, like a reel's slate.
 */
export default function ChapterRail() {
  const [active, setActive] = useState(0);
  const [liveTone, setLiveTone] = useState<string | null>(null);

  // A chapter can change tone while it is on screen (the finale's door):
  // it marks itself data-tone-live and announces each change.
  useEffect(() => {
    const read = () => {
      const chapterId = chapters[active]?.id;
      const el = chapterId ? document.getElementById(chapterId)?.querySelector<HTMLElement>("[data-tone-live]") : null;
      setLiveTone(el?.dataset.tone ?? null);
    };
    const id = requestAnimationFrame(read);
    window.addEventListener("swm:tone", read);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("swm:tone", read);
    };
  }, [active]);

  useEffect(() => {
    const els = chapters.map((c) => document.getElementById(c.id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(chapters.findIndex((c) => c.id === e.target.id));
        });
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const current = chapters[Math.max(0, active)];
  const light = (liveTone ?? current.tone) === "light";

  return (
    <div className={[styles.rail, light && styles.light].filter(Boolean).join(" ")}>
      <nav className={styles.index} aria-label="Chapters">
        <p className={styles.now} aria-hidden="true">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={current.id}
              initial={{ y: "40%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "-40%", opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              {current.title}
            </motion.span>
          </AnimatePresence>
        </p>
        <ol>
          {chapters.map((c, i) => (
            <li key={c.id}>
              <a
                href={`#${c.id}`}
                className={i === active ? styles.current : undefined}
                aria-current={i === active ? "true" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToHash(`#${c.id}`);
                }}
              >
                <span className={styles.title}>{c.title}</span>
                <span className={styles.numeral}>{c.numeral}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className={styles.locator} aria-hidden="true">
        <span className={styles.locatorLabel}>Locator</span>
        <span className={styles.locatorValue}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={current.id}
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "-100%", opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              {current.locator}
            </motion.span>
          </AnimatePresence>
        </span>
      </div>
    </div>
  );
}
