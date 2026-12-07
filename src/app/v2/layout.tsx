import type { Metadata } from "next";
import type { ReactNode } from "react";
import { V2Motion } from "@/components/v2/motion";
import { SiteFooter } from "@/components/v2/site-footer";
import { SiteHeader } from "@/components/v2/site-header";
import "./v2.css";

export const metadata: Metadata = {
  title: {
    default: "Food Planks, Yelahanka",
    template: "%s · Food Planks",
  },
  description:
    "Wooden-themed, family-friendly multi-cuisine restaurant in Yelahanka New Town, Bengaluru. North Indian, Continental, Chinese, seafood, biryani and more.",
};

export default function V2Layout({ children }: { children: ReactNode }) {
  return (
    <div className="v2-shell">
      <a className="v2-skip-link" href="#v2-main">
        Skip to content
      </a>
      <V2Motion />
      <SiteHeader />
      <main id="v2-main">{children}</main>
      <SiteFooter />
      <div className="v2-grain" aria-hidden="true" />
    </div>
  );
}
