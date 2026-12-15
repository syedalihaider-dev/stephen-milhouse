"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useMotionValueEvent, useTransform } from "framer-motion";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { revealWords, riseIn } from "@/lib/animations/scroll";
import { MQ } from "@/lib/constants/media";
import { scrollToHash } from "@/lib/store";
import Kicker from "@/components/common/Kicker/Kicker";
import Words from "@/components/common/Words/Words";
import BookObject from "@/components/common/BookObject/BookObject";
import Button from "@/components/common/Button/Button";
import OrderButton from "@/components/common/OrderDialog/OrderButton";
import { volumeOne } from "@/data/books";
import { cite, featured } from "@/data/content";
import { chapter } from "@/data/chapters";
import styles from "./Featured.module.css";

const ch = chapter("volume-one");
const REST = 24;

type Face = "front" | "spine" | "back";
const faceOf = (deg: number): Face => {
  const a = ((deg % 360) + 360) % 360;
  if (a > 300 || a < 50) return "front";
  if (a >= 50 && a < 120) return "spine";
  if (a >= 120 && a <= 240) return "back";
  return "front";
};

/**
 * VI — The object. Volume 1 alone on a stage, to be handled: drag (or use
 * the buttons) to turn it and read the back cover. Annotations name what you
 * are looking at. Every fact around it is verified; everything unconfirmed
 * (formats, price, availability) says so.
 */
export default function Featured() {
  const root = useRef<HTMLElement>(null);
  const assets = volumeOne.assets!;
  // Rotation in degrees. Positive turns the spine toward the reader.
  const rot = useMotionValue(REST);
  const ry = useTransform(rot, (v) => `${v}deg`);
  const sheen = useTransform(rot, (v) => Math.round(v));
  const [face, setFace] = useState<Face>("front");
  useMotionValueEvent(rot, "change", (v) => {
    const f = faceOf(v);
    setFace((prev) => (prev === f ? prev : f));
  });

  const turnBy = (deg: number) => animate(rot, rot.get() + deg, { type: "spring", stiffness: 60, damping: 16 });

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      revealWords(q(`.${styles.title}`)[0]);
      riseIn(root.current!);
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        // Entrance: the book arrives with a half turn as the stage comes into view.
        gsap.fromTo(
          q(`.${styles.object}`),
          { y: 120, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 1.6, ease: "rise", scrollTrigger: { trigger: q(`.${styles.stage}`)[0], start: "top 70%", once: true } }
        );
        gsap.fromTo(q(`.${styles.halo}`), { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "center center", scrub: true } });
      });
    },
    { scope: root }
  );

  // Keyboard: arrows turn the book while the stage has focus.
  useEffect(() => {
    const stage = root.current?.querySelector<HTMLElement>(`.${styles.turntable}`);
    if (!stage) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") turnBy(-45);
      if (e.key === "ArrowRight") turnBy(45);
    };
    stage.addEventListener("keydown", onKey);
    return () => stage.removeEventListener("keydown", onKey);
  });

  return (
    <section id="volume-one" ref={root} className={styles.section} data-tone="dark" aria-labelledby="featured-title">
      <div className={styles.inner}>
        <header className={styles.head}>
          <Kicker numeral={ch.numeral}>{featured.label}</Kicker>
          <Words as="h2" id="featured-title" className={styles.title} text={volumeOne.title!} accent={["GOD"]} />
          <p className={styles.titleLine} data-rise="">
            {volumeOne.titleLine}
          </p>
          <p className={styles.subtitle} data-rise="">
            {volumeOne.subtitle}
            <span className={styles.tag}>Proposed subtitle</span>
          </p>
        </header>

        <div className={styles.stage}>
          <div className={styles.halo} aria-hidden="true" />
          <motion.div
            className={styles.turntable}
            tabIndex={0}
            role="group"
            aria-label="Volume 1 — drag, or use the arrow keys, to turn the book"
            onPan={(_, info) => rot.set(rot.get() + info.delta.x * 0.45)}
            onPanEnd={(_, info) => animate(rot, rot.get() + info.velocity.x * 0.08, { type: "spring", stiffness: 40, damping: 14 })}
          >
            <motion.div className={styles.object} style={{ "--ry": ry, "--sheen": sheen } as unknown as React.CSSProperties}>
              <BookObject assets={assets} className={styles.book} alt={`${volumeOne.title}, Volume 1 — the official cover`} />
            </motion.div>
          </motion.div>

          <ul className={styles.notes} aria-hidden="true">
            <li className={`${styles.note} ${styles.noteFront}`} data-on={face === "front" || undefined}>
              <span className={styles.noteLine} />
              <span>Front cover · official artwork</span>
            </li>
            <li className={`${styles.note} ${styles.noteSpine}`} data-on={face === "spine" || undefined}>
              <span className={styles.noteLine} />
              <span>Spine · {volumeOne.titleLine}</span>
            </li>
            <li className={`${styles.note} ${styles.noteBack}`} data-on={face === "back" || undefined}>
              <span className={styles.noteLine} />
              <span>Back cover · about the book &amp; author</span>
            </li>
          </ul>

          <div className={styles.controls}>
            <button type="button" onClick={() => turnBy(-90)} aria-label="Turn the book left">
              ←
            </button>
            <span className="label">Drag to turn</span>
            <button type="button" onClick={() => turnBy(90)} aria-label="Turn the book right">
              →
            </button>
          </div>
        </div>

        <div className={styles.about}>
          {featured.description.map((d) => (
            <p key={d.text.slice(0, 24)} className={styles.desc} data-rise="">
              {d.text}
            </p>
          ))}
          <p className="label" data-rise="">
            {cite(featured.description[0].source)}
          </p>
        </div>

        <aside className={styles.side}>
          <dl className={styles.facts} data-rise="">
            <div>
              <dt>Reads</dt>
              <dd>{volumeOne.scripture}</dd>
            </div>
            <div>
              <dt>Subjects</dt>
              <dd>{featured.themes.join(" · ")}</dd>
            </div>
            <div>
              <dt>Manuscript</dt>
              <dd>
                pp. {volumeOne.manuscriptPages[0]}–{volumeOne.manuscriptPages[1]} of the ten-volume work
              </dd>
            </div>
            <div>
              <dt>Formats</dt>
              <dd>{featured.pendingNote}</dd>
            </div>
          </dl>

          <figure className={styles.excerpt} data-rise="">
            <p className="label">{featured.excerpt.label}</p>
            <blockquote>
              {featured.excerpt.text} <span>{featured.excerpt.close}</span>
            </blockquote>
            <figcaption className="label">{cite(featured.excerpt.source)}</figcaption>
          </figure>

          <div className={styles.ctas} data-rise="">
            <OrderButton variant="primary" />
            <Button variant="text" href="#inside" onClick={(e) => { e.preventDefault(); scrollToHash("#inside"); }}>
              Look inside
            </Button>
          </div>
        </aside>
      </div>
    </section>
  );
}
