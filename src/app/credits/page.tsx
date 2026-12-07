import Link from "next/link";
import Image from "next/image";
import { restaurant } from "@/lib/restaurant";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Sources & image credits — Food Planks" };

export default function Credits() {
  return (
    <main className="credits-page wrap">
      <nav className="credits-back" aria-label="Back to the site">
        <Link className="text-link" href="/">
          ← Original site
        </Link>
        <Link className="text-link" href="/v2">
          ← New website
        </Link>
      </nav>
      <p className="eyebrow">THE DETAILS BEHIND THE DESIGN</p>
      <h1>
        Sources &<br />
        <em>image credits.</em>
      </h1>
      <h2>Restaurant information</h2>
      <p>
        Food Planks is a multi-cuisine restaurant in Yelahanka New Town, Bengaluru, serving North
        Indian, Continental, Chinese, seafood and biryani, with both vegetarian and non-vegetarian
        dishes. This information was compiled from{" "}
        <a href={restaurant.eazydinerUrl} target="_blank" rel="noreferrer">
          EazyDiner
        </a>
        ,{" "}
        <a href={restaurant.listingUrl} target="_blank" rel="noreferrer">
          Zomato
        </a>
        , JustDial, tribe.best, and the restaurant’s Facebook and X pages, accessed 21 November
        2026. Opening hours are listed differently across sources, so this site does not show times.
        Please confirm directly before visiting.
      </p>
      <p>
        Menu links lead to Food Planks’ published Zomato listing. No Zomato booking page was found,
        so table enquiries use the restaurant’s phone number or WhatsApp. This website does not
        process or confirm reservations.
      </p>
      <Image
        src="/images/logo-fp.jpg"
        alt="Food Planks signage"
        width={160}
        height={160}
        className="credits-logo"
      />
      <h2>Photography & creative direction</h2>
      <p>
        All photographs and reels on this site were supplied by Food Planks and show the restaurant,
        its food and its Yelahanka premises. Cuisine cards are editorial inspiration, not a
        confirmed menu. No dish prices, customer reviews, ratings or awards have been invented.
      </p>
      <ul>
        <li>
          Hero, story, interlude, gallery and cuisine-card photographs — Food Planks owner
          photography.
        </li>
        <li>Reels — Food Planks Instagram reels, reproduced for this website by the restaurant.</li>
        <li>Logo and emblem — the restaurant’s own signage and text wordmark.</li>
        <li>
          Restaurant details — <a href={restaurant.eazydinerUrl}>EazyDiner</a>,{" "}
          <a href={restaurant.listingUrl}>Zomato</a>, JustDial, tribe.best,{" "}
          <a href={restaurant.facebookUrl}>Facebook</a> and <a href={restaurant.xUrl}>X</a>.
        </li>
      </ul>
      <p>
        Typography: Cormorant Garamond and DM Sans, distributed through Google Fonts. Icons: Lucide.
      </p>
    </main>
  );
}
