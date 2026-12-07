import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { amenities, seatingAreas } from "@/lib/content";
import { EnquiryButton } from "@/components/v2/enquiry-button";
import { PageHero } from "@/components/v2/page-hero";

export const metadata: Metadata = {
  title: "About",
  description:
    "Food Planks is a wooden-themed, family-friendly multi-cuisine restaurant in Yelahanka New Town, Bengaluru, with indoor and outdoor seating.",
};

const facts = [
  { value: "Multi-cuisine", label: "The kitchen" },
  { value: "Yelahanka", label: "New Town, Bengaluru" },
  { value: "Indoor & outdoor", label: "How you sit" },
  { value: "Open daily", label: "Confirm hours when booking" },
  { value: "Parking", label: "Available on site" },
  { value: "Kids welcome", label: "Family friendly" },
];

const offers = [
  {
    title: "Wooden dining",
    text: "Warm wood, string lights, flowers and murals in a room made for slow evenings.",
  },
  {
    title: "A multi-cuisine kitchen",
    text: "North Indian, Continental, Chinese, seafood, biryani, salads, fast food and beverages.",
  },
  {
    title: "Garden & hut seating",
    text: "Indoor tables, open-air seats and hut-style corners for groups.",
  },
  {
    title: "Celebrations & banquets",
    text: "Birthday parties, family functions and corporate evenings with veg and non-veg packages.",
  },
  {
    title: "Family friendly",
    text: "Children welcome, parking available and space for the whole table.",
  },
  {
    title: "Drinks for the table",
    text: "Cocktails, mocktails and beverages to go with the menu.",
  },
];

export default function V2AboutPage() {
  return (
    <>
      <PageHero
        kicker="About us"
        title={
          <>
            A wooden escape in <em>Yelahanka.</em>
          </>
        }
        sub="Food Planks is a multi-cuisine restaurant in Yelahanka New Town, Bengaluru: warm wood, garden seating and a menu for the whole table."
      />

      <section className="v2-section v2-section--cream">
        <div className="wrap v2-story-grid">
          <div className="v2-story-media">
            <div className="v2-story-photo v2-story-photo--main">
              <Image
                src="/images/exterior-1.jpg"
                alt="Food Planks wooden exterior and garden path in Yelahanka"
                fill
                sizes="(max-width: 760px) 100vw, 45vw"
              />
              <span className="v2-story-caption">Yelahanka New Town</span>
            </div>
            <div className="v2-story-photo v2-story-photo--detail">
              <Image
                src="/images/food-2.jpg"
                alt="A dish served at Food Planks, Yelahanka"
                fill
                sizes="20vw"
              />
            </div>
            <span className="v2-story-note">
              gather round.
              <br />
              <em>stay a while.</em>
            </span>
          </div>

          <div className="v2-story-copy">
            <p className="v2-kicker">Our story</p>
            <h2 className="v2-h2">
              Wood, warmth and room for <em>everyone.</em>
            </h2>
            <p className="v2-lead">
              Food Planks is a wooden-themed restaurant in Yelahanka New Town, with string lights,
              flowers and murals, and seats both indoors and out.
            </p>
            <p className="v2-lead">
              The menu moves between North Indian, Continental and Chinese, with seafood, biryani
              and salads too. Both vegetarian and non-vegetarian food is served.
            </p>
            <p className="v2-lead">
              Come with family, friends or a crowd. There is parking on site, children are welcome,
              and celebrations are part of the everyday here.
            </p>
            <Link href="/v2/menu" className="v2-link-arrow">
              See the menu <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="v2-section v2-section--paper">
        <div className="wrap">
          <div className="v2-section-head">
            <div>
              <p className="v2-kicker">At a glance</p>
              <h2 className="v2-h2">
                The simple <em>facts.</em>
              </h2>
            </div>
            <p className="v2-lead">What you can count on when you visit us in Yelahanka.</p>
          </div>

          <div className="v2-fact-grid">
            {facts.map((fact) => (
              <div className="v2-fact-card" key={fact.label}>
                <p className="v2-fact-value">{fact.value}</p>
                <p className="v2-fact-label">{fact.label}</p>
              </div>
            ))}
          </div>

          <ul className="v2-amenities" aria-label="Amenities">
            {amenities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="v2-section v2-section--cream">
        <div className="wrap">
          <div className="v2-section-head">
            <div>
              <p className="v2-kicker">Our spaces</p>
              <h2 className="v2-h2">
                Sit where it <em>feels right.</em>
              </h2>
            </div>
            <p className="v2-lead">A garden table, a hut for the group, or a warm room inside.</p>
          </div>

          <div className="v2-space-grid">
            {seatingAreas.map((area) => (
              <article className="v2-space-card" key={area.id}>
                <div className="v2-space-media">
                  <Image
                    src={area.image}
                    alt={area.alt}
                    fill
                    sizes="(max-width: 900px) 100vw, 50vw"
                  />
                </div>
                <div className="v2-space-body">
                  <span className="v2-space-tag">{area.tag}</span>
                  <h3 className="v2-space-title">{area.title}</h3>
                  <p className="v2-space-text">{area.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="v2-section v2-section--forest">
        <div className="wrap v2-cta-inner">
          <div>
            <p className="v2-kicker">Celebrate with us</p>
            <h2 className="v2-h2">
              Room for one more <em>plate.</em>
            </h2>
            <p className="v2-lead v2-lead--spaced">
              Birthdays, family functions, corporate dinners or a quiet anniversary. Tell us the
              date and the headcount and we will plan it with you.
            </p>
          </div>
          <div className="v2-cta-actions">
            <EnquiryButton className="v2-btn v2-btn--peach">Plan a celebration</EnquiryButton>
            <Link href="/v2/menu#banquet" className="v2-btn v2-btn--ghost">
              Banquet packages
            </Link>
          </div>
        </div>
      </section>

      <section className="v2-section v2-section--deep">
        <div className="wrap">
          <div className="v2-section-head">
            <div>
              <p className="v2-kicker">What we offer</p>
              <h2 className="v2-h2">
                Every visit, <em>made easy.</em>
              </h2>
            </div>
          </div>

          <div className="v2-offer-grid">
            {offers.map((offer) => (
              <article className="v2-offer-card" key={offer.title}>
                <h3 className="v2-offer-title">{offer.title}</h3>
                <p className="v2-offer-text">{offer.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
