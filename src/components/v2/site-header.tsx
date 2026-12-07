"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, X } from "lucide-react";
import { type MouseEvent, useEffect, useRef, useState } from "react";
import { restaurant } from "@/lib/restaurant";
import { EnquiryButton } from "./enquiry-button";

const links = [
  { href: "/v2", label: "Home" },
  { href: "/v2/about", label: "About" },
  { href: "/v2/menu", label: "The Menu" },
  { href: "/v2/media", label: "Media" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const drawerRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome = pathname === "/v2";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function isCurrent(href: string) {
    return href === "/v2" ? pathname === "/v2" : pathname.startsWith(href);
  }

  function openDrawer() {
    drawerRef.current?.showModal();
    setOpen(true);
  }

  function closeDrawer() {
    drawerRef.current?.close();
  }

  function handleBrandClick(event: MouseEvent<HTMLAnchorElement>) {
    if (!isHome) return;
    event.preventDefault();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  }

  return (
    <header
      className={`v2-header${isHome ? " v2-header--home" : ""}${scrolled ? " is-scrolled" : ""}`}
    >
      <div className="wrap v2-header-inner">
        <Link
          href="/v2"
          className="v2-brand"
          aria-label="Food Planks home"
          onClick={handleBrandClick}
        >
          <Image
            src="/images/logo-fp.png"
            alt=""
            width={58}
            height={46}
            className="v2-brand-logo"
          />
          <span className="v2-brand-text">
            <span className="v2-brand-name">Food Planks</span>
            <span className="v2-brand-sub">Yelahanka</span>
          </span>
        </Link>

        <nav className="v2-nav" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="v2-nav-link"
              aria-current={isCurrent(link.href) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="v2-header-actions">
          <EnquiryButton className="v2-btn v2-btn--peach v2-btn--small">
            Reserve a table
          </EnquiryButton>
          <button
            type="button"
            className="v2-menu-toggle"
            onClick={openDrawer}
            aria-expanded={open}
            aria-label="Open menu"
          >
            <span className="v2-menu-icon" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      <dialog
        ref={drawerRef}
        className="v2-drawer"
        aria-label="Site menu"
        onClose={() => setOpen(false)}
      >
        <div className="v2-drawer-head">
          <span className="v2-drawer-brand">Food Planks</span>
          <button
            type="button"
            className="v2-drawer-close"
            onClick={closeDrawer}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="v2-drawer-links" aria-label="Mobile">
          <span className="v2-drawer-eyebrow">Make yourself at home</span>
          {links.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              className="v2-drawer-link"
              aria-current={isCurrent(link.href) ? "page" : undefined}
              onClick={closeDrawer}
            >
              <span className="v2-drawer-index" aria-hidden="true">
                0{index + 1}
              </span>
              <span className="v2-drawer-label">{link.label}</span>
              <ArrowUpRight className="v2-drawer-arrow" size={22} aria-hidden="true" />
            </Link>
          ))}
        </nav>

        <div className="v2-drawer-foot">
          <EnquiryButton className="v2-btn v2-btn--peach">Reserve a table</EnquiryButton>
          <a href={restaurant.contactUrl}>{restaurant.phone}</a>
          <span>{restaurant.address}</span>
        </div>
      </dialog>
    </header>
  );
}
