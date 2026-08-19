"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// `useGSAP` is registered as a plugin so gsap.context cleanup is wired up, and
// ScrollTrigger drives the audit-trail reveal. Registration is idempotent.
gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Reads the user's motion preference. Components skip building timelines
 * entirely when this is true, so nothing animates and nothing stays hidden.
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export { gsap, useGSAP, ScrollTrigger };
