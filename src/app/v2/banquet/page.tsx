import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { BanquetShowcase } from "@/components/v2/banquet-showcase";
import { EnquiryButton } from "@/components/v2/enquiry-button";
import { PageHero } from "@/components/v2/page-hero";
import { restaurant } from "@/lib/restaurant";

export const metadata: Metadata = {
  title: "Banquet Menus",
  description:
    "Vegetarian and non-vegetarian banquet menus at Food Planks, Yelahanka. Silver, Gold and Platinum per-plate packages for celebrations and private events.",
};

export default function V2BanquetPage() {
  return (
    <>
      <PageHero
        kicker="Celebrations & private events"
        title={
          <>
            A table for the <em>whole occasion.</em>
          </>
        }
        sub="Per-plate banquet menus for birthdays, family functions, corporate evenings and private events. Silver, Gold and Platinum, in vegetarian and non-vegetarian spreads."
      />

      <section className="v2-section v2-feast">
        <div className="wrap">
          <div className="v2-section-head">
            <div>
              <p className="v2-kicker">The banquet table</p>
              <h2 className="v2-h2">
                Choose your <em>spread.</em>
              </h2>
            </div>
            <p className="v2-lead">
              Filter by menu, open any package for the full list of inclusions.
            </p>
          </div>

          <BanquetShowcase />

          <p className="v2-banquet-note">
            Prices are per plate, plus applicable taxes. Inclusions can be customised from the
            choice lists when you book. Share your date, guest count and event type and we will get
            back to you.
          </p>

          <div className="v2-cta-actions v2-actions--spaced">
            <EnquiryButton className="v2-btn v2-btn--peach">Enquire about a banquet</EnquiryButton>
            <a className="v2-btn v2-btn--ghost" href={restaurant.contactUrl}>
              Call {restaurant.phone} <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
