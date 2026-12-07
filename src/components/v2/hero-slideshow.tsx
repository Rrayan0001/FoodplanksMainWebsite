"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { heroSlides } from "@/lib/content";

const ROTATE_MS = 6000;

export function HeroSlideshow() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setActive((current) => (current + 1) % heroSlides.length);
    }, ROTATE_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <div
      className="v2-hero-slideshow"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="v2-hero-media">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.src}
            className={`v2-hero-slide${index === active ? " is-active" : ""}`}
            aria-hidden={index !== active}
          >
            <Image src={slide.src} alt={slide.alt} fill preload={index === 0} sizes="100vw" />
          </div>
        ))}
      </div>
      {heroSlides.length > 1 && (
        <div className="v2-hero-dots" role="group" aria-label="Hero photos">
          {heroSlides.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              className="v2-hero-dot"
              aria-label={`Show photo: ${slide.alt}`}
              aria-pressed={index === active}
              onClick={() => setActive(index)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
