"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { useScrollLock } from "./use-scroll-lock";

const SEEN_KEY = "foodplanks-welcome-seen";
const SHOW_MS = 3200;
const EXIT_MS = 550;

/**
 * The Food Planks emblem, traced from the logo artwork: six hand-drawn wavy
 * bands, a thicker orange inner arch, and a small centre mound. Radii,
 * endpoint lengths, stroke weights and colours are sampled from
 * public/images/logo-fp.png (viewBox 200×116 maps the 913×510 emblem), so
 * each band keeps its own irregular wave instead of one shared sine.
 */
type Band = {
  color: string;
  rx: number;
  ry: number;
  baseY: number;
  strokeWidth: number;
  waves: number;
  amp: number;
  phase: number;
};

const CX = 100;
const BANDS: Band[] = [
  { color: "#e7c46f", rx: 96, ry: 91, baseY: 101, strokeWidth: 6.9, waves: 9, amp: 2.9, phase: 0 },
  {
    color: "#f5f3e3",
    rx: 83,
    ry: 79,
    baseY: 102,
    strokeWidth: 6.5,
    waves: 8,
    amp: 2.7,
    phase: 1.3,
  },
  {
    color: "#f8f0cf",
    rx: 70.5,
    ry: 66,
    baseY: 102,
    strokeWidth: 6.5,
    waves: 9,
    amp: 2.5,
    phase: 2.6,
  },
  {
    color: "#efd9ac",
    rx: 58,
    ry: 54,
    baseY: 103,
    strokeWidth: 6.3,
    waves: 8,
    amp: 2.3,
    phase: 0.7,
  },
  {
    color: "#f1dcb2",
    rx: 45.5,
    ry: 41,
    baseY: 104,
    strokeWidth: 6.1,
    waves: 7,
    amp: 2.1,
    phase: 3.4,
  },
  {
    color: "#e9cd8f",
    rx: 33.5,
    ry: 28.5,
    baseY: 108,
    strokeWidth: 5.5,
    waves: 6,
    amp: 1.8,
    phase: 1.9,
  },
];
const INNER_ARCH: Band = {
  color: "#d9a756",
  rx: 19,
  ry: 17.5,
  baseY: 102,
  strokeWidth: 6.9,
  waves: 4,
  amp: 1.1,
  phase: 0.4,
};
const MOUND_COLOR = "#d29e57";

/** One wavy elliptical band, drawn from the left terminal over the apex. */
function bandPath(band: Band) {
  const steps = 120;
  let d = "";
  for (let step = 0; step <= steps; step += 1) {
    const t = step / steps;
    const angle = Math.PI * (1 - t);
    const envelope = 0.8 + 0.35 * Math.abs(Math.cos(angle)) ** 2;
    const wave =
      envelope *
      (band.amp * Math.sin(band.waves * angle + band.phase) +
        band.amp * 0.25 * Math.sin(band.waves * 2.3 * angle + band.phase * 1.7));
    const x = CX + (band.rx + wave) * Math.cos(angle);
    const y = band.baseY - (band.ry + wave * 0.9) * Math.sin(angle);
    d += `${step === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)} `;
  }
  return d.trim();
}

/** Small filled dome at the centre base, drawn after the inner arch. */
function moundPath() {
  const rx = 8;
  const ry = 7.5;
  const baseY = 103;
  const steps = 32;
  let d = "";
  for (let step = 0; step <= steps; step += 1) {
    const angle = Math.PI * (1 - step / steps);
    const x = CX + rx * Math.cos(angle);
    const y = baseY - ry * Math.sin(angle);
    d += `${step === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)} `;
  }
  d += `L${(CX + rx).toFixed(1)} ${baseY} L${(CX - rx).toFixed(1)} ${baseY} Z`;
  return d.trim();
}

/**
 * Premium welcome intro: the emblem bands sketch in one by one from the
 * outside in, the mound pops, the FOOD PLANKS lockup rises, then the veil
 * lifts and the hero entrance begins.
 * Shows once per tab session; skipped entirely for reduced motion.
 * ?welcome=stay forces the show for previews without consuming the session.
 *
 * Visibility is gated by `data-intro` on <html> (set before first paint) so
 * the veil covers the hero from the very first frame on a first visit.
 */
