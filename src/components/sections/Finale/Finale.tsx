"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/animations/gsap";
import { riseIn, scrubTimeline } from "@/lib/animations/scroll";
import { MQ } from "@/lib/constants/media";
import { scrollToHash } from "@/lib/store";
import Kicker from "@/components/common/Kicker/Kicker";
import Button from "@/components/common/Button/Button";
import OrderButton from "@/components/common/OrderDialog/OrderButton";
import { volumeOne } from "@/data/books";
import { finale } from "@/data/content";
import { chapter } from "@/data/chapters";
import NewsletterForm from "./NewsletterForm";
import styles from "./Finale.module.css";

const ch = chapter("begin");

/**
 * X — Begin. The door.
 * The ivory page is pierced by a 2 : 3 window that frames exactly the cover
 * of Volume 1. Scrolling opens the window until the night it looks into is
 * all there is: the cover settles into a book and the invitation completes —
 * "Explore the Bigger Picture. Start with the Books."
 */
export default function Finale() {
  const root = useRef<HTMLElement>(null);
  const travel = useRef<HTMLDivElement>(null);
  const cover = volumeOne.assets!;

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      riseIn(q(`.${styles.newsletter}`)[0]);
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const night = q(`.${styles.night}`)[0];
        const book = q(`.${styles.cover}`)[0] as HTMLElement;
        // The window: exactly the cover, scaled down to a door in the page.
        // Layout size (offsetWidth) ignores the current scale; the centre of
        // the bounding box does not move when scaling about the centre.
        const door = () => {
          const r = book.getBoundingClientRect();
          const n = night.getBoundingClientRect();
          const w0 = book.offsetWidth || 1;
          const h0 = book.offsetHeight || 1;
          const s = Math.min(window.innerWidth * 0.17, 230) / w0;
          const cx = r.left + r.width / 2 - n.left;
          const cy = r.top + r.height / 2 - n.top;
          const w = w0 * s;
          const h = h0 * s;
          return { s, top: cy - h / 2, left: cx - w / 2, right: n.width - (cx + w / 2), bottom: n.height - (cy + h / 2) };
        };
        let d = door();
        const tl = scrubTimeline(travel.current!, { scrub: 0.8 });
        tl.fromTo(
          night,
          { clipPath: () => `inset(${d.top}px ${d.right}px ${d.bottom}px ${d.left}px)` },
          { clipPath: "inset(0px 0px 0px 0px)", duration: 1, ease: "power2.inOut" },
          0
        )
          .fromTo(book, { scale: () => d.s * 1.04 }, { scale: 1, duration: 1, ease: "power2.inOut" }, 0)
          .to(q(`.${styles.dayLine}`), { yPercent: -60, autoAlpha: 0, duration: 0.5, ease: "power2.in" }, 0.1)
          .to(q(`.${styles.dayHint}`), { autoAlpha: 0, duration: 0.2 }, 0)
          .fromTo(q(`.${styles.line} > span`), { yPercent: 110 }, { yPercent: 0, stagger: 0.15, duration: 0.5, ease: "power3.out" }, 0.7)
          .fromTo(q(`.${styles.paths}`), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.3 }, 1.05)
          .to({}, { duration: 0.35 });

        // The chapter starts on ivory and ends in night: tell the chrome.
        const el = travel.current!;
        let tone = "";
        const announce = () => {
          const next = tl.progress() < 0.42 ? "light" : "dark";
          if (next === tone) return;
          tone = next;
          el.dataset.tone = next;
          window.dispatchEvent(new CustomEvent("swm:tone", { detail: { tone: next } }));
        };
        tl.eventCallback("onUpdate", announce);
        announce();
        const measure = () => (d = door());
        ScrollTrigger.addEventListener("refreshInit", measure);
        return () => ScrollTrigger.removeEventListener("refreshInit", measure);
      });
    },
    { scope: root }
  );

  const go = (hash: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToHash(hash);
  };

  return (
    <section id="begin" ref={root} className={styles.section} aria-labelledby="finale-title">
      <div ref={travel} className={styles.travel} data-tone="dark" data-tone-live="">
        <div className={styles.stage}>
          {/* The ivory day, pierced by the door (motion only). */}
          <div className={styles.day} aria-hidden="true">
            <p className={styles.dayLine}>{finale.title[0]}</p>
            <p className={styles.dayHint}>Step through</p>
          </div>

          {/* The night beyond it. */}
          <div className={styles.night}>
            <div className={styles.glow} aria-hidden="true" />
            <div className={styles.kicker}>
              <Kicker numeral={ch.numeral}>{finale.label}</Kicker>
            </div>
            <h2 id="finale-title" className={styles.title}>
              <span className={styles.line}>
                <span>{finale.title[0]}</span>
              </span>
              <span className={styles.coverWrap}>
                <picture>
                  {cover.frontAvif && <source srcSet={cover.frontAvif} type="image/avif" />}
                  { }
                  <img className={styles.cover} src={cover.front} alt="" width={cover.width} height={cover.height} loading="lazy" decoding="async" />
                </picture>
              </span>
              <span className={`${styles.line} ${styles.accent}`}>
                <span>{finale.title[1]}</span>
              </span>
            </h2>
            <div className={styles.paths}>
              <Button variant="primary" href="#collection" onClick={go("#collection")}>
                Explore the series
              </Button>
              <OrderButton variant="outline" />
              <Button variant="text" href="#stephen" onClick={go("#stephen")}>
                Discover Stephen
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div id="newsletter" className={styles.newsletter} data-tone="dark">
        <div className={styles.newsHead} data-rise="">
          <h3 className={styles.newsTitle}>{finale.newsletterTitle}</h3>
          <p className={styles.newsLede}>{finale.newsletterLede}</p>
        </div>
        <div data-rise="">
          <NewsletterForm />
        </div>
      </div>
    </section>
  );
}
