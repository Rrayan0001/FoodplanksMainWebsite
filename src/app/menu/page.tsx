import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cuisines } from "@/lib/content";
import { restaurant } from "@/lib/restaurant";
import { BanquetPackages } from "@/components/v2/banquet-packages";
import { EnquiryButton } from "@/components/v2/enquiry-button";
import { PageHero } from "@/components/v2/page-hero";

export const metadata: Metadata = {
  title: "The Menu",
  description:
    "North Indian, Continental, Chinese, seafood, biryani, salads and beverages at Food Planks, Yelahanka, plus vegetarian and non-vegetarian banquet packages.",
};

export default function V2MenuPage() {
  return (
    <>
      <PageHero
        kicker="From the kitchen"
        title={
          <>
            Something for <em>every plate.</em>
          </>
        }
        sub="A long, multi-cuisine menu in Yelahanka: North Indian, Continental, Chinese, seafood, biryani, salads, fast food and beverages. Vegetarian and non-vegetarian, both."
      />

      <section className="v2-section v2-section--cream">
        <div className="wrap">
          <div className="v2-section-head">
            <div>
              <p className="v2-kicker">The cuisines</p>
              <h2 className="v2-h2">
                What&apos;s on the <em>table.</em>
              </h2>
            </div>
            <p className="v2-lead">
              A little cuisine inspiration. Current dishes and prices live in the full menu.
            </p>
          </div>

          <div className="v2-cuisine-grid">
            {cuisines.map((item) => (
              <article className="v2-cuisine-card" key={item.name}>
                <div className="v2-cuisine-media">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 760px) 50vw, (max-width: 1100px) 33vw, 20vw"
                    style={item.position ? { objectPosition: item.position } : undefined}
                  />
                </div>
                <div className="v2-cuisine-body">
                  <span className="v2-cuisine-tag">{item.tag}</span>
                  <h3 className="v2-cuisine-title">{item.name}</h3>
                  <p className="v2-cuisine-text">{item.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="v2-cta-actions v2-actions--spaced">
            <a
              className="v2-btn v2-btn--forest"
              href={restaurant.menuUrl}
              target="_blank"
              rel="noreferrer"
            >
              Explore the full menu <ArrowUpRight size={16} />
            </a>
            <EnquiryButton className="v2-btn v2-btn--outline">Reserve a table</EnquiryButton>
          </div>
        </div>
      </section>

      <section id="banquet" className="v2-section v2-section--forest">
        <div className="wrap">
          <div className="v2-section-head">
            <div>
              <p className="v2-kicker">Banquet packages</p>
              <h2 className="v2-h2">
                For the big <em>occasions.</em>
              </h2>
            </div>
            <p className="v2-lead">
              Per-plate packages for celebrations and private events, in vegetarian and
              non-vegetarian menus.
            </p>
          </div>

          <BanquetPackages />

          <p className="v2-banquet-note">
            Prices are per plate, plus applicable taxes. Inclusions can be customised from the
            choice lists when you book. Share your date and guest count and we will get back to you.
          </p>

          <div className="v2-cta-actions v2-actions--spaced">
            <EnquiryButton className="v2-btn v2-btn--peach">Enquire about a banquet</EnquiryButton>
            <Link href="/banquet" className="v2-btn v2-btn--ghost">
              Compare banquet menus <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="v2-section v2-section--cream">
        <div className="wrap v2-drinks">
          <div className="v2-drinks-media">
            <Image
              src="/images/drinks-upright.jpg"
              alt="Colourful cocktails and mocktails on the table at Food Planks"
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
            />
          </div>
          <div>
            <p className="v2-kicker">Sip &amp; stay</p>
            <h2 className="v2-h2">
              Drinks for the <em>table.</em>
            </h2>
            <p className="v2-lead v2-lead--spaced">
              Cocktails, mocktails and beverages round out the menu. Ask the team for what is
              pouring today, or find the beverage list on the full menu.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
