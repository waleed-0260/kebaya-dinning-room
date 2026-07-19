import type { Metadata } from "next";
import { MapPin, Phone, Clock, Info } from "lucide-react";
import { ReservationForm } from "@/components/reservation-form";
import { Card } from "@/components/ui/card";
import { restaurant } from "@/data/restaurant";

export const metadata: Metadata = {
  title: "Reserve Now — Kebaya Dining Room",
};

export default function ReservePage() {
  return (
    <div>
      <section className="bg-muted/40 py-14 text-center sm:py-16">
        <div className="mx-auto max-w-2xl px-6">
          <p className="eyebrow justify-center">Reserve Now</p>
          <h1 className="mt-3 font-heading text-4xl sm:text-5xl">
            Request Your Seating
          </h1>
          <p className="mt-3 text-muted-foreground">
            We serve two dinner seatings nightly — 6:00pm and 8:00pm.
            Reservations are required.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.6fr_1fr] lg:px-8">
        <ReservationForm />

        <Card className="h-fit border-blush/25 p-6">
          <h2 className="font-heading text-lg">Visit Us</h2>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brass" />
              {restaurant.address}
            </li>
            <li className="flex items-center gap-2">
              <Phone className="size-4 shrink-0 text-brass" />
              <a href={`tel:${restaurant.phone}`} className="hover:text-primary">
                {restaurant.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Clock className="size-4 shrink-0 text-brass" />
              {restaurant.hours}
            </li>
            <li className="flex items-start gap-2 rounded-lg bg-secondary/10 p-3 text-foreground/80">
              <Info className="mt-0.5 size-4 shrink-0 text-secondary" />
              Reservations are required for all seatings.
            </li>
          </ul>
        </Card>
      </section>
    </div>
  );
}
