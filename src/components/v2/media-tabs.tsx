"use client";

import { useState } from "react";
import { GalleryView } from "./gallery-view";
import { ReelsGrid } from "./reels-grid";

export function MediaTabs() {
  const [tab, setTab] = useState<"reels" | "gallery">("reels");

  return (
    <>
      <div className="v2-tabs" role="group" aria-label="Media type">
        <button
          type="button"
          className="v2-tab"
          aria-pressed={tab === "reels"}
          onClick={() => setTab("reels")}
        >
          Reels
        </button>
        <button
          type="button"
          className="v2-tab"
          aria-pressed={tab === "gallery"}
          onClick={() => setTab("gallery")}
        >
          Gallery
        </button>
      </div>

      <div className="v2-media-panel" key={tab}>
        {tab === "reels" ? <ReelsGrid /> : <GalleryView />}
      </div>
    </>
  );
}
