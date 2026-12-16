"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/animations/gsap";
import { revealWords, riseIn, scrubTimeline } from "@/lib/animations/scroll";
import { MQ } from "@/lib/constants/media";
import Words from "@/components/common/Words/Words";
import { cite, stephen } from "@/data/content";
import styles from "./Stephen.module.css";

/**
 * The author. No portrait has been supplied, so none is invented.
 *  1. The name, set in the cover's inscriptional capitals, over Chicago at
 *     night seen from orbit (NASA): the city he was raised in, and the
 *     heavens his books read.
 *  2. The lives he has lived, in his own words, rolling past like credits.
 *  3. The 6 × 9 — the dimensions of the cell where, in his words, the
 *     revelation came (and, not by accident, the trim of a book), drawn as
 *     an architect would; his testimony is written inside it.
 *  4. Thirty-eight years on the road, and the record of the work.
 */
export default function Stephen() {
  const root = useRef<HTMLElement>(null);
  const cell = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      riseIn(root.current!);
      q(`.${styles.wordsReveal}`).forEach((el) => revealWords(el));
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        // 1. The city drifts slowly behind the name; the name drifts apart as it passes.
        gsap.fromTo(q(`.${styles.cityImg}`), { yPercent: -6, scale: 1.08 }, { yPercent: 6, scale: 1.02, ease: "none", scrollTrigger: { trigger: q(`.${styles.intro}`)[0], start: "top bottom", end: "bottom top", scrub: true } });
        gsap.fromTo(q(`.${styles.first}`), { xPercent: 4 }, { xPercent: -6, ease: "none", scrollTrigger: { trigger: q(`.${styles.name}`)[0], start: "top bottom", end: "bottom top", scrub: true } });
        gsap.fromTo(q(`.${styles.last}`), { xPercent: -4 }, { xPercent: 6, ease: "none", scrollTrigger: { trigger: q(`.${styles.name}`)[0], start: "top bottom", end: "bottom top", scrub: true } });

        // 2. Credits: the role at the centre line is lit.
        q(`.${styles.role}`).forEach((el) => {
          ScrollTrigger.create({
            trigger: el,
            start: "top 55%",
            end: "bottom 45%",
            onToggle: (self) => el.toggleAttribute("data-lit", self.isActive),
          });
        });

        // 3. The cell is drawn, then written in.
        const tl = scrubTimeline(cell.current!, { scrub: 0.8 });
        const paths = q(`.${styles.cellSvg} [data-draw]`);
        gsap.set(paths, { strokeDasharray: 1, strokeDashoffset: 1 });
        tl.to(paths, { strokeDashoffset: 0, stagger: 0.08, duration: 1, ease: "power1.inOut" }, 0)
          .fromTo(q(`.${styles.dim}`), { autoAlpha: 0 }, { autoAlpha: 1, stagger: 0.1, duration: 0.3 }, 0.6)
          .fromTo(q(`.${styles.cellLine}`), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, stagger: 0.12, duration: 0.4 }, 1.1)
          .fromTo(q(`.${styles.cellCite}`), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 2.2)
          .to({}, { duration: 0.6 });
      });
    },
    { scope: root }
  );

  // Split the testimony into readable lines at its own commas/ellipsis.
  const testimony = stephen.testimony.text.split(/(?<=…)\s|(?<=GOD)\s(?=and)/);

  return (
    <section id="stephen" ref={root} className={styles.section} data-tone="dark" aria-labelledby="stephen-title">
      {/* 1 — The name, over the city */}
      <div className={styles.intro}>
        <figure className={styles.city}>
          <div className={styles.cityFrame}>
            <Image
              className={styles.cityImg}
              src="/images/stephen/chicago-night.webp"
              alt=""
              fill
              sizes="100vw"
            />
          </div>
          <figcaption className={styles.cityCaption}>Chicago at night, from the International Space Station · NASA</figcaption>
        </figure>
        <header className={styles.opening}>
          <h2 id="stephen-title" className={styles.name}>
            <span className={styles.first}>Stephen</span>
            <span className={styles.middle}>W.</span>
            <span className={styles.last}>Milhouse</span>
          </h2>
          <p className={styles.facts} data-rise="">
            <span>{stephen.born}</span>
            <span className={styles.factRule} aria-hidden="true" />
            <span>{stephen.raised}</span>
          </p>
        </header>

        <div className={styles.beats}>
          {stephen.beats.map((b) => (
            <article key={b.title} className={styles.beat} data-rise="">
              <h3 className={styles.beatTitle}>{b.title}</h3>
              <p>{b.text}</p>
            </article>
          ))}
          <p className={`label ${styles.source}`} data-rise="">
            {cite(stephen.bioSource)}
          </p>
        </div>
      </div>

      {/* 2 — Credits */}
      <div className={styles.credits}>
        <p className={styles.lead} data-rise="">
          {stephen.sidesLead}
        </p>
        <ol className={styles.roles}>
          {stephen.sides.map((s) => (
            <li key={s} className={styles.role}>
              <span className={styles.roleName}>{s}</span>
            </li>
          ))}
        </ol>
        <Words as="p" className={`${styles.calling} ${styles.wordsReveal}`} text={stephen.calling} accent={["calling"]} />
      </div>

      {/* 3 — The 6 × 9 */}
      <div ref={cell} className={styles.cellTravel}>
        <div className={styles.cellStage}>
          <figure className={styles.cell}>
            <svg className={styles.cellSvg} viewBox="0 0 200 300" fill="none" preserveAspectRatio="none" aria-hidden="true">
              <rect x="1" y="1" width="198" height="298" stroke="currentColor" strokeWidth="1.2" vectorEffect="non-scaling-stroke" pathLength={1} data-draw="" />
            </svg>
            <span className={`${styles.dim} ${styles.dimW}`} aria-hidden="true">
              <i />6 ft<i />
            </span>
            <span className={`${styles.dim} ${styles.dimH}`} aria-hidden="true">
              <i />9 ft<i />
            </span>
            <blockquote className={styles.cellText}>
              {testimony.map((line) => (
                <span key={line} className={styles.cellLine}>
                  {line}{" "}
                </span>
              ))}
            </blockquote>
            <figcaption className={`label ${styles.cellCite}`}>Stephen W. Milhouse · {cite(stephen.testimony.source)}</figcaption>
          </figure>
        </div>
      </div>

      {/* 4 — The road */}
      <div className={styles.road}>
        <figure className={styles.years}>
          <Words as="blockquote" className={`${styles.yearsText} ${styles.wordsReveal}`} text={`“${stephen.years.text}”`} accent={["thirty-eight"]} />
          <figcaption className="label" data-rise="">
            {cite(stephen.years.source)}
          </figcaption>
        </figure>

        <figure className={styles.journey} data-rise="">
          <blockquote>“{stephen.journey.text}”</blockquote>
          <figcaption className="label">{cite(stephen.journey.source)}</figcaption>
        </figure>

        <ol className={styles.history} aria-label="The history of the work">
          {stephen.history.map((h) => (
            <li key={h.year} className={styles.event} data-rise="">
              <span className={styles.eventYear}>{h.year}</span>
              <span className={styles.eventDot} aria-hidden="true" />
              <span className={styles.eventText}>{h.text}</span>
              {!h.confirmed && <span className={styles.pending}>Date awaiting confirmation</span>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
