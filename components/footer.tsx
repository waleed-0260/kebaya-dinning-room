import Link from "next/link";
import { AtSign, Share2, MapPin, Phone, Clock } from "lucide-react";
import { restaurant } from "@/data/restaurant";

export function Footer() {
  return (
    <footer className="border-t border-brass/20 bg-ink text-background">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-heading text-lg tracking-[0.2em] text-brass uppercase">
              Kebaya Dining Room
            </p>
            <p className="mt-3 max-w-xs text-sm text-background/70">
              {restaurant.concept}
            </p>
            <div className="mt-4 flex gap-3">
              <a
                href={restaurant.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="rounded-full border border-background/20 p-2 transition-colors hover:border-brass hover:text-brass"
              >
                <AtSign className="size-4" />
              </a>
              <a
                href={restaurant.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="rounded-full border border-background/20 p-2 transition-colors hover:border-brass hover:text-brass"
              >
                <Share2 className="size-4" />
              </a>
            </div>
          </div>

          <div>
            <p className="eyebrow text-background/60">Visit</p>
            <ul className="mt-3 space-y-2 text-sm text-background/80">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brass" />
                <span>{restaurant.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="size-4 shrink-0 text-brass" />
                <a href={`tel:${restaurant.phone}`} className="hover:text-brass">
                  {restaurant.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="size-4 shrink-0 text-brass" />
                <span>{restaurant.hours}</span>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow text-background/60">Explore</p>
            <ul className="mt-3 space-y-2 text-sm text-background/80">
              <li><Link href="/menu" className="hover:text-brass">Menu</Link></li>
              <li><Link href="/our-story" className="hover:text-brass">Our Story</Link></li>
              <li><Link href="/reserve" className="hover:text-brass">Reserve Now</Link></li>
              <li><Link href="/gallery" className="hover:text-brass">Gallery</Link></li>
              <li><Link href="/events" className="hover:text-brass">Events</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-background/10 pt-6 text-xs text-background/50">
          © {new Date().getFullYear()} {restaurant.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
