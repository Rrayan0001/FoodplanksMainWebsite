"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { useScrollLock } from "./use-scroll-lock";

const SEEN_KEY = "foodplanks-welcome-seen";
const SHOW_MS = 1800;
const EXIT_MS = 550;

/**
 * Keeps the original logo still while light moves behind it.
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
      <div className="welcome-light" aria-hidden="true" />
      <div className="welcome-inner">
        <p className="welcome-eyebrow">A WOODEN-THEMED ESCAPE IN YELAHANKA</p>
        <Image
          className="welcome-logo"
          src="/images/logo-fp.png"
          alt="Food Planks — Taste of the Town"
          width={512}
          height={404}
          unoptimized
          loading="eager"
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
