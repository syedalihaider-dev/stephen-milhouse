"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import styles from "./ReadingProgress.module.css";

/**
 * A hairline of gilt across the top of the window that fills as the article
 * is read. It follows the scroll position, so it also works with reduced
 * motion (nothing animates on its own).
 */
export default function ReadingProgress({ target }: { target: string }) {
  const bar = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = document.getElementById(target);
    if (!el || !bar.current) return;
    gsap.fromTo(
      bar.current,
      { scaleX: 0 },
      { scaleX: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 40%", end: "bottom 80%", scrub: true } }
    );
  });

  return (
    <div className={styles.track} aria-hidden="true">
      <div ref={bar} className={styles.bar} />
    </div>
  );
}
