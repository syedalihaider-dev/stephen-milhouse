"use client";

import { useRef } from "react";
import { useGSAP } from "@/lib/animations/gsap";
import { revealWords } from "@/lib/animations/scroll";
import Words from "@/components/common/Words/Words";
import { cite, type Extract } from "@/data/content";
import styles from "./Closing.module.css";

/** One passage from the manuscript on paper, revealed word by word. */
export default function Closing({ label, extract }: { label: string; extract: Extract }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => revealWords(root.current!, { start: "top 70%", stagger: 0.025 }), { scope: root });

  return (
    <section ref={root} className={styles.section} data-tone="light" aria-label={label}>
      <figure className={styles.figure}>
        <p className={`label ${styles.label}`}>{label}</p>
        <blockquote className={styles.quote}>
          <Words as="p" text={`“${extract.text}”`} />
        </blockquote>
        <figcaption className={`label ${styles.cite}`}>{cite(extract.source)}</figcaption>
      </figure>
    </section>
  );
}
