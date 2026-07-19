"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu as MenuIcon, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useCartStore, cartTotals } from "@/context/cart-context";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/our-story", label: "Our Story" },
  { href: "/gallery", label: "Gallery" },
  { href: "/events", label: "Events" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const items = useCartStore((state) => state.items);
  const openCart = useCartStore((state) => state.open);
  const { itemCount } = cartTotals(items);

  return (
    <header className="sticky top-0 z-40 border-b border-blush/25 bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="font-heading text-lg font-medium tracking-[0.2em] text-brass uppercase"
        >
          Kebaya Dining Room
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative py-1 text-sm font-medium tracking-wide text-foreground/80 transition-colors hover:text-primary",
                  active && "text-primary after:absolute after:inset-x-0 after:-bottom-[21px] after:h-0.5 after:bg-brass"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            render={<Link href="/reserve" />}
              nativeButton={false}
            variant="default"
            className="hidden bg-primary text-primary-foreground hover:bg-primary/90 sm:inline-flex"
          >
            Reserve Now
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label={`Open cart, ${itemCount} items`}
            className="relative"
            onClick={() => openCart()}
          >
            <ShoppingBag className="size-5" />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-secondary text-[10px] font-semibold text-secondary-foreground">
                {itemCount}
              </span>
            )}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="size-5" /> : <MenuIcon className="size-5" />}
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="border-t border-blush/25 bg-background px-4 py-4 md:hidden">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "block text-sm font-medium text-foreground/80",
                    pathname === link.href && "text-primary"
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Button
                render={<Link href="/reserve" onClick={() => setMobileOpen(false)} />}
                nativeButton={false}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Reserve Now
              </Button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
