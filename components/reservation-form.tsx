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
import { reservationSchema, type ReservationFormValues } from "@/lib/validations";
import { cn } from "@/lib/utils";
import Link from "next/link";

const occasions = ["Birthday", "Anniversary", "Business", "Celebration", "Other"];
const partySizes = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10+"];

export function ReservationForm() {
  const [submitted, setSubmitted] = useState<ReservationFormValues | null>(null);

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm<ReservationFormValues>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      mealPeriod: "Dinner",
      seatingSession: undefined,
      partySize: "",
      occasion: "",
    },
  });

  const partySize = watch("partySize");

  function onSubmit(values: ReservationFormValues) {
    // TODO: connect to backend
    setSubmitted(values);
  }

  if (submitted) {
    return (
      <Card className="border-blush/25 p-8">
        <div className="flex flex-col items-center gap-3 text-center">
          <CheckCircle2 className="size-10 text-primary" />
          <h2 className="font-heading text-2xl">Reservation request received</h2>
          <p className="text-sm text-muted-foreground">
            Our team will confirm your seating session shortly.
          </p>
        </div>
        <dl className="mt-6 grid gap-2 text-sm">
          <Row label="Name" value={submitted.fullName} />
          <Row label="Phone" value={submitted.phone} />
          <Row label="Email" value={submitted.email} />
          <Row label="Date" value={format(submitted.date, "PPP")} />
          <Row label="Seating" value={submitted.seatingSession} />
          <Row label="Party Size" value={submitted.partySize} />
          {submitted.occasion && <Row label="Occasion" value={submitted.occasion} />}
          {submitted.specialRequests && (
            <Row label="Special Requests" value={submitted.specialRequests} />
          )}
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

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Date" error={errors.date?.message}>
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

        <Field label="Meal Period">
          <Select defaultValue="Dinner" disabled>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Dinner" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Dinner">Dinner</SelectItem>
            </SelectContent>
          </Select>
          <p className="mt-1 text-xs text-muted-foreground">
            Kebaya currently serves dinner only.
          </p>
        </Field>
      </div>

      <Field label="Seating Session" error={errors.seatingSession?.message}>
        <Controller
          control={control}
          name="seatingSession"
          render={({ field }) => (
            <RadioGroup
              className="grid-cols-2"
              value={field.value ?? ""}
              onValueChange={field.onChange}
            >
              {(["6:00pm", "8:00pm"] as const).map((session, i) => (
                <Label
                  key={session}
                  className={cn(
                    "flex cursor-pointer items-center gap-2 rounded-lg border border-input p-3 text-sm has-data-checked:border-primary has-data-checked:bg-primary/5"
                  )}
                >
                  <RadioGroupItem value={session} />
                  Session {i + 1} — {session}
                </Label>
              ))}
            </RadioGroup>
          )}
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Party Size" error={errors.partySize?.message}>
          <Controller
            control={control}
            name="partySize"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select party size" />
                </SelectTrigger>
                <SelectContent>
                  {partySizes.map((size) => (
                    <SelectItem key={size} value={size}>
                      {size} {size === "1" ? "guest" : "guests"}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {partySize === "10+" && (
            <p className="mt-1 text-xs text-muted-foreground">
              For 10+ guests, please{" "}
              <Link href="/our-story" className="underline text-primary">
                enquire about the private dining room
              </Link>
              .
            </p>
          )}
        </Field>

        <Field label="Occasion (optional)">
          <Controller
            control={control}
            name="occasion"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select an occasion" />
                </SelectTrigger>
                <SelectContent>
                  {occasions.map((occasion) => (
                    <SelectItem key={occasion} value={occasion}>
                      {occasion}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </Field>
      </div>

      <Field label="Special Requests (optional)">
        <Textarea
          {...register("specialRequests")}
          placeholder="Dietary notes, seating preference, cocktail preferences..."
          rows={4}
        />
      </Field>

      <Button
        type="submit"
        size="lg"
        className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
      >
        Request Reservation
      </Button>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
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
