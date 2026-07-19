"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { MenuItem } from "@/data/menu";

export type CartLine = {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
};

type CartState = {
  items: CartLine[];
  isOpen: boolean;
  addItem: (item: MenuItem, quantity?: number) => void;
  removeItem: (id: string) => void;
  setQuantity: (id: string, quantity: number) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
  setOpen: (open: boolean) => void;
};

export const SERVICE_CHARGE_RATE = 0.1;

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,
      addItem: (item, quantity = 1) =>
        set((state) => {
          const existing = state.items.find((line) => line.id === item.id);
          if (existing) {
            return {
              items: state.items.map((line) =>
                line.id === item.id
                  ? { ...line, quantity: line.quantity + quantity }
                  : line
              ),
            };
          }
          return {
            items: [
              ...state.items,
              {
                id: item.id,
                name: item.name,
                price: item.price,
                image: item.image,
                quantity,
              },
            ],
          };
        }),
      removeItem: (id) =>
        set((state) => ({ items: state.items.filter((line) => line.id !== id) })),
      setQuantity: (id, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter((line) => line.id !== id)
              : state.items.map((line) =>
                  line.id === id ? { ...line, quantity } : line
                ),
        })),
      clear: () => set({ items: [] }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      setOpen: (open) => set({ isOpen: open }),
    }),
    {
      name: "kebaya-cart",
      partialize: (state) => ({ items: state.items }),
    }
  )
);

export function cartTotals(items: CartLine[]) {
  const subtotal = items.reduce((sum, line) => sum + line.price * line.quantity, 0);
  const serviceCharge = subtotal * SERVICE_CHARGE_RATE;
  const total = subtotal + serviceCharge;
  const itemCount = items.reduce((sum, line) => sum + line.quantity, 0);
  return { subtotal, serviceCharge, total, itemCount };
}
