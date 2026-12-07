"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type AmbientVideoProps = {
  src: string;
  poster: string;
  alt: string;
};

export function AmbientVideo({ src, poster, alt }: AmbientVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !userPaused.current) {
            void video.play().catch(() => setPlaying(false));
          } else if (!entry.isIntersecting) {
            video.pause();
          }
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  function toggle() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPaused.current = false;
      void video.play().catch(() => {});
    } else {
      userPaused.current = true;
      video.pause();
    }
  }

  return (
    <figure className="v2-video-frame">
      <video
        ref={videoRef}
        className="v2-video"
        src={src}
        poster={poster}
        aria-label={alt}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        className="v2-video-toggle"
        onClick={toggle}
        aria-label={playing ? "Pause ambience video" : "Play ambience video"}
      >
        {playing ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
        <span>{playing ? "Pause" : "Play"}</span>
      </button>
      <figcaption>
        <span aria-hidden="true" /> Inside Food Planks
      </figcaption>
    </figure>
  );
}
