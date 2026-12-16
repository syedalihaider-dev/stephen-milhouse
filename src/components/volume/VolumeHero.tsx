"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { revealWords, riseIn, scrubTimeline } from "@/lib/animations/scroll";
import { MQ } from "@/lib/constants/media";
import Words from "@/components/common/Words/Words";
import BookObject from "@/components/common/BookObject/BookObject";
import Button from "@/components/common/Button/Button";
import OrderButton from "@/components/common/OrderDialog/OrderButton";
import Breadcrumbs, { type Crumb } from "@/components/inner/Breadcrumbs/Breadcrumbs";
import { volumeOne } from "@/data/books";
import { site } from "@/data/site";
import { faces, volumeOnePage } from "@/data/volume-one";
import styles from "./VolumeHero.module.css";

type Face = (typeof faces)[number]["id"];
const faceAt = (deg: number): Face => (deg < 50 ? "front" : deg < 128 ? "spine" : "back");

/**
 * The book, whole. Scrolling turns Volume 1 from its front cover across the
 * spine to the back cover. Every face is a crop of the official wraparound
 * cover. Without motion the book rests at an angle and the back cover is
 * shown flat in the next section.
 */
export default function VolumeHero({ trail }: { trail: Crumb[] }) {
  const root = useRef<HTMLElement>(null);
  const [face, setFace] = useState<Face>("front");

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      revealWords(q(`.${styles.title}`)[0], { start: "top 95%" });
      riseIn(q(`.${styles.intro}`)[0], { start: "top 95%" });
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const book = q(`.${styles.book}`)[0];
        const state = { ry: 18 };
        const apply = () => {
          gsap.set(book, { "--ry": `${state.ry}deg` });
          const f = faceAt(state.ry);
          setFace((prev) => (prev === f ? prev : f));
        };
        apply();
        gsap.fromTo(q(`.${styles.object}`), { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 1.4, ease: "rise", delay: 0.15 });
        // Front (hold) → spine (hold) → back (hold).
        scrubTimeline(q(`.${styles.turn}`)[0])
          .to(state, { ry: 18, duration: 0.15, onUpdate: apply })
          .to(state, { ry: 82, duration: 0.3, ease: "power1.inOut", onUpdate: apply })
          .to(state, { ry: 82, duration: 0.1, onUpdate: apply })
          .to(state, { ry: 180, duration: 0.3, ease: "power1.inOut", onUpdate: apply })
          .to(state, { ry: 180, duration: 0.15, onUpdate: apply });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className={styles.hero} data-tone="dark" aria-labelledby="volume-title">
      <div className={styles.intro}>
        <Breadcrumbs trail={trail} />
        <p className={`label ${styles.label}`} data-rise="">
          {volumeOnePage.label} · {site.series}
        </p>
        <h1 id="volume-title" className={styles.heading}>
          <Words text={volumeOne.title!} className={styles.title} accent={["GOD"]} />
          <span className={styles.titleLine}>{volumeOne.titleLine}</span>
        </h1>
        <p className={styles.subtitle} data-rise="">
          {volumeOne.subtitle}
          <span className={styles.tag}>Proposed subtitle</span>
        </p>
        <p className={styles.byline} data-rise="">
          {site.author}
        </p>
        <div className={styles.ctas} data-rise="">
          <OrderButton variant="primary" />
          <Button variant="text" href="#inside-volume">
            Inside the manuscript
          </Button>
        </div>
      </div>

      <div className={styles.turn}>
        <div className={styles.stage}>
          <div className={styles.halo} aria-hidden="true" />
          <div className={styles.object}>
            <BookObject assets={volumeOne.assets!} className={styles.book} priority alt={`${volumeOne.title}, Volume 1: the official cover`} />
          </div>
          <ol className={styles.faces} aria-label="The parts of the cover">
            {faces.map((f) => (
              <li key={f.id} data-on={face === f.id || undefined}>
                <span className={styles.faceLabel}>{f.label}</span>
                <span className={styles.faceText}>{f.text}</span>
              </li>
            ))}
          </ol>
          <p className={styles.hint} aria-hidden="true">
            Scroll to turn the book
          </p>
        </div>
      </div>
    </section>
  );
}
