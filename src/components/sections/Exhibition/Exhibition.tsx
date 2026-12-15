"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/animations/gsap";
import { drawPaths, revealWords, riseIn, scrubTimeline } from "@/lib/animations/scroll";
import { MQ } from "@/lib/constants/media";
import { getLenis } from "@/lib/store";
import Kicker from "@/components/common/Kicker/Kicker";
import Words from "@/components/common/Words/Words";
import Diagram from "./Diagram";
import { biggerPicture, cite } from "@/data/content";
import { chapter } from "@/data/chapters";
import styles from "./Exhibition.module.css";

const ch = chapter("bigger-picture");
const subjects = biggerPicture.subjects;
const FULL = "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)";
const HIDDEN = "polygon(0% 118%, 100% 100%, 100% 100%, 0% 118%)";
const OPEN = "polygon(0% 0%, 100% -18%, 100% 100%, 0% 100%)";

/**
 * III — The Bigger Picture, hung as an exhibition on an ivory wall.
 * Seven plates from the manuscript. Each plate: a drawn figure (geometry,
 * not illustration), the King James verse, Stephen's reading of it, and —
 * where science is near — a museum placard that keeps established science
 * and the author's interpretation clearly apart.
 *
 * Desktop: the wall holds still and the plates change on a diagonal wipe,
 * with the index tracking along. Touch / no motion: the plates hang one
 * after another.
 */
export default function Exhibition() {
  const root = useRef<HTMLElement>(null);
  const hall = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      revealWords(q(`.${styles.title}`)[0]);
      riseIn(q(`.${styles.intro}`)[0]);

      mm.add(MQ.desktop, () => {
        const plates = q(`.${styles.plate}`);
        const links = q(`.${styles.indexLink}`);
        const n = plates.length;
        const setActive = (i: number) =>
          links.forEach((l, j) => l.toggleAttribute("data-active", j === i));
        setActive(0);

        const tl = scrubTimeline(hall.current!, { scrub: 0.8 });
        tl.eventCallback("onUpdate", () => setActive(Math.min(n - 1, Math.floor(tl.progress() * n * 0.999))));
        plates.forEach((plate, i) => {
          const paths = plate.querySelectorAll("[data-draw]");
          const fades = plate.querySelectorAll("[data-fade]");
          const texts = plate.querySelectorAll("[data-t]");
          gsap.set(paths, { strokeDasharray: 1, strokeDashoffset: 1 });
          if (fades.length) gsap.set(fades, { opacity: 0 });
          if (i > 0) {
            gsap.set(plate, { clipPath: HIDDEN });
            tl.to(plate, { clipPath: OPEN, duration: 0.55, ease: "power2.inOut" }, i - 0.3).set(plate, { clipPath: FULL }, i + 0.25);
          }
          tl.to(paths, { strokeDashoffset: 0, stagger: 0.04, duration: 0.6, ease: "power1.inOut" }, Math.max(0, i - 0.05));
          if (fades.length) tl.to(fades, { opacity: 1, stagger: 0.02, duration: 0.2 }, i + 0.35);
          tl.fromTo(texts, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, stagger: 0.06, duration: 0.3, ease: "power2.out" }, Math.max(0, i - 0.05));
          tl.fromTo(plate.querySelector(`.${styles.numeral}`), { yPercent: 14 }, { yPercent: -14, duration: 1 }, i - 0.3);
        });
        tl.to({}, { duration: 0.4 });
      });

      mm.add(MQ.mobile, () => {
        q(`.${styles.plate}`).forEach((plate) => {
          const svg = plate.querySelector("svg");
          if (svg) {
            const tw = drawPaths(svg, { paused: true });
            const fades = plate.querySelectorAll("[data-fade]");
            if (fades.length) gsap.set(fades, { opacity: 0 });
            ScrollTrigger.create({
              trigger: plate,
              start: "top 75%",
              once: true,
              onEnter: () => {
                tw?.play();
                if (fades.length) gsap.to(fades, { opacity: 1, stagger: 0.03, delay: 0.9 });
              },
            });
          }
          gsap.fromTo(plate.querySelectorAll("[data-t]"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.9, ease: "rise", scrollTrigger: { trigger: plate, start: "top 70%", once: true } });
        });
      });
    },
    { scope: root }
  );

  /** Jump to a plate: scroll to its share of the wall's travel. */
  const toPlate = (i: number) => {
    const el = hall.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    const y = top + (travel * (i + 0.35)) / subjects.length;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(y, { duration: 1.2 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <section id="bigger-picture" ref={root} className={styles.section} data-tone="light" aria-labelledby="bp-title">
      <header className={styles.intro}>
        <Kicker numeral={ch.numeral} tone="light">
          {biggerPicture.label}
        </Kicker>
        <Words as="h2" id="bp-title" className={styles.title} text={biggerPicture.title} accent={["light"]} />
        <figure className={styles.introQuote} data-rise="">
          <blockquote>“{biggerPicture.intro.text}”</blockquote>
          <figcaption className="label">{cite(biggerPicture.intro.source)}</figcaption>
        </figure>
        <p className={styles.note} data-rise="">
          {biggerPicture.note}
        </p>
      </header>

      <div ref={hall} className={styles.hall}>
        <div className={styles.stage}>
          <nav className={styles.index} aria-label="Exhibition plates">
            <p className="label">Plates · {subjects.length}</p>
            <ol>
              {subjects.map((s, i) => (
                <li key={s.id}>
                  <button type="button" className={styles.indexLink} onClick={() => toPlate(i)}>
                    <span className={styles.indexNum}>{s.numeral}</span>
                    {s.title}
                  </button>
                </li>
              ))}
            </ol>
          </nav>

          <div className={styles.plates}>
            {subjects.map((s) => (
              <article key={s.id} className={styles.plate} aria-labelledby={`plate-${s.id}`}>
                <div className={styles.art}>
                  <span className={styles.numeral} aria-hidden="true">
                    {s.numeral}
                  </span>
                  <Diagram kind={s.diagram} className={styles.diagram} />
                  <p className={styles.artCaption}>Fig. {s.numeral} — drawn for this site; not from the manuscript</p>
                </div>

                <div className={styles.text}>
                  <p className={styles.plateLabel} data-t="">
                    Plate {s.numeral}
                  </p>
                  <h3 id={`plate-${s.id}`} className={styles.plateTitle} data-t="">
                    {s.title}
                  </h3>
                  {s.scripture && (
                    <figure className={styles.verse} data-t="">
                      <blockquote>“{s.scripture.text}”</blockquote>
                      <figcaption className="label">{s.scripture.ref} · KJV</figcaption>
                    </figure>
                  )}
                  <figure className={styles.reading} data-t="">
                    <p className={styles.readingLabel}>Stephen’s reading</p>
                    <blockquote>“{s.extract.text}”</blockquote>
                    <figcaption className="label">{cite(s.extract.source)}</figcaption>
                  </figure>
                  {s.context && (
                    <aside className={styles.placard} data-t="" aria-label="Context">
                      <p className={styles.placardHead}>
                        <span>Context</span>
                        <span>Science · interpretation</span>
                      </p>
                      <p>{s.context}</p>
                    </aside>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
