"use client";

import { useState } from "react";
import Image from "next/image";
import { Minus, Plus } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/context/cart-context";
import type { MenuItem } from "@/data/menu";

export function DishCard({ item }: { item: MenuItem }) {
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);

  function handleAdd() {
    addItem(item, quantity);
    toast.success("Added to your order", { description: item.name });
    setQuantity(1);
  }

  return (
    <Card className="flex flex-col overflow-hidden border-blush/25 py-0">
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 768px) 100vw, 400px"
          className="object-cover"
        />
        {item.badge && (
          <Badge className="absolute left-3 top-3 bg-brass text-ink hover:bg-brass">
            {item.badge}
          </Badge>
        )}
      </div>
      <CardContent className="flex flex-1 flex-col gap-1.5 px-5 pt-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-heading text-lg leading-tight">{item.name}</h3>
          <span className="shrink-0 text-sm font-medium text-primary">
            RM {item.price.toFixed(2)}
          </span>
        </div>
        <p className="text-sm text-muted-foreground">{item.description}</p>
      </CardContent>
      <CardFooter className="flex items-center justify-between gap-3 border-t-0 bg-transparent px-5 pb-5">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon-sm"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
          >
            <Minus className="size-3" />
          </Button>
          <span className="w-5 text-center text-sm">{quantity}</span>
          <Button
            variant="outline"
            size="icon-sm"
            onClick={() => setQuantity((q) => q + 1)}
            aria-label="Increase quantity"
          >
            <Plus className="size-3" />
          </Button>
        </div>
        <Button
          onClick={handleAdd}
          size="sm"
          className="bg-primary text-primary-foreground hover:bg-primary/90"
        >
          Add to Order
        </Button>
      </CardFooter>
    </Card>
  );
}
