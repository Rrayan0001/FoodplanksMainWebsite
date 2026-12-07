import Image from "next/image";
import Link from "next/link";
import { restaurant } from "@/lib/restaurant";
import { CopyPhone } from "./copy-phone";

export function SiteFooter() {
  return (
    <footer className="v2-footer">
      <div className="wrap">
        <div className="v2-footer-top">
          <div>
            <Link href="/v2" className="v2-footer-brand">
              <Image
                src="/images/logo-fp.png"
                alt="Food Planks"
                width={74}
                height={58}
                className="v2-footer-logo"
              />
              <span className="v2-footer-name">Food Planks</span>
            </Link>
            <p className="v2-footer-tagline">
              Come hungry.
              <br />
              <em>Leave a little happier.</em>
            </p>
            <div className="v2-footer-social">
              <a href={restaurant.facebookUrl} target="_blank" rel="noreferrer">
                Facebook
              </a>
              <a href={restaurant.xUrl} target="_blank" rel="noreferrer">
                X
              </a>
              <Link href="/credits">Sources &amp; credits</Link>
            </div>
          </div>

          <div>
            <h3 className="v2-footer-heading">Quick links</h3>
            <div className="v2-footer-links">
              <Link href="/v2/about">About us</Link>
              <Link href="/v2/menu">The menu</Link>
              <Link href="/v2/banquet">Banquet menus</Link>
              <Link href="/v2/media">Media</Link>
              <Link href="/v2#faq">FAQ</Link>
              <Link href="/">Original site</Link>
            </div>
          </div>

          <div>
            <h3 className="v2-footer-heading">Find us</h3>
            <div className="v2-location-card">
              <strong>Yelahanka New Town</strong>
              {restaurant.address}
              <div className="v2-location-actions">
                <a href={restaurant.contactUrl}>{restaurant.phone}</a>
                <CopyPhone number={restaurant.phone} />
              </div>
              <div className="v2-location-actions">
                <a href="tel:+919901178899">{restaurant.phoneSecondary}</a>
              </div>
              <span className="v2-footer-hours">{restaurant.hours}</span>
              <div className="v2-location-actions">
                <a href={restaurant.directionsUrl} target="_blank" rel="noreferrer">
                  Get directions →
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="v2-footer-bottom">
          <span>© {new Date().getFullYear()} Food Planks, Yelahanka</span>
          <span>Family · Friends · Food</span>
          <span>Gather round. Stay a while.</span>
        </div>
      </div>
    </footer>
  );
}
