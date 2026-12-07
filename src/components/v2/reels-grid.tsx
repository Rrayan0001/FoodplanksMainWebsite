"use client";

import Image from "next/image";
import { Play, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { reels } from "@/lib/reels";

export function ReelsGrid() {
  const [active, setActive] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (active !== null && !dialogRef.current?.open) dialogRef.current?.showModal();
  }, [active]);

  return (
    <>
      <div className="v2-reels-grid">
        {reels.map((reel, index) => (
          <button
            key={reel.src}
            type="button"
            className="v2-reel-card"
            onClick={() => setActive(index)}
            aria-label={`Play reel: ${reel.title}`}
          >
            <Image
              src={reel.poster}
              alt=""
              fill
              sizes="(max-width: 760px) 50vw, (max-width: 1100px) 33vw, 25vw"
            />
            <span className="v2-reel-play" aria-hidden="true">
              <span>
                <Play size={18} />
              </span>
            </span>
            <span className="v2-reel-title">{reel.title}</span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="v2-lightbox"
        aria-label="Reel player"
        onClose={() => setActive(null)}
        onCancel={(event) => {
          event.preventDefault();
          dialogRef.current?.close();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
      >
        {active !== null && (
          <div className="v2-lightbox-panel">
            <video
              key={reels[active].src}
              className="v2-video"
              src={reels[active].src}
              poster={reels[active].poster}
              controls
              playsInline
            />
            <div className="v2-lightbox-bar">
              <p className="v2-lightbox-caption">{reels[active].title}</p>
              <div className="v2-lightbox-actions">
                <button
                  type="button"
                  className="v2-icon-btn"
                  onClick={() => dialogRef.current?.close()}
                  aria-label="Close reel"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
