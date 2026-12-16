"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { MQ } from "@/lib/constants/media";
import { mediaKindOrder, mediaKinds, type MediaItem } from "@/data/media";
import { mediaPage as c } from "@/data/insights-page";
import { formatDate } from "@/lib/insights-format";
import styles from "./Programme.module.css";

/**
 * The programme: one full-width band per kind of media (interviews,
 * podcasts, video, press), like the running order of a broadcast. Each band
 * lists its genuine items with their real dates and outlets, or says
 * "Nothing listed yet". On scroll each band's rule draws across and its
 * name slides in from the margin.
 */
export default function Programme({ items }: { items: MediaItem[] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.fromTo(q(`.${styles.head} > *`), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1, ease: "rise", stagger: 0.1, scrollTrigger: { trigger: root.current, start: "top 80%", once: true } });
        q(`.${styles.band}`).forEach((band) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: band, start: "top 88%", once: true } });
          tl.fromTo(band.querySelector(`.${styles.rule}`), { scaleX: 0 }, { scaleX: 1, duration: 1.3, ease: "power2.inOut" })
            .fromTo(band.querySelector(`.${styles.name}`), { autoAlpha: 0, x: -50 }, { autoAlpha: 1, x: 0, duration: 1.1, ease: "rise" }, 0.15)
            .fromTo(band.querySelectorAll(`.${styles.note}, .${styles.status}, .${styles.item}`), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: "rise", stagger: 0.06 }, 0.35);
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="programme" className={styles.section} data-tone="dark" aria-labelledby="programme-title">
      <header className={styles.head}>
        <p className="label">{c.programme.label}</p>
        <h2 id="programme-title" className={styles.title}>
          {items.length ? c.programme.titleFilled : c.programme.title}
        </h2>
      </header>

      <ol className={styles.bands}>
        {mediaKindOrder.map((kind) => {
          const list = items.filter((m) => m.kind === kind);
          const meta = mediaKinds[kind];
          return (
            <li key={kind} className={styles.band}>
              <span className={styles.rule} aria-hidden="true" />
              <div className={styles.bandHead}>
                <h3 className={styles.name}>{meta.plural}</h3>
                <p className={styles.note}>{meta.note}</p>
                <p className={styles.status}>{list.length ? `${list.length} listed` : c.programme.empty}</p>
              </div>
              {list.length > 0 && (
                <ul className={styles.items}>
                  {list.map((m) => (
                    <li key={m.id} className={styles.item}>
                      <time dateTime={m.date} className={styles.date}>
                        {formatDate(m.date)}
                      </time>
                      <a href={m.url} target="_blank" rel="noopener noreferrer" className={styles.itemLink}>
                        <span className={styles.itemTitle}>{m.title}</span>
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                      <span className={styles.outlet}>
                        {m.outlet}
                        {m.duration && ` · ${m.duration}`}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
