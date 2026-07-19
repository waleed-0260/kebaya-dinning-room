"use client";

import { useCartStore, cartTotals } from "@/context/cart-context";
import { Button } from "@/components/ui/button";

export function MenuStickyBar() {
  const items = useCartStore((state) => state.items);
  const openCart = useCartStore((state) => state.open);
  const { itemCount, total } = cartTotals(items);

  if (itemCount === 0) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-blush/25 bg-background/95 p-3 backdrop-blur md:hidden">
      <Button
        onClick={() => openCart()}
        className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
      >
        View Order ({itemCount} items · RM {total.toFixed(2)})
      </Button>
    </div>
  );
}
