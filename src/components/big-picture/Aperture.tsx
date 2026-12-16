"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { scrubTimeline } from "@/lib/animations/scroll";
import { MQ } from "@/lib/constants/media";
import Breadcrumbs, { type Crumb } from "@/components/inner/Breadcrumbs/Breadcrumbs";
import { cite } from "@/data/content";
import { aperture as a } from "@/data/big-picture";
import styles from "./Aperture.module.css";

/**
 * The question, under the whole sky. The page opens on Webb's First Deep
 * Field, where most people would look for GOD. As the reader scrolls, the
 * sky closes to a single point, like an iris or a lens stopping down, and
 * the author's line takes its place: the deeper inward we look, the further
 * outward we can see.
 */
export default function Aperture({ trail }: { trail: Crumb[] }) {
  const root = useRef<HTMLElement>(null);
  const travel = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        // Arrival: the title rises line by line, the sky comes up from black.
        gsap.fromTo(q(`.${styles.line}`), { yPercent: 108 }, { yPercent: 0, duration: 1.4, ease: "rise", stagger: 0.1, delay: 0.15 });
        gsap.fromTo(q(`.${styles.photo}`), { autoAlpha: 0, scale: 1.12 }, { autoAlpha: 1, scale: 1.04, duration: 2.4, ease: "power2.out" });
        gsap.fromTo(q(`.${styles.arrive}`), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1, ease: "rise", stagger: 0.1, delay: 0.7 });

        // Scroll: the aperture stops down to a point; the line appears around it.
        const tl = scrubTimeline(travel.current!, { scrub: 0.9 });
        tl.fromTo(q(`.${styles.sky}`), { clipPath: "circle(78% at 50% 50%)" }, { clipPath: "circle(7.5% at 50% 50%)", duration: 1, ease: "power2.inOut" }, 0)
          .to(q(`.${styles.photo}`), { scale: 1.32, duration: 1, ease: "none" }, 0)
          .to(q(`.${styles.title}`), { autoAlpha: 0, y: -40, duration: 0.35, ease: "power1.in" }, 0.05)
          .to(q(`.${styles.tagline}`), { autoAlpha: 0, duration: 0.25 }, 0.12)
          .to(q(`.${styles.crumbs}`), { autoAlpha: 0, duration: 0.15 }, 0)
          .to(q(`.${styles.credit}`), { autoAlpha: 0, duration: 0.2 }, 0.1)
          .fromTo(q(`.${styles.ring}`), { autoAlpha: 0, scale: 1.6 }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: "power2.out" }, 0.62)
          .fromTo(q(`.${styles.inward}`), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.3 }, 0.78)
          .to({}, { duration: 0.25 });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className={styles.section} data-tone="dark" aria-labelledby="bp-page-title">
      <div ref={travel} className={styles.travel}>
        <div className={styles.stage}>
          <div className={styles.sky}>
            <Image className={styles.photo} src={a.plate.src} alt={a.plate.alt} fill priority sizes="100vw" />
            <span className={styles.veil} aria-hidden="true" />
          </div>
          <span className={styles.ring} aria-hidden="true" />

          <div className={styles.crumbs}>
            <Breadcrumbs trail={trail} />
          </div>

          <div className={styles.title}>
            <p className={`label ${styles.label} ${styles.arrive}`}>{a.label}</p>
            <h1 id="bp-page-title" className={styles.headline}>
              {a.headline.map((l) => (
                <span key={l} className={styles.mask}>
                  <span className={styles.line}>
                    {l.split(" ").map((w, i) => (
                      <span key={w} className={w === "GOD" ? styles.god : undefined}>
                        {i > 0 ? " " : ""}
                        {w}
                      </span>
                    ))}
                  </span>
                </span>
              ))}
            </h1>
          </div>
          <p className={`${styles.tagline} ${styles.arrive}`}>{a.tagline}</p>

          <figure className={styles.inward}>
            <blockquote>“{a.inward.text}”</blockquote>
            <figcaption className="label">Stephen W. Milhouse · {cite(a.inward.source)}</figcaption>
          </figure>

          <p className={`${styles.credit} ${styles.arrive}`}>
            {a.plate.caption} · {a.plate.credit}
          </p>
        </div>
      </div>

      <p className={styles.intro}>{a.intro}</p>
    </section>
  );
}
