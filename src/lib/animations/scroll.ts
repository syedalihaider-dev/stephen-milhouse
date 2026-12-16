"use client";

import { gsap } from "./gsap";
import { prefersReducedMotion } from "@/lib/constants/media";

/**
 * Reusable scroll choreography. Chapters that tell a story over scroll are
 * built the same way: a tall <section> with a `position: sticky` stage inside
 * (CSS, enabled by html[data-motion="on"]), and one GSAP timeline scrubbed
 * across the section's height. No pin-spacers, no layout jumps, and the same
 * mechanics on desktop and touch.
 */

/** Motion layout flag, written in <head> before first paint. */
export const motionOn = () => typeof document !== "undefined" && document.documentElement.dataset.motion === "on";

type ScrubOptions = { start?: string; end?: string; scrub?: number | boolean };

/** A timeline scrubbed from the moment the stage sticks until it releases. */
export function scrubTimeline(section: Element, { start = "top top", end = "bottom bottom", scrub = 0.7 }: ScrubOptions = {}) {
  return gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger: section, start, end, scrub, invalidateOnRefresh: true },
  });
}

/**
 * Masked word reveal (pairs with the <Words> component): each word rises
 * out of its own clipping line. Plays once on enter.
 */
export function revealWords(root: Element, { start = "top 82%", stagger = 0.035, delay = 0 } = {}) {
  const words = root.querySelectorAll("[data-w]");
  if (!words.length || prefersReducedMotion()) return;
  gsap.fromTo(
    words,
    { yPercent: 110 },
    { yPercent: 0, duration: 1.1, ease: "rise", stagger, delay, scrollTrigger: { trigger: root, start, once: true } }
  );
}

/** Generic fade-rise for blocks marked [data-rise] inside a root. */
export function riseIn(root: Element, { start = "top 85%", stagger = 0.08 } = {}) {
  const items = root.querySelectorAll("[data-rise]");
  if (!items.length || prefersReducedMotion()) return;
  gsap.fromTo(
    items,
    { autoAlpha: 0, y: 28 },
    { autoAlpha: 1, y: 0, duration: 1, ease: "rise", stagger, scrollTrigger: { trigger: root, start, once: true } }
  );
}

/** Draw every [data-draw] path (pathLength=1) inside a root. Returns the tween. */
export function drawPaths(root: Element, vars: gsap.TweenVars = {}) {
  const paths = root.querySelectorAll("[data-draw]");
  if (!paths.length) return null;
  gsap.set(paths, { strokeDasharray: 1, strokeDashoffset: 1 });
  return gsap.to(paths, { strokeDashoffset: 0, duration: 1.6, stagger: 0.1, ease: "power2.inOut", ...vars });
}
