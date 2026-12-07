"use client";

import { Plus } from "lucide-react";
import { useId, useState } from "react";
import { faqs } from "@/lib/content";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="v2-faq">
      {faqs.map((item, index) => {
        const expanded = open === index;
        const buttonId = `${baseId}-q-${index}`;
        const panelId = `${baseId}-a-${index}`;
        return (
          <div className="v2-faq-item" key={item.q}>
            <button
              type="button"
              id={buttonId}
              className="v2-faq-q"
              aria-expanded={expanded}
              aria-controls={panelId}
              onClick={() => setOpen(expanded ? null : index)}
            >
              <span>{item.q}</span>
              <span className="v2-faq-icon" aria-hidden="true">
                <Plus size={15} />
              </span>
            </button>
            <div
              className="v2-faq-a"
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!expanded}
            >
              {item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
