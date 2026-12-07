import type { Metadata } from "next";
import { MediaTabs } from "@/components/v2/media-tabs";
import { PageHero } from "@/components/v2/page-hero";
import { restaurant } from "@/lib/restaurant";

export const metadata: Metadata = {
  title: "Media",
  description:
    "Reels and photos from Food Planks, Yelahanka: the wooden dining rooms, garden seating and dishes from the kitchen.",
};

export default function V2MediaPage() {
  return (
    <>
      <PageHero
        kicker="Press & moments"
        title={
          <>
            Media &amp; <em>stories.</em>
          </>
        }
        sub="Short reels and photographs from the restaurant. Follow along on social for what is new at Food Planks."
      />

      <section className="v2-section v2-section--cream">
        <div className="wrap">
          <MediaTabs />

          <div className="v2-social-row">
            <a
              className="v2-social-link"
              href={restaurant.facebookUrl}
              target="_blank"
              rel="noreferrer"
            >
              Facebook
            </a>
            <a className="v2-social-link" href={restaurant.xUrl} target="_blank" rel="noreferrer">
              X
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
