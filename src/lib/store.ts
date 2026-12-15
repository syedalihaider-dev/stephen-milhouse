"use client";

import { useSyncExternalStore } from "react";
import type Lenis from "lenis";

/**
 * Tiny UI store shared by the layout chrome and the homepage sections
 * (no state library needed for four flags).
 */
type UiState = {
  /** Preloader finished (or skipped). */
  introDone: boolean;
  /** The preloader actually played this visit — sections run their entrances. */
  introPlayed: boolean;
  orderOpen: boolean;
  menuOpen: boolean;
};

let state: UiState = { introDone: false, introPlayed: false, orderOpen: false, menuOpen: false };
const listeners = new Set<() => void>();

export const ui = {
  get: () => state,
  set(patch: Partial<UiState>) {
    state = { ...state, ...patch };
    listeners.forEach((l) => l());
  },
  subscribe(l: () => void) {
    listeners.add(l);
    return () => listeners.delete(l);
  },
};

const serverState = state;
export function useUi<T>(select: (s: UiState) => T): T {
  return useSyncExternalStore(
    ui.subscribe,
    () => select(ui.get()),
    () => select(serverState)
  );
}

/* Lenis instance (set by SmoothScroll) so overlays can pause scrolling. */
let lenis: Lenis | null = null;
export const setLenis = (l: Lenis | null) => {
  lenis = l;
};
export const getLenis = () => lenis;

/** Smoothly scroll to a hash target, falling back to native scrolling. */
export function scrollToHash(hash: string) {
  const el = hash === "#top" ? document.body : document.querySelector(hash);
  if (!el) return;
  if (lenis) lenis.scrollTo(el as HTMLElement, { offset: 0, duration: 1.4 });
  else (el as HTMLElement).scrollIntoView({ behavior: "smooth" });
}

/** Pause page scrolling while an overlay is open. */
export function lockScroll(locked: boolean) {
  if (lenis) {
    if (locked) lenis.stop();
    else lenis.start();
  }
  document.documentElement.style.overflow = locked ? "hidden" : "";
}
