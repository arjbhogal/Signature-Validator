"use client";

import { prefersReducedMotion } from "@/lib/gsap";

/** Extra breathing room below the sticky header after scrolling. */
const SCROLL_GAP = 24;
const HIGHLIGHT_MS = 1500;

let clearHighlight: number | undefined;

/**
 * Scrolls a result section into view below the sticky header, then flashes a
 * brief outline on it so the link between summary item and section is obvious.
 * Uses native smooth scrolling — no routing, no hash change.
 */
export function scrollToSection(sectionId: string) {
  const target = document.getElementById(sectionId);
  if (!target) return;

  const header = document.querySelector("header");
  const offset = (header?.offsetHeight ?? 56) + SCROLL_GAP;
  const top = target.getBoundingClientRect().top + window.scrollY - offset;

  window.scrollTo({
    top: Math.max(top, 0),
    behavior: prefersReducedMotion() ? "auto" : "smooth",
  });

  // Restart the flash if another item is clicked while one is still running.
  window.clearTimeout(clearHighlight);
  document
    .querySelectorAll("[data-section-highlight]")
    .forEach((element) => element.removeAttribute("data-section-highlight"));

  // Reflow between removal and re-adding so the CSS animation replays.
  void target.offsetWidth;
  target.setAttribute("data-section-highlight", "");

  clearHighlight = window.setTimeout(() => {
    target.removeAttribute("data-section-highlight");
  }, HIGHLIGHT_MS);
}
