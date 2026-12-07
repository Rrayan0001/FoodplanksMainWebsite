"use client";

import Image from "next/image";
import { useState } from "react";
import { seatingAreas } from "@/lib/content";
import { EnquiryButton } from "./enquiry-button";

export function SeatingTabs() {
  const [active, setActive] = useState(0);
  const area = seatingAreas[active];

  return (
    <div className="v2-seating">
      <div>
        <div className="v2-seating-tabs" role="group" aria-label="Seating areas">
          {seatingAreas.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className="v2-seating-tab"
              aria-pressed={active === index}
              onClick={() => setActive(index)}
            >
              {item.title}
            </button>
          ))}
        </div>

        <div className="v2-seating-panel" aria-live="polite">
          <span className="v2-seating-tag">{area.tag}</span>
          <h3 className="v2-seating-title">{area.title}</h3>
          <p className="v2-seating-desc">{area.description}</p>
          <EnquiryButton className="v2-btn v2-btn--peach" seating={area.title}>
            Enquire about this space
          </EnquiryButton>
        </div>
      </div>

      <div className="v2-seating-media">
        <Image
          key={area.id}
          src={area.image}
          alt={area.alt}
          fill
          sizes="(max-width: 900px) 100vw, 50vw"
        />
        <span className="v2-seating-badge">{area.title}</span>
      </div>
    </div>
  );
}
