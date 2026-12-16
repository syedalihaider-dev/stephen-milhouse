"use client";

import { useRef } from "react";
import { useGSAP } from "@/lib/animations/gsap";
import { riseIn } from "@/lib/animations/scroll";
import { cite } from "@/data/content";
import { scienceAndScripture as s } from "@/data/volume-one";
import styles from "./Reading.module.css";

/**
 * Scripture and science, kept apart: the author's own note on the left,
 * the site's editorial note on the right, each labelled for what it is.
 */
export default function Reading() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => riseIn(root.current!), { scope: root });

  return (
    <section ref={root} className={styles.section} data-tone="light" aria-labelledby="reading-title">
      <header className={styles.head}>
        <p className={`label ${styles.label}`} data-rise="">
          {s.label}
        </p>
        <h2 id="reading-title" className={styles.title} data-rise="">
          {s.title}
        </h2>
      </header>

      <div className={styles.cols}>
        <article className={styles.col} data-rise="">
          <p className={`label ${styles.colLabel}`}>In the manuscript · the author</p>
          <blockquote className={styles.quote}>
            <p>“{s.author.text}”</p>
          </blockquote>
          <p className={`label ${styles.cite}`}>{cite(s.author.source)}</p>
          <figure className={styles.verse}>
            <blockquote>
              <p>{s.verse.text}</p>
            </blockquote>
            <figcaption className="label">{s.verse.ref}</figcaption>
          </figure>
        </article>

        <aside className={`${styles.col} ${styles.editorial}`} data-rise="" aria-label="Editorial note">
          <p className={`label ${styles.colLabel}`}>Editorial note · this website</p>
          {s.editorial.map((p) => (
            <p key={p.slice(0, 20)} className={styles.edText}>
              {p}
            </p>
          ))}
        </aside>
      </div>
    </section>
  );
}
