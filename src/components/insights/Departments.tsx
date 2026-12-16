"use client";

import { useRef } from "react";
import { useGSAP } from "@/lib/animations/gsap";
import { riseIn } from "@/lib/animations/scroll";
import { categories, categoryOrder, type ArticleCategory } from "@/data/articles";
import { insightsPage as c } from "@/data/insights-page";
import styles from "./Departments.module.css";

/**
 * The four departments of the journal, like a contents page: what each will
 * carry, and how many pieces it holds today, stated plainly ("No entries
 * yet" until something is published).
 */
export default function Departments({ counts }: { counts: Record<ArticleCategory, number> }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => riseIn(root.current!, { stagger: 0.1 }), { scope: root });

  return (
    <section ref={root} className={styles.section} data-tone="light" aria-labelledby="departments-title">
      <header className={styles.head}>
        <p className={styles.label} data-rise="">
          {c.departments.label}
        </p>
        <h2 id="departments-title" className={styles.title} data-rise="">
          {c.departments.title}
        </h2>
      </header>
      <ol className={styles.list}>
        {categoryOrder.map((key) => {
          const n = counts[key];
          return (
            <li key={key} className={styles.item} data-rise="">
              <h3 className={styles.name}>{categories[key].plural}</h3>
              <p className={styles.note}>{categories[key].note}</p>
              <p className={styles.count}>{n ? `${n} ${n === 1 ? "piece" : "pieces"}` : "No entries yet"}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
