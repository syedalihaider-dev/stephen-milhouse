"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { revealWords, riseIn, scrubTimeline } from "@/lib/animations/scroll";
import { MQ } from "@/lib/constants/media";
import { getLenis } from "@/lib/store";
import Words from "@/components/common/Words/Words";
import { biggerPicture, cite } from "@/data/content";
import styles from "./Exhibition.module.css";

const subjects = biggerPicture.subjects;
const FULL = "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)";
const HIDDEN = "polygon(0% 118%, 100% 100%, 100% 100%, 0% 118%)";
const OPEN = "polygon(0% 0%, 100% -18%, 100% 100%, 0% 100%)";

/**
 * The Bigger Picture, hung as an exhibition on an ivory wall. Each subject
 * from the manuscript is a framed photographic print (NASA image library),
 * its museum label, the King James verse, Stephen's reading of it and, where
 * science is near, a placard that keeps established science and the
 * author's interpretation apart.
 *
 * Desktop: the wall holds still and the prints change on a diagonal wipe,
 * the subject list tracking along. Touch / no motion: one print after another.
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
        const bar = q(`.${styles.progressBar}`)[0];
        const n = plates.length;
        const setActive = (i: number) => links.forEach((l, j) => l.toggleAttribute("data-active", j === i));
        setActive(0);

        const tl = scrubTimeline(hall.current!, { scrub: 0.8 });
        tl.eventCallback("onUpdate", () => {
          setActive(Math.min(n - 1, Math.floor(tl.progress() * n * 0.999)));
          if (bar) gsap.set(bar, { scaleY: tl.progress() });
        });
        plates.forEach((plate, i) => {
          const img = plate.querySelector(`.${styles.photo}`);
          const texts = plate.querySelectorAll("[data-t]");
          if (i > 0) {
            gsap.set(plate, { clipPath: HIDDEN });
            tl.to(plate, { clipPath: OPEN, duration: 0.55, ease: "power2.inOut" }, i - 0.3).set(plate, { clipPath: FULL }, i + 0.25);
          }
          // The print settles as it arrives: a slow, slight zoom out.
          tl.fromTo(img, { scale: 1.12 }, { scale: 1, duration: 1.1, ease: "power1.out" }, Math.max(0, i - 0.3));
          tl.fromTo(texts, { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, stagger: 0.06, duration: 0.3, ease: "power2.out" }, Math.max(0, i - 0.05));
        });
        tl.to({}, { duration: 0.4 });
      });

      mm.add(MQ.mobile, () => {
        q(`.${styles.plate}`).forEach((plate) => {
          gsap.fromTo(
            plate.querySelector(`.${styles.photo}`),
            { scale: 1.1 },
            { scale: 1, duration: 1.6, ease: "rise", scrollTrigger: { trigger: plate, start: "top 80%", once: true } }
          );
          gsap.fromTo(
            plate.querySelectorAll("[data-t]"),
            { autoAlpha: 0, y: 22 },
            { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.9, ease: "rise", scrollTrigger: { trigger: plate, start: "top 65%", once: true } }
          );
        });
      });
    },
    { scope: root }
  );

  /** Jump to a subject: scroll to its share of the wall's travel. */
  const toPlate = (i: number) => {
    const el = hall.current;
    if (!el) return;
    if (!window.matchMedia(MQ.desktop).matches) {
      el.querySelectorAll(`.${styles.plate}`)[i]?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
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
          <nav className={styles.index} aria-label="Subjects in the exhibition">
            <span className={styles.progress} aria-hidden="true">
              <span className={styles.progressBar} />
            </span>
            <ol>
              {subjects.map((s, i) => (
                <li key={s.id}>
                  <button type="button" className={styles.indexLink} onClick={() => toPlate(i)}>
                    {s.title}
                  </button>
                </li>
              ))}
            </ol>
          </nav>

          <div className={styles.plates}>
            {subjects.map((s) => (
              <article key={s.id} className={styles.plate} aria-labelledby={`plate-${s.id}`}>
                <figure className={styles.print}>
                  <div className={styles.mat}>
                    <div className={styles.window}>
                      <Image
                        className={styles.photo}
                        src={s.plate.src}
                        alt={s.plate.alt}
                        fill
                        sizes="(min-width: 992px) 36vw, (min-width: 576px) 70vw, 92vw"
                      />
                    </div>
                  </div>
                  <figcaption className={styles.caption}>
                    <span className={styles.captionText}>{s.plate.caption}</span>
                    <span className={styles.credit}>{s.plate.credit}</span>
                  </figcaption>
                </figure>

                <div className={styles.text}>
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
                      <p className={styles.placardHead}>Context · science and interpretation</p>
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
