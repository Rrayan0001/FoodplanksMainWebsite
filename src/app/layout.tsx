import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, DM_Sans, Pinyon_Script } from "next/font/google";
import { V2Motion } from "@/components/v2/motion";
import { SiteFooter } from "@/components/v2/site-footer";
import { SiteHeader } from "@/components/v2/site-header";
import WelcomeOverlay from "@/components/welcome-overlay";
import { siteUrl } from "@/lib/site";
import "./globals.css";
import "./welcome.css";
import "./v2.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});
const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const display = Cinzel({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-display",
  display: "swap",
});
const script = Pinyon_Script({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-script",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Food Planks — Multi-cuisine restaurant in Yelahanka New Town, Bengaluru",
    template: "%s · Food Planks",
  },
  description:
    "Wooden-themed, family-friendly multi-cuisine restaurant in Yelahanka New Town. North Indian, Continental, Chinese, seafood and more.",
  openGraph: {
    siteName: "Food Planks",
    url: "/",
    title: "Food Planks — Gather round. Stay a while.",
    description:
      "Wooden-themed, family-friendly multi-cuisine restaurant in Yelahanka New Town, Bengaluru.",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/hero-sunset.jpg",
        width: 1703,
        height: 924,
        alt: "Food Planks — wooden restaurant exterior in Yelahanka",
      },
    ],
  },
  twitter: { card: "summary_large_image", images: ["/images/hero-sunset.jpg"] },
};

export const viewport: Viewport = { themeColor: "#183d32", viewportFit: "cover" };

// Runs before first paint: marks whether the intro should play so the veil
// can cover the hero immediately and hero entrance animations stay paused.
const introBootstrap = `(function(){try{var reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;var seen=false;try{seen=sessionStorage.getItem("foodplanks-welcome-seen")==="1"}catch(e){}var stay=new URLSearchParams(location.search).get("welcome")==="stay";document.documentElement.dataset.intro=(!reduced&&(stay||!seen))?"show":"skip"}catch(e){document.documentElement.dataset.intro="skip"}})()`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${serif.variable} ${sans.variable} ${display.variable} ${script.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introBootstrap }} />
      </head>
      <body suppressHydrationWarning>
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
        <WelcomeOverlay />
      </body>
    </html>
  );
}
