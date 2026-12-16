"use client";

import { useRef } from "react";
import { useGSAP } from "@/lib/animations/gsap";
import { riseIn } from "@/lib/animations/scroll";
import Button from "@/components/common/Button/Button";
import BookObject from "@/components/common/BookObject/BookObject";
import { volumeOne, volumeOneAssets } from "@/data/books";
import { contactPage as c } from "@/data/contact";
import styles from "./ContactClosing.module.css";

/** The close: Volume 1 as an object beside a short invitation into the series. */
export default function ContactClosing() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => riseIn(root.current!), { scope: root });

  return (
    <section ref={root} className={styles.section} data-tone="dark" aria-labelledby="closing-title">
      <div className={styles.book} data-rise="">
        <BookObject assets={volumeOneAssets} alt={`${volumeOne.title}, Volume 1, front cover`} className={styles.object} />
      </div>
      <div className={styles.text}>
        <p className={`label ${styles.label}`} data-rise="">
          {c.closing.label}
        </p>
        <h2 id="closing-title" className={styles.title} data-rise="">
          {c.closing.title}
        </h2>
        <p className={styles.lede} data-rise="">
          {c.closing.text}
        </p>
        <div className={styles.ctas} data-rise="">
          <Button href={c.closing.primary.href}>{c.closing.primary.label}</Button>
          <Button href={c.closing.secondary.href} variant="outline">
            {c.closing.secondary.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
