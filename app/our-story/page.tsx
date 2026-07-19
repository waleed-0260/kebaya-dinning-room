import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CalendarClock, DoorOpen, Wine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Our Story — Kebaya Dining Room",
};

const amenities = [
  { icon: CalendarClock, label: "Reservations Required" },
  { icon: DoorOpen, label: "Private Dining Room" },
  { icon: Wine, label: "Great Cocktails" },
];

export default function OurStoryPage() {
  return (
    <div>
      <section className="relative flex min-h-[55vh] items-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&q=80&auto=format"
          alt="Heritage George Town shophouse interior"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/40" />
        <div className="relative z-10 mx-auto max-w-2xl px-6 text-center text-background sm:px-8">
          <p className="eyebrow">Our Story</p>
          <h1 className="mt-3 font-heading text-4xl sm:text-5xl">Our Story</h1>
          <p className="mt-3 text-background/80">
            Straits and Peranakan heritage, reinterpreted for the modern table.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-16 sm:px-8 sm:py-20">
        <div className="flex flex-col gap-6 text-base leading-relaxed text-foreground/90">
          <p>
            The kebaya has long been a symbol of Peranakan heritage — a garment
            of intricate embroidery and quiet craftsmanship, passed down and
            reworked across generations. We borrow its name, and its spirit,
            for a dining room built on the same principles: patience, detail,
            and respect for tradition.
          </p>
          <p>
            Kebaya Dining Room is our contemporary reinterpretation of Classic
            Straits and Indo-Chinese cuisine. Nyonya recipes rooted in
            George Town&apos;s history are refined with modern technique and
            plated with restraint, while a considered cocktail programme runs
            alongside the food rather than beside it.
          </p>
          <p>
            Each evening is served across two dinner seatings — 6:00pm and
            8:00pm — allowing every table an unhurried, fully attended
            experience from first course to last.
          </p>
        </div>
      </section>

      <section className="bg-muted/40 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <Card className="flex flex-col items-start gap-4 border-blush/25 p-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="eyebrow">Private Dining</p>
              <h2 className="mt-2 font-heading text-2xl">
                An intimate room for your own occasion
              </h2>
              <p className="mt-2 max-w-md text-sm text-muted-foreground">
                Our private dining room hosts small celebrations, business
                dinners, and special occasions with a dedicated menu and
                service.
              </p>
            </div>
            <Button render={<Link href="/events" />}
              nativeButton={false} className="shrink-0 bg-primary text-primary-foreground hover:bg-primary/90">
              Enquire About Private Dining
            </Button>
          </Card>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 px-6 sm:grid-cols-3 sm:px-8">
          {amenities.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-3 rounded-2xl border border-blush/25 bg-card p-6 text-center"
            >
              <Icon className="size-6 text-brass" />
              <p className="text-sm font-medium">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-primary py-16 text-center text-primary-foreground sm:py-20">
        <div className="mx-auto max-w-xl px-6 sm:px-8">
          <h2 className="font-heading text-3xl sm:text-4xl">
            Join us for an evening
          </h2>
          <Button
            render={<Link href="/reserve" />}
              nativeButton={false}
            size="lg"
            className="mt-6 bg-secondary text-secondary-foreground hover:bg-secondary/90"
          >
            Reserve Your Seating
          </Button>
        </div>
      </section>
    </div>
  );
}
