"use client";

/**
 * The only place GSAP plugins are registered. Import gsap / ScrollTrigger /
 * useGSAP from here so registration always happens before first use.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, CustomEase, useGSAP);

  // House eases: one for big, deliberate type and curtains; one for masked reveals.
  CustomEase.create("veil", "0.76,0,0.24,1");
  CustomEase.create("rise", "0.16,1,0.3,1");

  gsap.defaults({ ease: "power2.out", duration: 0.8 });
  ScrollTrigger.config({ ignoreMobileResize: true });
  // Transform pinning avoids the layout shift a position:fixed swap reports.
  ScrollTrigger.defaults({ pinType: "transform" });
}

export { gsap, ScrollTrigger, useGSAP };
