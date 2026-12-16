"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "@/lib/animations/gsap";
import { lockScroll, ui } from "@/lib/store";
import { prefersReducedMotion } from "@/lib/constants/media";
import styles from "./Opening.module.css";

const SEEN_KEY = "swm-intro-seen";
const WORDS = ["Where", "does", "GOD", "live?"];

/**
 * The opening — a film-title cut, about 2.4 seconds:
 * four words cut on the beat ("Where / does / GOD / live?"), the question
 * mark's point collapses into a single light, the light draws the horizon,
 * and the horizon opens like a shutter onto the hero.
 *
 * Once per session (sessionStorage + inline head script), skippable with a
 * click or Esc, never shown under reduced motion. It belongs to the
 * homepage: arriving on an inner page skips it.
 */
export default function Opening() {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);
  const onHome = usePathname() === "/";

  useEffect(() => {
    const el = root.current;
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {}

    if (!el || seen || !onHome || prefersReducedMotion()) {
      ui.set({ introDone: true, introPlayed: false });
      const id = requestAnimationFrame(() => setGone(true));
      return () => cancelAnimationFrame(id);
    }

    lockScroll(true);
    const q = gsap.utils.selector(el);
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {}
      lockScroll(false);
      ui.set({ introDone: true, introPlayed: true });
    };

    const ctx = gsap.context(() => {
      const words = q(`.${styles.word}`);
      const tl = gsap.timeline({ onComplete: () => setGone(true) });
      // Cuts: each word holds for one beat, the next replaces it.
      words.forEach((w, i) => {
        tl.set(w, { autoAlpha: 1 }, 0.25 + i * 0.32);
        if (i < words.length - 1) tl.set(w, { autoAlpha: 0 }, 0.25 + (i + 1) * 0.32);
      });
      const end = 0.25 + words.length * 0.32;
      tl.to(words[words.length - 1], { autoAlpha: 0, scale: 0.96, duration: 0.25, ease: "power2.in" }, end)
        // The point of light, then the horizon it draws.
        .fromTo(q(`.${styles.point}`), { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.3, ease: "power2.out" }, end + 0.05)
        .to(q(`.${styles.point}`), { scaleX: 60, scaleY: 0.18, duration: 0.55, ease: "veil" }, end + 0.35)
        .add(finish, end + 0.75)
        // The shutter opens along the horizon.
        .to(q(`.${styles.upper}`), { yPercent: -100, duration: 1.1, ease: "veil" }, end + 0.75)
        .to(q(`.${styles.lower}`), { yPercent: 100, duration: 1.1, ease: "veil" }, end + 0.75)
        .to(q(`.${styles.point}`), { autoAlpha: 0, duration: 0.5 }, end + 1)
        .to(q(`.${styles.skip}`), { autoAlpha: 0, duration: 0.3 }, end);

      const skip = () => {
        tl.progress(1);
        finish();
      };
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && skip();
      window.addEventListener("keydown", onKey);
      el.addEventListener("click", skip, { once: true });
      return () => window.removeEventListener("keydown", onKey);
    }, el);

    return () => {
      ctx.revert();
      if (!finished) lockScroll(false);
    };
    // Mount-only: the opening plays once, on the page it was loaded on.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (gone || !onHome) return null;

  return (
    <div ref={root} className={styles.opening} aria-hidden="true" data-opening="">
      <div className={`${styles.half} ${styles.upper}`} />
      <div className={`${styles.half} ${styles.lower}`} />
      <div className={styles.stage}>
        {WORDS.map((w) => (
          <span key={w} className={`${styles.word} ${w === "GOD" ? styles.god : ""}`}>
            {w}
          </span>
        ))}
        <span className={styles.point} />
      </div>
      <span className={styles.skip}>Click to skip</span>
    </div>
  );
}
