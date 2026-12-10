"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { heroSlides } from "@/lib/content";

const ROTATE_MS = 6000;

export function HeroSlideshow() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);

  useEffect(() => {
    if (paused || interacting) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setActive((current) => (current + 1) % heroSlides.length);
    }, ROTATE_MS);
    return () => window.clearInterval(id);
  }, [paused, interacting]);

  return (
    <div
      className="v2-hero-slideshow"
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
      onFocus={() => setInteracting(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false);
      }}
    >
      <div className="v2-hero-media">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.src}
            className={`v2-hero-slide${index === active ? " is-active" : ""}`}
            aria-hidden={index !== active}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              preload={index === 0}
              sizes="100vw"
              style={slide.position ? { objectPosition: slide.position } : undefined}
            />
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
          <button
            type="button"
            className="v2-hero-pause"
            aria-label={paused ? "Resume slideshow" : "Pause slideshow"}
            aria-pressed={paused}
            onClick={() => setPaused((current) => !current)}
          >
            {paused ? (
              <Play size={12} aria-hidden="true" />
            ) : (
              <Pause size={12} aria-hidden="true" />
            )}
          </button>
        </div>
      )}
    </div>
  );
}
