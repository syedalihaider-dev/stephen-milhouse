/**
 * Shared pose of the hero book. GSAP timelines tween these numbers; the WebGL
 * book (three/HeroBookScene) or the CSS book reads them every frame, so both
 * renderers follow exactly the same choreography.
 */
export const heroBook = {
  /** Radians. Positive = turned so the spine (left edge) faces the viewer. */
  rotY: 0.38,
  rotX: 0.05,
  rotZ: -0.02,
  /** Fraction of the stage height. */
  y: 0,
  scale: 1,
  /** 0 → 1 as the book arrives. */
  presence: 1,
  /**
   * Extra turn (radians) owned by the entrance animation only, so the
   * entrance and the scroll timeline never fight over `rotY`.
   */
  turn: 0,
};

export type HeroBookPose = typeof heroBook;

/** Live pointer, normalised to -1…1 (updated by SmoothScroll). */
export const pointer = { x: 0, y: 0 };
