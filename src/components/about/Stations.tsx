"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { revealWords, riseIn, scrubTimeline } from "@/lib/animations/scroll";
import { MQ } from "@/lib/constants/media";
import Words from "@/components/common/Words/Words";
import { cite, type Source } from "@/data/content";
import { stations, stationsCopy as copy } from "@/data/about-stephen";
import styles from "./Stations.module.css";

const sources = (s: Source | Source[]) => (Array.isArray(s) ? s : [s]).map(cite).join(" · ");

/**
 * His life as he tells it, station by station. On desktop the page holds
 * still and the stations pass along a gilt line, like a road seen from a
 * train; each is lit as it reaches the reading position. Elsewhere it is a
 * plain list down a ruled margin.
 */
export default function Stations() {
  const root = useRef<HTMLElement>(null);
  const travel = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      revealWords(q(`.${styles.title}`)[0]);
      riseIn(q(`.${styles.head}`)[0]);
      riseIn(q(`.${styles.sides}`)[0]);

      const mm = gsap.matchMedia();
      mm.add(MQ.desktop, () => {
        const stage = q(`.${styles.stage}`)[0] as HTMLElement;
        const track = q(`.${styles.track}`)[0] as HTMLElement;
        const items = q(`.${styles.station}`);
        const n = items.length;
        const distance = () => Math.max(0, track.scrollWidth - stage.clientWidth);

        const tl = scrubTimeline(travel.current!, { scrub: 0.9 });
        tl.to(track, { x: () => -distance(), duration: 1 }, 0).fromTo(q(`.${styles.railFill}`), { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0);
        tl.eventCallback("onUpdate", () => {
          const lit = Math.min(n - 1, Math.floor(tl.progress() * n * 0.999));
          items.forEach((el, i) => el.toggleAttribute("data-lit", i <= lit));
        });
        items[0]?.toggleAttribute("data-lit", true);
        return () => items.forEach((el) => el.removeAttribute("data-lit"));
      });

      mm.add(MQ.mobile, () => {
        q(`.${styles.station}`).forEach((el) =>
          gsap.fromTo(el, { autoAlpha: 0, x: -16 }, { autoAlpha: 1, x: 0, duration: 0.9, ease: "rise", scrollTrigger: { trigger: el, start: "top 85%", once: true } })
        );
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className={styles.section} data-tone="dark" aria-labelledby="stations-title">
      <div ref={travel} className={styles.travel}>
        <div className={styles.stage}>
          <header className={styles.head}>
            <p className={`label ${styles.label}`} data-rise="">
              {copy.label}
            </p>
            <Words as="h2" id="stations-title" className={styles.title} text={copy.title} accent={["stations"]} />
            <p className={styles.lede} data-rise="">
              {copy.lede}
            </p>
          </header>
          <span className={styles.rail} aria-hidden="true">
            <span className={styles.railFill} />
          </span>
          <ol className={styles.track}>
            {stations.map((s) => (
              <li key={s.id} className={styles.station}>
                <span className={styles.dot} aria-hidden="true" />
                <p className={styles.when}>{s.when}</p>
                <h3 className={styles.stationTitle}>{s.title}</h3>
                {s.text && <p className={styles.summary}>{s.text}</p>}
                {s.extract && (
                  <blockquote className={styles.extract}>
                    <p>“{s.extract.text}”</p>
                  </blockquote>
                )}
                <p className={`label ${styles.cite}`}>{sources(s.source)}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className={styles.sides}>
        <p className={styles.sidesLead} data-rise="">
          {copy.sidesLead}
        </p>
        <ul className={styles.sidesList} data-rise="">
          {copy.sides.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <p className={`label ${styles.sidesSource}`} data-rise="">
          {cite(copy.sidesSource)}
        </p>
      </div>
    </section>
  );
}
