/** Media queries shared by CSS-in-JS decisions and gsap.matchMedia(). */
export const MQ = {
  desktop: "(min-width: 992px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 991.98px) and (prefers-reduced-motion: no-preference)",
  motion: "(prefers-reduced-motion: no-preference)",
  reduced: "(prefers-reduced-motion: reduce)",
} as const;

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia(MQ.reduced).matches;

export const isDesktop = () => typeof window !== "undefined" && window.matchMedia("(min-width: 992px)").matches;

/** WebGL support check (cheap; the context is released immediately). */
export function supportsWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2") ?? c.getContext("webgl");
    if (!gl) return false;
    (gl as WebGLRenderingContext).getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}
