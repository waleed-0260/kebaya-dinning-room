"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { CalendarIcon, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { checkoutSchema, type CheckoutFormValues } from "@/lib/validations";
import { cn } from "@/lib/utils";
import { useCartStore, cartTotals, SERVICE_CHARGE_RATE } from "@/context/cart-context";

const timeSlots = [
  "5:30 PM",
  "6:00 PM",
  "6:30 PM",
  "7:00 PM",
  "7:30 PM",
  "8:00 PM",
  "8:30 PM",
];

function generateOrderNumber() {
  return `KDR-${Math.floor(100000 + Math.random() * 900000)}`;
}

export function CheckoutForm() {
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clear);
  const { subtotal, serviceCharge, total } = cartTotals(items);

  const [confirmation, setConfirmation] = useState<{
    orderNumber: string;
    values: CheckoutFormValues;
  } | null>(null);

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fulfillment: "Pickup",
      paymentMethod: "Pay at counter",
      time: "",
    },
  });

  const fulfillment = watch("fulfillment");

  function onSubmit(values: CheckoutFormValues) {
    // TODO: connect to backend
    // TODO: integrate payment gateway
    const orderNumber = generateOrderNumber();
    setConfirmation({ orderNumber, values });
    clearCart();
  }

  if (confirmation) {
    return (
      <Card className="border-blush/25 p-8">
        <div className="flex flex-col items-center gap-3 text-center">
          <CheckCircle2 className="size-10 text-primary" />
          <h2 className="font-heading text-2xl">Order Placed</h2>
          <p className="text-sm text-muted-foreground">
            Order #{confirmation.orderNumber} — we&apos;ll contact you shortly to
            confirm.
          </p>
        </div>
        <dl className="mt-6 grid gap-2 text-sm">
          <Row label="Name" value={confirmation.values.fullName} />
          <Row label="Phone" value={confirmation.values.phone} />
          <Row label="Fulfillment" value={confirmation.values.fulfillment} />
          <Row
            label="Date & Time"
            value={`${format(confirmation.values.date, "PPP")} · ${confirmation.values.time}`}
          />
          <Row label="Payment" value={confirmation.values.paymentMethod} />
        </dl>
      </Card>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full Name" error={errors.fullName?.message}>
          <Input {...register("fullName")} placeholder="Your name" />
        </Field>
        <Field label="Phone Number" error={errors.phone?.message}>
          <Input {...register("phone")} placeholder="+60 1X-XXX XXXX" />
        </Field>
      </div>

      <Field label="Email" error={errors.email?.message}>
        <Input type="email" {...register("email")} placeholder="you@example.com" />
      </Field>

      <Field label="Fulfillment">
        <Controller
          control={control}
          name="fulfillment"
          render={({ field }) => (
            <RadioGroup
              className="grid-cols-2"
              value={field.value}
              onValueChange={field.onChange}
            >
              {(["Pickup", "Delivery"] as const).map((option) => (
                <Label
                  key={option}
                  className={cn(
                    "flex cursor-pointer items-center gap-2 rounded-lg border border-input p-3 text-sm has-data-checked:border-primary has-data-checked:bg-primary/5"
                  )}
                >
                  <RadioGroupItem value={option} />
                  {option}
                </Label>
              ))}
            </RadioGroup>
          )}
        />
      </Field>

      {fulfillment === "Delivery" && (
        <div className="grid gap-4 rounded-lg border border-blush/25 p-4 sm:grid-cols-2">
          <Field label="Street Address" error={errors.street?.message} className="sm:col-span-2">
            <Input {...register("street")} placeholder="Street address" />
          </Field>
          <Field label="Unit (optional)">
            <Input {...register("unit")} placeholder="Unit / floor" />
          </Field>
          <Field label="City" error={errors.city?.message}>
            <Input {...register("city")} placeholder="City" />
          </Field>
          <Field label="Postcode" error={errors.postcode?.message}>
            <Input {...register("postcode")} placeholder="Postcode" />
          </Field>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Preferred Date" error={errors.date?.message}>
          <Controller
            control={control}
            name="date"
            render={({ field }) => (
              <Popover>
                <PopoverTrigger
                  render={
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full justify-start font-normal"
                    />
                  }
                >
                  <CalendarIcon className="size-4" />
                  {field.value ? format(field.value, "PPP") : "Select a date"}
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={field.value}
                    onSelect={field.onChange}
                    disabled={{ before: new Date() }}
                  />
                </PopoverContent>
              </Popover>
            )}
          />
        </Field>

        <Field label="Preferred Time" error={errors.time?.message}>
          <Controller
            control={control}
            name="time"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a time" />
                </SelectTrigger>
                <SelectContent>
                  {timeSlots.map((slot) => (
                    <SelectItem key={slot} value={slot}>
                      {slot}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </Field>
      </div>

      <Field label="Special Instructions (optional)">
        <Textarea
          {...register("instructions")}
          placeholder="Allergies, delivery notes, etc."
          rows={3}
        />
      </Field>

      <Field label="Payment Method">
        <Controller
          control={control}
          name="paymentMethod"
          render={({ field }) => (
            <RadioGroup
              className="grid-cols-2"
              value={field.value}
              onValueChange={field.onChange}
            >
              {(["Pay at counter", "Card on file"] as const).map((option) => (
                <Label
                  key={option}
                  className={cn(
                    "flex cursor-pointer items-center gap-2 rounded-lg border border-input p-3 text-sm has-data-checked:border-primary has-data-checked:bg-primary/5"
                  )}
                >
                  <RadioGroupItem value={option} />
                  {option}
                </Label>
              ))}
            </RadioGroup>
          )}
        />
      </Field>

      <Separator />

      <div className="flex flex-col gap-1.5 text-sm">
        <div className="flex justify-between text-muted-foreground">
          <span>Subtotal</span>
          <span>RM {subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-muted-foreground">
          <span>Service Charge ({(SERVICE_CHARGE_RATE * 100).toFixed(0)}%)</span>
          <span>RM {serviceCharge.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-base font-semibold">
          <span>Total</span>
          <span>RM {total.toFixed(2)}</span>
        </div>
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={items.length === 0}
        className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
      >
        Place Order
      </Button>
    </form>
  );
}

function Field({
  label,
  error,
  children,
  className,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <Label>{label}</Label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-blush/15 py-1.5">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-medium">{value}</dd>
    </div>
  );
}
