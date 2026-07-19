import Image from "next/image";
import Link from "next/link";
import { CalendarClock, ChefHat, Wine, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DishCard } from "@/components/dish-card";
import { menu, featuredMenuIds } from "@/data/menu";
import { restaurant, reviews } from "@/data/restaurant";

export default function Home() {
  const featured = featuredMenuIds
    .map((id) => menu.find((item) => item.id === id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div>
      {/* Hero */}
      <section className="relative flex min-h-[85vh] items-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80&auto=format"
          alt="Intimate elegant dining room at Kebaya Dining Room"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center text-background sm:px-8">
          <p className="eyebrow">Classic Straits &amp; Indo-Chinese Cuisine</p>
          <h1 className="mt-4 font-heading text-5xl font-light sm:text-6xl md:text-7xl">
            Kebaya Dining Room
          </h1>
          <p className="mt-4 text-base text-background/80 sm:text-lg">
            A New Approach to Nyonya Fine Dining — George Town, Penang
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              render={<Link href="/menu" />}
              nativeButton={false}
              size="lg"
              className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 sm:w-auto"
            >
              Order Online
            </Button>
            <Button
              render={<Link href="/reserve" />}
              nativeButton={false}
              size="lg"
              variant="outline"
              className="w-full border-brass bg-transparent text-background hover:bg-brass/10 hover:text-background sm:w-auto"
            >
              Reserve Your Seating
            </Button>
          </div>
        </div>
      </section>

      {/* Concept strip */}
      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-6 text-center sm:px-8">
          <p className="eyebrow justify-center">Our Concept</p>
          <p className="mt-4 font-heading text-2xl leading-relaxed text-foreground sm:text-3xl">
            Kebaya Dining Room is a contemporary take on Classic Straits and
            Indo-Chinese cuisine — Nyonya heritage recipes reinterpreted with
            precision, served alongside a considered cocktail programme in an
            intimate private dining room, across two nightly seatings.
          </p>
        </div>
      </section>

      {/* Menu teaser */}
      <section className="bg-muted/40 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-2 text-center">
            <p className="eyebrow">From the Menu</p>
            <h2 className="font-heading text-3xl sm:text-4xl">Featured Dishes</h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((item) => (
              <DishCard key={item.id} item={item} />
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Button render={<Link href="/menu" />}
              nativeButton={false} variant="link" className="text-primary">
              View Full Menu →
            </Button>
          </div>
        </div>
      </section>

      {/* Our Story teaser */}
      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-2 md:items-center lg:px-8">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
            <Image
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&q=80&auto=format"
              alt="Heritage George Town shophouse architecture"
              fill
              sizes="(max-width: 768px) 100vw, 600px"
              className="object-cover"
            />
          </div>
          <div>
            <p className="eyebrow">Our Story</p>
            <h2 className="mt-3 font-heading text-3xl sm:text-4xl">
              A symbol of heritage, reimagined
            </h2>
            <p className="mt-4 text-muted-foreground">
              The kebaya has long stood for the craftsmanship and identity of
              the Peranakan community. We carry that same spirit into the
              dining room — honouring Straits heritage while giving it a
              contemporary, confident voice.
            </p>
            <Button render={<Link href="/our-story" />}
              nativeButton={false} className="mt-6 bg-primary text-primary-foreground hover:bg-primary/90">
              Read Our Story
            </Button>
          </div>
        </div>
      </section>

      {/* Seating session CTA */}
      <section className="bg-primary py-16 text-primary-foreground sm:py-20">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 px-6 text-center sm:px-8">
          <CalendarClock className="size-8 text-brass" />
          <h2 className="font-heading text-3xl sm:text-4xl">
            Two Nightly Seatings — 6:00pm &amp; 8:00pm
          </h2>
          <p className="text-primary-foreground/80">Reservations required.</p>
          <Button
            render={<Link href="/reserve" />}
              nativeButton={false}
            size="lg"
            className="mt-2 bg-secondary text-secondary-foreground hover:bg-secondary/90"
          >
            Reserve Now
          </Button>
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-muted/40 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-2 text-center">
            <div className="flex items-center gap-1 text-brass">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-brass" />
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              {restaurant.rating}★ · {restaurant.reviewCount} reviews
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {reviews.map((review, i) => (
              <div
                key={i}
                className="rounded-2xl border border-blush/25 bg-card p-6 text-sm text-card-foreground"
              >
                {i === 0 && <ChefHat className="mb-3 size-5 text-brass" />}
                {i === 1 && <Star className="mb-3 size-5 text-brass" />}
                {i === 2 && <Wine className="mb-3 size-5 text-brass" />}
                <p className="italic text-muted-foreground">&ldquo;{review.quote}&rdquo;</p>
                <p className="mt-4 text-xs uppercase tracking-wide text-brass">
                  {review.author}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
