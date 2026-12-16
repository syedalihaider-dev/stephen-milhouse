"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { MQ } from "@/lib/constants/media";
import Breadcrumbs, { type Crumb } from "@/components/inner/Breadcrumbs/Breadcrumbs";
import MediaFeature from "./MediaFeature";
import type { MediaItem } from "@/data/media";
import { mediaPage as c } from "@/data/insights-page";
import { scrollToHash } from "@/lib/store";
import styles from "./Screen.module.css";

/**
 * A screening room. The title is set large above a wide 16:9 screen lit by
 * a single beam of projector light. When a genuine featured item exists it
 * plays on the screen; until then the screen says plainly that nothing has
 * been added, with no thumbnail, play button or outlet name to suggest an
 * interview that has not happened.
 */
export default function Screen({ trail, featured }: { trail: Crumb[]; featured: MediaItem | null }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const tl = gsap.timeline({ defaults: { ease: "rise" }, delay: 0.1 });
        tl.fromTo(q(`.${styles.word}`), { yPercent: 110 }, { yPercent: 0, duration: 1.2, stagger: 0.12 })
          .fromTo(q(`.${styles.side}`), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1 }, 0.4)
          .fromTo(q(`.${styles.frame}`), { autoAlpha: 0, scale: 0.94 }, { autoAlpha: 1, scale: 1, duration: 1.6 }, 0.3)
          .fromTo(q(`.${styles.corner}`), { scale: 0 }, { scale: 1, duration: 0.9, stagger: 0.06, ease: "power3.out" }, 0.9)
          .fromTo(q(`.${styles.beam}`), { autoAlpha: 0 }, { autoAlpha: 1, duration: 2.2, ease: "power1.inOut" }, 0.7)
          .fromTo(q(`.${styles.frame} > :not(.${styles.corner})`), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 1 }, 1.2);

        // Leaving the room: the beam dims and the screen settles back.
        gsap
          .timeline({ scrollTrigger: { trigger: q(`.${styles.stage}`)[0], start: "center center", end: "bottom top", scrub: 0.6 } })
          .to(q(`.${styles.beam}`), { autoAlpha: 0.25, ease: "none" }, 0)
          .to(q(`.${styles.frame}`), { scale: 0.95, ease: "none" }, 0);
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className={styles.section} data-tone="dark" aria-labelledby="media-title">
      <div className={styles.head}>
        <Breadcrumbs trail={trail} />
        <h1 id="media-title" className={styles.title}>
          <span className={styles.line}>
            <span className={styles.word}>{c.title[0]}</span>
          </span>
          <span className={`${styles.line} ${styles.lineSub}`}>
            <span className={styles.word}>{c.title[1]}</span>
          </span>
        </h1>
        <p className={styles.side}>{c.screen.line}</p>
      </div>

      <div className={styles.stage}>
        <span className={styles.beam} aria-hidden="true" />
        <div className={styles.frame}>
          {["tl", "tr", "bl", "br"].map((k) => (
            <span key={k} className={`${styles.corner} ${styles[k]}`} aria-hidden="true" />
          ))}
          {featured ? (
            <MediaFeature item={featured} />
          ) : (
            <div className={styles.inside}>
              <p className={styles.label}>{c.screen.label}</p>
              <p className={styles.status}>{c.screen.status}</p>
              <a
                href="#programme"
                className={styles.statusLink}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToHash("#programme");
                }}
              >
                {c.programme.title}
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
