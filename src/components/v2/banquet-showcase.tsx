"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import { useRef, useState, type CSSProperties } from "react";
import { banquet, type BanquetPackage } from "@/lib/content";
import { restaurant } from "@/lib/restaurant";

type Filter = "all" | "veg" | "nonVeg";

type ShowcaseItem = BanquetPackage & {
  key: string;
  type: "veg" | "nonVeg";
  menuLabel: string;
};

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All menus" },
  { id: "veg", label: "Vegetarian" },
  { id: "nonVeg", label: "Non-vegetarian" },
];

const FEATURED = ["veg-Silver", "nonVeg-Gold", "veg-Platinum"];

const items: ShowcaseItem[] = (["veg", "nonVeg"] as const).flatMap((type) =>
  banquet[type].map((item) => ({
    ...item,
    key: `${type}-${item.tier}`,
    type,
    menuLabel: type === "veg" ? "Vegetarian" : "Non-vegetarian",
  })),
);

export function BanquetShowcase({ variant = "page" }: { variant?: "page" | "home" }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [active, setActive] = useState<ShowcaseItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visible =
    variant === "home"
      ? FEATURED.map((key) => items.find((item) => item.key === key)).filter(
          (item): item is ShowcaseItem => Boolean(item),
        )
      : items.filter((item) => filter === "all" || item.type === filter);

  function open(item: ShowcaseItem) {
    setActive(item);
    dialogRef.current?.showModal();
  }

  function close() {
    dialogRef.current?.close();
  }

  return (
    <div className="v2-showcase">
      {variant === "page" ? (
        <div className="v2-showcase-filters" role="group" aria-label="Filter banquet menus">
          {FILTERS.map((option) => (
            <button
              key={option.id}
              type="button"
              className="v2-showcase-filter"
              aria-pressed={filter === option.id}
              onClick={() => setFilter(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>
      ) : null}

      <div className="v2-showcase-grid" key={variant === "home" ? "home" : filter}>
        {visible.map((item, index) => (
          <article
            key={item.key}
            className="v2-showcase-card"
            style={{ "--i": index } as CSSProperties}
          >
            <button
              type="button"
              className="v2-showcase-photo"
              onClick={() => open(item)}
              aria-label={`Open the ${item.tier} ${item.menuLabel.toLowerCase()} banquet summary`}
            >
              <Image
                src={item.image}
                alt=""
                fill
                sizes="(max-width: 760px) 100vw, (max-width: 1020px) 50vw, 33vw"
                style={item.position ? { objectPosition: item.position } : undefined}
              />
              <span className="v2-showcase-tier">{item.tier}</span>
            </button>

            <div className="v2-showcase-body">
              <p className="v2-showcase-kicker">{item.menuLabel} banquet</p>
              <h3 className="v2-showcase-title">{item.tier}</h3>
              <p className="v2-showcase-text">{item.blurb}</p>

              <dl className="v2-showcase-stats">
                <div>
                  <dt>Price</dt>
                  <dd>
                    ₹{item.price} <span>/ plate + tax</span>
                  </dd>
                </div>
                <div>
                  <dt>Inclusions</dt>
                  <dd>{item.includes.length}</dd>
                </div>
                <div>
                  <dt>Menu</dt>
                  <dd>{item.menuLabel}</dd>
                </div>
              </dl>

              <div className="v2-showcase-tags">
                <span>{item.type === "veg" ? "veg" : "non-veg"}</span>
                <span>{item.tier.toLowerCase()}</span>
              </div>

              <button type="button" className="v2-showcase-more" onClick={() => open(item)}>
                View menu <ArrowUpRight size={14} aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {variant === "home" ? (
        <div className="v2-showcase-foot">
          <Link href="/banquet" className="v2-link-arrow">
            All banquet menus <ArrowUpRight size={16} />
          </Link>
        </div>
      ) : null}

      <dialog
        ref={dialogRef}
        className="v2-dialog v2-showcase-dialog"
        aria-labelledby="banquet-dialog-title"
        onClose={() => setActive(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) close();
        }}
      >
        {active ? (
          <div className="v2-dialog-panel">
            <div className="v2-dialog-head">
              <div>
                <p className="v2-dialog-kicker">
                  {active.menuLabel} banquet · {active.tier}
                </p>
                <h2 id="banquet-dialog-title" className="v2-dialog-title">
                  {active.tier} <em>banquet</em>
                </h2>
              </div>
              <button
                type="button"
                className="v2-dialog-close"
                onClick={close}
                aria-label="Close banquet summary"
              >
                <X size={18} />
              </button>
            </div>

            <p className="v2-showcase-dialog-price">
              ₹{active.price} <span>per plate, plus taxes</span>
            </p>
            <p className="v2-dialog-intro">{active.blurb}</p>

            <ul className="v2-showcase-includes">
              {active.includes.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>

            <p className="v2-dialog-intro">
              Prices are per plate plus applicable taxes. Inclusions can be customised from the
              choice lists when you book.
            </p>

            <div className="v2-showcase-dialog-actions">
              <a className="v2-btn v2-btn--peach" href={restaurant.contactUrl}>
                Call to plan <ArrowUpRight size={16} />
              </a>
              <Link className="v2-btn v2-btn--outline" href="/menu#banquet" onClick={close}>
                See the banquet menu
              </Link>
            </div>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
