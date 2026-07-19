import type { Metadata } from "next";
import { CheckoutForm } from "@/components/checkout-form";
import { OrderSummary } from "@/components/order-summary";

export const metadata: Metadata = {
  title: "Checkout — Kebaya Dining Room",
};

export default function CheckoutPage() {
  return (
    <div>
      <section className="bg-muted/40 py-14 text-center sm:py-16">
        <div className="mx-auto max-w-2xl px-6">
          <p className="eyebrow justify-center">Checkout</p>
          <h1 className="mt-3 font-heading text-4xl sm:text-5xl">
            Complete Your Order
          </h1>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.6fr_1fr] lg:px-8">
        <CheckoutForm />
        <div className="md:sticky md:top-24 md:h-fit">
          <OrderSummary />
        </div>
      </section>
    </div>
  );
}
