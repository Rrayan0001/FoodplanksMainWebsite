"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { useScrollLock } from "./use-scroll-lock";

const SEEN_KEY = "foodplanks-welcome-seen";
const SHOW_MS = 2600;
const EXIT_MS = 550;

/** Outer → inner stroke colors; the solid core is rendered separately. */
const archColors = ["#e9a83e", "#fdfaf3", "#f7e9c9", "#e5c488", "#f3ddb0", "#e9a83e"];
const coreColor = "#d4843a";

/**
 * Nested semicircular arch with a regular scalloped wave along the arc —
 * matches the sunrise/rainbow reference mark.
 */
function archPath(index: number) {
  const cx = 100;
  const baseY = 96;
  const outerR = 82;
  const gap = 10.5;
  const radius = outerR - index * gap;
  const waveAmp = 4.2;
  const scallops = 9;
  const steps = 96;
  let d = "";
  for (let step = 0; step <= steps; step += 1) {
    const t = step / steps;
    const angle = Math.PI * (1 - t);
    const wave = waveAmp * Math.sin(scallops * Math.PI * 2 * t);
    const r = radius + wave;
    const x = cx + r * Math.cos(angle);
    const y = baseY - r * Math.sin(angle);
    d += `${step === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)} `;
  }
  return d.trim();
}

/** Filled semicircular core that pops in after the arches draw. */
function corePath() {
  const cx = 100;
  const baseY = 96;
  const radius = 18;
  const waveAmp = 2.4;
  const scallops = 5;
  const steps = 48;
  let d = "";
  for (let step = 0; step <= steps; step += 1) {
    const t = step / steps;
    const angle = Math.PI * (1 - t);
    const wave = waveAmp * Math.sin(scallops * Math.PI * 2 * t);
    const r = radius + wave;
    const x = cx + r * Math.cos(angle);
    const y = baseY - r * Math.sin(angle);
    d += `${step === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)} `;
  }
  d += `L${(cx + radius).toFixed(1)} ${baseY} L${(cx - radius).toFixed(1)} ${baseY} Z`;
  return d.trim();
}

/**
 * Premium welcome intro: nested wavy arches sketch in section by section,
 * the wordmark rises, then the veil lifts and the hero entrance begins.
 * Shows once per tab session; skipped entirely for reduced motion.
 * ?welcome=stay forces the show for previews without consuming the session.
 *
 * Visibility is gated by `data-intro` on <html> (set before first paint) so
 * the veil covers the hero from the very first frame on a first visit.
 */
export default function WelcomeOverlay() {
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
        .querySelectorAll<HTMLElement>("header, main, footer, .mobile-actions, .skip-link")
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
    // Skip when the pre-paint bootstrap decided the intro should not show
    // (already seen, reduced motion, or script defaulted to skip).
    if (document.documentElement.dataset.intro !== "show") {
      const frame = requestAnimationFrame(() => setVisible(false));
      return () => cancelAnimationFrame(frame);
    }
    const stay = new URLSearchParams(window.location.search).get("welcome") === "stay";
    const background = Array.from(
      document.querySelectorAll<HTMLElement>("header, main, footer, .mobile-actions, .skip-link"),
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
  }, [dismiss]);

  if (!visible) return null;

  return (
    <div
      className={`welcome ${leaving ? "welcome-leaving" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to Food Planks"
    >
      <div className="welcome-inner">
        <p className="welcome-eyebrow">A WOODEN-THEMED ESCAPE IN YELAHANKA</p>
        <svg className="welcome-doodle" viewBox="0 0 200 100" fill="none" aria-hidden="true">
          {archColors.map((color, index) => (
            <path
              key={index}
              className="welcome-doodle-arch"
              pathLength={100}
              stroke={color}
              d={archPath(index)}
            />
          ))}
          <path className="welcome-doodle-core" d={corePath()} fill={coreColor} />
        </svg>
        <p className="welcome-word">Food Planks</p>
        <p className="welcome-sub">YELAHANKA</p>
        <p className="welcome-tag">Gather round. Stay a while.</p>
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
