"use client";

import Link from "next/link";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { useCartStore, cartTotals, SERVICE_CHARGE_RATE } from "@/context/cart-context";

export function OrderSummary() {
  const items = useCartStore((state) => state.items);
  const { subtotal, serviceCharge, total } = cartTotals(items);

  if (items.length === 0) {
    return (
      <Card className="border-blush/25 p-6 text-center">
        <p className="text-sm text-muted-foreground">Your order is empty.</p>
        <Button render={<Link href="/menu" />}
              nativeButton={false} className="mt-4 bg-primary text-primary-foreground hover:bg-primary/90">
          Browse Menu
        </Button>
      </Card>
    );
  }

  return (
    <Card className="border-blush/25 p-6">
      <h2 className="font-heading text-lg">Order Summary</h2>
      <ul className="mt-4 flex flex-col gap-4">
        {items.map((line) => (
          <li key={line.id} className="flex items-center gap-3">
            <div className="relative size-12 shrink-0 overflow-hidden rounded-lg">
              <Image src={line.image} alt={line.name} fill sizes="48px" className="object-cover" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium leading-tight">{line.name}</p>
              <p className="text-xs text-muted-foreground">Qty {line.quantity}</p>
            </div>
            <span className="text-sm font-medium">RM {(line.price * line.quantity).toFixed(2)}</span>
          </li>
        ))}
      </ul>
      <Separator className="my-4" />
      <div className="flex flex-col gap-1.5 text-sm">
        <div className="flex justify-between text-muted-foreground">
          <span>Subtotal</span>
          <span>RM {subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-muted-foreground">
          <span>Service Charge ({(SERVICE_CHARGE_RATE * 100).toFixed(0)}%)</span>
          <span>RM {serviceCharge.toFixed(2)}</span>
        </div>
        <Separator className="my-1" />
        <div className="flex justify-between text-base font-semibold">
          <span>Total</span>
          <span>RM {total.toFixed(2)}</span>
        </div>
      </div>
    </Card>
  );
}
