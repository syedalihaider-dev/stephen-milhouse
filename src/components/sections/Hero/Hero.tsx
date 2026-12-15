"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { heroBook } from "@/lib/animations/heroBook";
import { scrubTimeline } from "@/lib/animations/scroll";
import { MQ, supportsWebGL } from "@/lib/constants/media";
import { useUi, scrollToHash } from "@/lib/store";
import BookObject from "@/components/common/BookObject/BookObject";
import OrderButton from "@/components/common/OrderDialog/OrderButton";
import Button from "@/components/common/Button/Button";
import { volumeOne, totalVolumes } from "@/data/books";
import { hero } from "@/data/content";
import { site } from "@/data/site";
import styles from "./Hero.module.css";

const HeroBookScene = dynamic(() => import("@/components/three/HeroBookScene"), { ssr: false });

/** Resting turn: a little spine shows, the light rakes across the gilt title. */
const REST_Y = 0.3;

/**
 * I — "Not where you think."
 *
 * The headline is set so large that the real Volume 1 must stand in front of
 * it — directly over the word GOD. You read the title around the book.
 * Scroll: the line pulls apart, the book turns to its back cover and sinks,
 * GOD is displaced out of its line, and the answer takes the stage:
 * "And it's not where you think."
 *
 * WebGL (desktop, motion, WebGL available) renders the book with real light
 * and dust; everywhere else the CSS book follows the very same pose.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const cssBook = useRef<HTMLDivElement>(null);
  const introDone = useUi((s) => s.introDone);
  const introPlayed = useUi((s) => s.introPlayed);
  const [webgl, setWebgl] = useState(false);
  const [webglReady, setWebglReady] = useState(false);
  const assets = volumeOne.assets!;

  useEffect(() => {
    const mq = window.matchMedia(MQ.desktop);
    const decide = () => setWebgl(mq.matches && supportsWebGL());
    decide();
    mq.addEventListener("change", decide);
    return () => mq.removeEventListener("change", decide);
  }, []);

  const onReady = useCallback(() => setWebglReady(true), []);

  // The CSS book mirrors the shared pose every frame while it is the renderer.
  useEffect(() => {
    if (webglReady) return;
    const el = cssBook.current;
    if (!el) return;
    const apply = () => {
      const p = heroBook;
      el.style.setProperty("--ry", `${p.rotY + p.turn}rad`);
      el.style.setProperty("--rx", `${-p.rotX}rad`);
      el.style.setProperty("--rz", `${-p.rotZ}rad`);
      el.style.setProperty("--sheen", String(Math.round((p.rotY + p.turn) * 30)));
      el.style.opacity = String(p.presence);
      el.style.transform = `translate3d(0, ${-p.y * 100}%, 0) scale(${p.scale * (0.9 + 0.1 * p.presence)})`;
    };
    apply();
    gsap.ticker.add(apply);
    return () => gsap.ticker.remove(apply);
  }, [webglReady]);

  // Scroll: the displacement.
  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        Object.assign(heroBook, { rotY: REST_Y, rotX: 0.05, rotZ: -0.02, y: 0, scale: 1 });
        const tl = scrubTimeline(root.current!, { scrub: 0.8 });
        tl.to(q(`.${styles.fade}`), { autoAlpha: 0, y: -16, duration: 0.18 }, 0)
          .to(q(`.${styles.l1}`), { xPercent: -40, autoAlpha: 0, duration: 0.5, ease: "power2.in" }, 0.04)
          .to(q(`.${styles.l3}`), { xPercent: 40, autoAlpha: 0, duration: 0.5, ease: "power2.in" }, 0.04)
          .to(heroBook, { rotY: Math.PI - 0.35, rotX: 0.12, duration: 0.55, ease: "power1.inOut" }, 0.02)
          .to(heroBook, { y: -0.55, scale: 0.8, presence: 0, duration: 0.4, ease: "power2.in" }, 0.5)
          // GOD leaves its line — displaced upward and out of reach.
          .to(q(`.${styles.god}`), { yPercent: -95, scale: 0.42, letterSpacing: "0.32em", autoAlpha: 0.0, duration: 0.6, ease: "power2.inOut" }, 0.28)
          .fromTo(q(`.${styles.answer}`), { autoAlpha: 0, scale: 0.92 }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: "power2.out" }, 0.6)
          .to(q(`.${styles.atmos}`), { opacity: 0.35, duration: 0.6 }, 0.3);
        return () => Object.assign(heroBook, { rotY: REST_Y, rotX: 0.05, y: 0, scale: 1, presence: 1 });
      });
    },
    { scope: root }
  );

  // Entrance, after the opening (shorter when the opening did not play).
  useEffect(() => {
    if (!introDone || !window.matchMedia(MQ.motion).matches) return;
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el);
    const k = introPlayed ? 1 : 0.6;
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "rise" } })
        .fromTo(heroBook, { presence: 0, turn: 1.4 }, { presence: 1, turn: 0, duration: 2.2 * k, ease: "veil" }, 0)
        .fromTo(q("[data-w]"), { yPercent: 110 }, { yPercent: 0, duration: 1.3 * k, stagger: 0.07 }, 0.15)
        .fromTo(q(`.${styles.godInner}`), { autoAlpha: 0, filter: "blur(18px)", letterSpacing: "0.2em" }, { autoAlpha: 1, filter: "blur(0px)", letterSpacing: "-0.02em", duration: 1.8 * k, ease: "power3.out" }, 0.1)
        .fromTo(q("[data-in]"), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 1 * k, stagger: 0.08 }, 0.8 * k);
    }, el);
    return () => ctx.revert();
  }, [introDone, introPlayed]);

  return (
    <section id="top" ref={root} className={styles.hero} data-tone="dark" aria-labelledby="hero-title">
      <div className={styles.stage}>
        <div className={styles.atmos} aria-hidden="true" />

        <h1 id="hero-title" className={styles.title}>
          <span className={styles.l1}>
            <span className={styles.mask}>
              <span data-w="">I&nbsp;Know</span>
            </span>{" "}
            <span className={styles.mask}>
              <span data-w="">Where</span>
            </span>
          </span>{" "}
          <span className={styles.god}>
            <span className={styles.godInner}>GOD</span>
          </span>{" "}
          <span className={styles.l3}>
            <span className={styles.mask}>
              <span data-w="">Lives</span>
            </span>
          </span>
        </h1>

        <div className={styles.object}>
          {webgl && <HeroBookScene assets={assets} onReady={onReady} />}
          {!webglReady && (
            <div ref={cssBook} className={styles.cssBook}>
              <BookObject assets={assets} priority alt={`${volumeOne.title} — ${volumeOne.titleLine}, Volume 1 cover`} />
            </div>
          )}
        </div>

        <p className={`${styles.byline} ${styles.fade}`} data-in="">
          <span>A literary project in {totalVolumes} volumes</span>
          <span className={styles.bylineRule} aria-hidden="true" />
          <span>by {site.author}</span>
        </p>

        <div className={`${styles.foot} ${styles.fade}`}>
          <p className={styles.tagline} data-in="">
            {hero.tagline}
          </p>
          <div className={styles.ctas} data-in="">
            <OrderButton variant="primary" />
            <Button variant="outline" href="#collection" onClick={(e) => { e.preventDefault(); scrollToHash("#collection"); }}>
              Explore the series
            </Button>
            <Button variant="text" href="#stephen" onClick={(e) => { e.preventDefault(); scrollToHash("#stephen"); }}>
              Discover Stephen
            </Button>
          </div>
        </div>

        <p className={styles.answer} aria-hidden="true">
          And it’s <em>not</em> where
          <br />
          you think.
        </p>
      </div>
    </section>
  );
}
