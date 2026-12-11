import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, PartyPopper, Trees, Users, UtensilsCrossed } from "lucide-react";
import { cuisines } from "@/lib/content";
import { restaurant } from "@/lib/restaurant";
import { AmbientVideo } from "@/components/v2/ambient-video";
import { BanquetShowcase } from "@/components/v2/banquet-showcase";
import { Faq } from "@/components/v2/faq";
import { GalleryView } from "@/components/v2/gallery-view";
import { HeroSlideshow } from "@/components/v2/hero-slideshow";
import { SeatingTabs } from "@/components/v2/seating-tabs";

const features = [
  {
    icon: Trees,
    title: "Wood & warm lights",
    text: "A wooden-themed room with string lights, flowers and murals, indoors and out.",
  },
  {
    icon: UtensilsCrossed,
    title: "A menu for everyone",
    text: "North Indian, Continental, Chinese, seafood, biryani, salads and more.",
  },
  {
    icon: PartyPopper,
    title: "Celebrations welcome",
    text: "Birthdays, family functions, corporate evenings and banquet packages.",
  },
  {
    icon: Users,
    title: "Family friendly",
    text: "Children welcome, parking available, and space for groups big and small.",
  },
];

export default function V2HomePage() {
  return (
    <>
      <section className="v2-hero" aria-label="Welcome to Food Planks">
        <HeroSlideshow />
        <div className="v2-hero-overlay" />
        <div className="wrap v2-hero-content">
          <span className="v2-location-pill">
            <span className="v2-location-dot" aria-hidden="true" />
            Yelahanka New Town, Bengaluru
          </span>
          <h1 className="v2-hero-title">
            Gather round.
            <br />
            <em>Stay a while.</em>
          </h1>
          <p className="v2-hero-sub">
            A cosy, wood-and-lights restaurant with a menu for the whole table.
          </p>
          <div className="v2-hero-actions">
            <a
              className="v2-btn v2-btn--peach"
              href={restaurant.contactUrl}
              aria-label={`Call ${restaurant.phone} to enquire about a table`}
            >
              Find your table
            </a>
            <Link href="/menu" className="v2-btn v2-btn--ghost">
              A taste of Food Planks
            </Link>
          </div>
          <div className="v2-hero-facts">
            <div className="v2-hero-fact">
              <span className="v2-hero-fact-value">Multi-cuisine</span>
              <span className="v2-hero-fact-label">North Indian to biryani</span>
            </div>
            <div className="v2-hero-fact">
              <span className="v2-hero-fact-value">Indoor & outdoor</span>
              <span className="v2-hero-fact-label">Hut-style seating</span>
            </div>
            <div className="v2-hero-fact">
              <span className="v2-hero-fact-value">Open daily</span>
              <span className="v2-hero-fact-label">Confirm hours when booking</span>
            </div>
          </div>
        </div>
        <a href="#story" className="v2-scroll-cue">
          <span>Good things await</span>
          <ArrowDown size={14} />
        </a>
      </section>

      <section id="story" className="v2-section v2-section--cream">
        <div className="wrap v2-story-grid">
          <div className="v2-story-media">
            <div className="v2-story-photo v2-story-photo--main">
              <Image
                src="/images/exterior-3.jpg"
                alt="Wooden seating and warm lights at Food Planks, Yelahanka"
                fill
                sizes="(max-width: 760px) 100vw, 45vw"
              />
              <span className="v2-story-caption">A table made for gathering</span>
            </div>
            <div className="v2-story-photo v2-story-photo--detail">
              <Image
                src="/images/drinks-upright.jpg"
                alt="Colourful cocktails and mocktails on the table at Food Planks"
                fill
                sizes="20vw"
              />
            </div>
            <span className="v2-story-note">
              good food.
              <br />
              <em>good company.</em>
            </span>
          </div>

          <div className="v2-story-copy">
            <p className="v2-kicker">The Food Planks feeling</p>
            <h2 className="v2-h2">
              Wood, warmth and room for <em>everyone.</em>
            </h2>
            <p className="v2-lead">
              Food Planks is a wooden-themed restaurant in Yelahanka New Town, with string lights,
              flowers and murals, and seats both indoors and out.
            </p>
            <p className="v2-lead">
              The menu moves between North Indian, Continental and Chinese, with seafood, biryani
              and salads too. Come with family, friends or a crowd; celebrations are welcome.
            </p>
            <Link href="/about" className="v2-link-arrow">
              Meet us at Food Planks <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="v2-interlude" aria-labelledby="v2-interlude-title">
        <div className="wrap v2-interlude-grid">
          <AmbientVideo
            src="/images/reels/reel-02.mp4"
            poster="/images/reels/reel-02.jpg"
            alt="Open-air garden seating and hut dining at Food Planks"
          />
          <div className="v2-interlude-copy">
            <p className="v2-kicker">A mood worth making time for</p>
            <h2 id="v2-interlude-title" className="v2-h2">
              Step inside <em>the evening.</em>
            </h2>
            <p className="v2-lead">
              String lights, wooden huts and a garden table. This is what a slow dinner at Food
              Planks feels like.
            </p>
            <Link href="/media" className="v2-link-arrow">
              See the reels <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="v2-section v2-section--paper">
        <div className="wrap">
          <div className="v2-section-head">
            <div>
              <p className="v2-kicker">Why we&apos;re special</p>
              <h2 className="v2-h2">
                Made for <em>gathering.</em>
              </h2>
            </div>
            <p className="v2-lead">
              A wooden room, a long menu and enough space for the whole family.
            </p>
          </div>

          <div className="v2-feature-grid">
            {features.map((feature) => (
              <article className="v2-feature-card" key={feature.title}>
                <span className="v2-feature-icon" aria-hidden="true">
                  <feature.icon size={20} />
                </span>
                <h3 className="v2-feature-title">{feature.title}</h3>
                <p className="v2-feature-text">{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="v2-section v2-section--forest">
        <div className="wrap">
          <div className="v2-section-head">
            <div>
              <p className="v2-kicker">On the menu</p>
              <h2 className="v2-h2">
                Something for <em>every plate.</em>
              </h2>
            </div>
            <Link href="/menu" className="v2-link-arrow">
              Explore the menu <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="v2-highlight-grid">
            {cuisines.slice(0, 3).map((item) => (
              <Link key={item.name} href="/menu" className="v2-highlight-card">
                <div className="v2-highlight-media">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 900px) 100vw, 33vw"
                    style={item.position ? { objectPosition: item.position } : undefined}
                  />
                </div>
                <div className="v2-highlight-body">
                  <span className="v2-highlight-tag">{item.tag}</span>
                  <h3 className="v2-highlight-title">{item.name}</h3>
                  <p className="v2-highlight-text">{item.description}</p>
                  <span className="v2-highlight-more">
                    See more <ArrowUpRight size={12} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="v2-section v2-section--cream">
        <div className="wrap">
          <div className="v2-section-head">
            <div>
              <p className="v2-kicker">Photo gallery</p>
              <h2 className="v2-h2">
                Explore our <em>moments.</em>
              </h2>
            </div>
            <Link href="/media" className="v2-link-arrow">
              Reels &amp; gallery <ArrowUpRight size={16} />
            </Link>
          </div>
          <GalleryView />
        </div>
      </section>

      <section className="v2-section v2-section--deep">
        <div className="wrap">
          <div className="v2-section-head">
            <div>
              <p className="v2-kicker">Indoor &amp; outdoor</p>
              <h2 className="v2-h2">
                Find your <em>corner.</em>
              </h2>
            </div>
            <p className="v2-lead">
              A garden table, a hut for the group, or a warm room inside. Pick the evening you want.
            </p>
          </div>
          <SeatingTabs />
        </div>
      </section>

      <section className="v2-section v2-feast" aria-labelledby="v2-feast-title">
        <div className="wrap">
          <div className="v2-section-head">
            <div>
              <p className="v2-kicker">Banquet menus</p>
              <h2 id="v2-feast-title" className="v2-h2">
                A table for <em>the whole occasion.</em>
              </h2>
            </div>
            <p className="v2-lead">
              Per-plate menus for celebrations and private events, in vegetarian and non-vegetarian
              spreads.
            </p>
          </div>
          <BanquetShowcase variant="home" />
        </div>
      </section>

      <section id="faq" className="v2-section v2-section--cream">
        <div className="wrap">
          <div className="v2-center-head">
            <p className="v2-kicker">Good to know</p>
            <h2 className="v2-h2">
              Frequently asked <em>questions.</em>
            </h2>
          </div>
          <Faq />
        </div>
      </section>

      <section className="v2-section v2-section--forest">
        <div className="wrap v2-cta-inner">
          <div>
            <p className="v2-kicker">We&apos;ll save you a seat</p>
            <h2 className="v2-h2">
              Let&apos;s make a little <em>time.</em>
            </h2>
          </div>
          <div className="v2-cta-actions">
            <a
              className="v2-btn v2-btn--peach"
              href={restaurant.contactUrl}
              aria-label={`Call ${restaurant.phone} to plan your visit`}
            >
              Call us
            </a>
            <a
              className="v2-btn v2-btn--ghost"
              href={restaurant.directionsUrl}
              target="_blank"
              rel="noreferrer"
            >
              Get directions
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
