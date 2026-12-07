"use client";

import { useState } from "react";
import { banquet } from "@/lib/content";

export function BanquetPackages() {
  const [type, setType] = useState<"veg" | "nonVeg">("veg");

  return (
    <>
      <div className="v2-banquet-tabs" role="group" aria-label="Banquet menu type">
        <button
          type="button"
          className="v2-banquet-tab"
          aria-pressed={type === "veg"}
          onClick={() => setType("veg")}
        >
          Vegetarian
        </button>
        <button
          type="button"
          className="v2-banquet-tab"
          aria-pressed={type === "nonVeg"}
          onClick={() => setType("nonVeg")}
        >
          Non-vegetarian
        </button>
      </div>

      <div className="v2-banquet-grid">
        {banquet[type].map((item) => (
          <article
            key={item.tier}
            className={`v2-package${item.tier === "Gold" ? " v2-package--featured" : ""}`}
          >
            <p className="v2-package-tier">{item.tier}</p>
            <p className="v2-package-price">
              ₹{item.price} <span>/ plate + tax</span>
            </p>
            <ul className="v2-package-list">
              {item.includes.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </>
  );
}
