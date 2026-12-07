"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const SELECTOR = [
  ".v2-section-head",
  ".v2-center-head",
  ".v2-story-media",
  ".v2-story-copy",
  ".v2-feature-card",
  ".v2-highlight-card",
  ".v2-cuisine-card",
  ".v2-offer-card",
  ".v2-space-card",
  ".v2-reel-card",
  ".v2-fact-card",
  ".v2-location-card",
  ".v2-media-panel",
  ".v2-gallery-item",
  ".v2-seating",
  ".v2-faq-item",
  ".v2-cta-inner > *",
  ".v2-video-frame",
  ".v2-interlude-copy",
  ".v2-showcase-grid",
  ".v2-form",
  ".v2-footer-top",
].join(",");

export function V2Motion() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const elements = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR));
    const counts = new Map<HTMLElement, number>();
    const viewport = window.innerHeight;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 },
    );

    for (const element of elements) {
      if (element.getBoundingClientRect().top < viewport * 0.92) continue;
      const parent = element.parentElement ?? element;
      const index = counts.get(parent) ?? 0;
      counts.set(parent, index + 1);
      element.style.setProperty("--reveal-delay", `${(index % 4) * 80}ms`);
      element.classList.add("v2-will-reveal");
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
