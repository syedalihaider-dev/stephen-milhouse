"use client";

import { useRef } from "react";
import { useGSAP } from "@/lib/animations/gsap";
import { riseIn } from "@/lib/animations/scroll";
import { cite } from "@/data/content";
import { passages, volumeOnePage } from "@/data/volume-one";
import styles from "./Passages.module.css";

/** Three short passages from the Volume 1 manuscript, exactly as written. */
export default function Passages() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => riseIn(root.current!, { stagger: 0.12 }), { scope: root });

  return (
    <section ref={root} className={styles.section} data-tone="dark" aria-labelledby="passages-title">
      <h2 id="passages-title" className={`label ${styles.label}`}>
        {volumeOnePage.passagesLabel}
      </h2>
      <ul className={styles.list}>
        {passages.map((p) => (
          <li key={p.text.slice(0, 24)} data-rise="">
            <figure className={styles.figure}>
              <blockquote className={styles.quote}>
                <p>“{p.text}”</p>
              </blockquote>
              <figcaption className={`label ${styles.cite}`}>{cite(p.source)}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
