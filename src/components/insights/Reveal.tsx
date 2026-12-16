"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@/lib/animations/gsap";
import { riseIn } from "@/lib/animations/scroll";

/**
 * Lets server-rendered content use the site's fade-rise: every [data-rise]
 * inside rises in when the block scrolls into view (skipped with reduced
 * motion). Renders a plain div with the given class.
 */
export default function Reveal({ className, children, start }: { className?: string; children: ReactNode; start?: string }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => riseIn(root.current!, start ? { start } : undefined), { scope: root });
  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
