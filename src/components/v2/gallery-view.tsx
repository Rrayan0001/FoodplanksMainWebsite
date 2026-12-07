"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { v2Gallery } from "@/lib/content";

const filters = ["All", "Food", "Spaces", "Drinks"] as const;

export function GalleryView() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [selected, setSelected] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const items = filter === "All" ? v2Gallery : v2Gallery.filter((item) => item.category === filter);

  useEffect(() => {
    if (selected !== null && !dialogRef.current?.open) dialogRef.current?.showModal();
  }, [selected]);

  function move(step: number) {
    setSelected((current) =>
      current === null ? null : (current + step + v2Gallery.length) % v2Gallery.length,
    );
  }

  return (
    <>
      <div className="v2-filter" role="group" aria-label="Filter photos">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            className="v2-filter-btn"
            aria-pressed={filter === item}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="v2-gallery-grid">
        {items.map((item) => (
          <button
            key={item.src}
            type="button"
            className="v2-gallery-item"
            onClick={() => setSelected(v2Gallery.indexOf(item))}
            aria-label={`Open photo: ${item.title}`}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 760px) 50vw, (max-width: 1100px) 33vw, 25vw"
            />
            <span className="v2-gallery-tag">{item.category}</span>
            <span className="v2-gallery-caption">{item.title}</span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="v2-lightbox"
        aria-label="Photo viewer"
        onClose={() => setSelected(null)}
        onCancel={(event) => {
          event.preventDefault();
          dialogRef.current?.close();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            move(1);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            move(-1);
          }
        }}
      >
        {selected !== null && (
          <div className="v2-lightbox-panel">
            <div className="v2-lightbox-media">
              <Image
                key={v2Gallery[selected].src}
                src={v2Gallery[selected].src}
                alt={v2Gallery[selected].alt}
                fill
                sizes="(max-width: 1100px) 100vw, 1040px"
              />
            </div>
            <div className="v2-lightbox-bar">
              <div aria-live="polite">
                <p className="v2-lightbox-caption">{v2Gallery[selected].title}</p>
                <span className="v2-lightbox-count">
                  {v2Gallery[selected].category} · {selected + 1} / {v2Gallery.length}
                </span>
              </div>
              <div className="v2-lightbox-actions">
                <button
                  type="button"
                  className="v2-icon-btn"
                  onClick={() => move(-1)}
                  aria-label="Previous photo"
                >
                  <ArrowLeft size={18} />
                </button>
                <button
                  type="button"
                  className="v2-icon-btn"
                  onClick={() => move(1)}
                  aria-label="Next photo"
                >
                  <ArrowRight size={18} />
                </button>
                <button
                  type="button"
                  className="v2-icon-btn"
                  onClick={() => dialogRef.current?.close()}
                  aria-label="Close photo viewer"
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