export default function WelcomeOverlay() {
  // Mounted in the root layout outside the page shell (so the inert
  // background never covers the dialog itself); only the home page shows it.
  const pathname = usePathname();
  const isHome = pathname === "/";
  // SSR always includes the dialog; CSS hides it unless data-intro="show".
  const [visible, setVisible] = useState(true);
  const [engaged, setEngaged] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const leftRef = useRef(false);
  const skipRef = useRef<HTMLButtonElement>(null);
  useScrollLock(engaged);

  const dismiss = useCallback(() => {
    if (leftRef.current) return;
    leftRef.current = true;
    // Unpause hero entrance as the veil begins to lift.
    document.documentElement.dataset.introDone = "";
    setLeaving(true);
    window.setTimeout(() => {
      // Rendering null keeps this component mounted, so effect cleanup won't
      // run — restore background interactivity here instead of on unmount.
      document
        .querySelectorAll<HTMLElement>("header, main, footer, .v2-skip-link")
        .forEach((element) => {
          element.inert = false;
        });
      // Preview mode must not consume the once-per-session show.
      const stay = new URLSearchParams(window.location.search).get("welcome") === "stay";
      if (!stay) {
        try {
          sessionStorage.setItem(SEEN_KEY, "1");
        } catch {
          /* private mode: replay next visit */
        }
      }
      setVisible(false);
      setEngaged(false);
    }, EXIT_MS);
  }, []);

  useLayoutEffect(() => {
    if (!isHome) return;
    // Skip when the pre-paint bootstrap decided the intro should not show
    // (already seen, reduced motion, or script defaulted to skip).
    if (document.documentElement.dataset.intro !== "show") {
      const frame = requestAnimationFrame(() => setVisible(false));
      return () => cancelAnimationFrame(frame);
    }
    const stay = new URLSearchParams(window.location.search).get("welcome") === "stay";
    const background = Array.from(
      document.querySelectorAll<HTMLElement>("header, main, footer, .v2-skip-link"),
    );
    const previous = background.map((element) => element.inert);
    background.forEach((element) => {
      element.inert = true;
    });
    // Engage scroll lock after paint so setState stays out of the effect body.
    const engage = requestAnimationFrame(() => setEngaged(true));
    skipRef.current?.focus({ preventScroll: true });
    // Auto-dismiss in production; preview mode stays until Skip/Escape.
    const auto = stay ? 0 : window.setTimeout(dismiss, SHOW_MS);
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        dismiss();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(engage);
      window.clearTimeout(auto);
      background.forEach((element, index) => {
        element.inert = previous[index];
      });
      document.removeEventListener("keydown", onKey);
    };
  }, [dismiss, isHome]);

  if (!visible || !isHome) return null;

  return (
    <div
      className={`welcome ${leaving ? "welcome-leaving" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to Food Planks"
    >
      <div className="welcome-inner">
        <p className="welcome-eyebrow">A WOODEN-THEMED ESCAPE IN YELAHANKA</p>
        <svg className="welcome-doodle" viewBox="0 0 200 116" fill="none" aria-hidden="true">
          {BANDS.map((band, index) => (
            <path
              key={band.color}
              className="welcome-doodle-band"
              pathLength={100}
              stroke={band.color}
              strokeWidth={band.strokeWidth}
              style={{ animationDelay: `${index * 0.16}s` }}
              d={bandPath(band)}
            />
          ))}
          <path
            className="welcome-doodle-band welcome-inner-arch"
            pathLength={100}
            stroke={INNER_ARCH.color}
            strokeWidth={INNER_ARCH.strokeWidth}
            style={{ animationDelay: "0.96s", animationDuration: "0.7s" }}
            d={bandPath(INNER_ARCH)}
          />
          <path className="welcome-mound" d={moundPath()} fill={MOUND_COLOR} />
        </svg>
        <Image
          src="/images/logo-wordmark.png"
          alt="Food Planks"
          width={933}
          height={277}
          priority
          className="welcome-wordmark"
        />
        <div className="welcome-loader" aria-hidden="true">
          <span />
        </div>
        <p className="welcome-hint">SETTING YOUR TABLE</p>
      </div>
      <button ref={skipRef} className="welcome-skip" onClick={dismiss}>
        Skip intro
      </button>
    </div>
  );
}
