import { z } from "zod";

export const reservationSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email address"),
  date: z.date({ error: "Please select a date" }),
  seatingSession: z.enum(["6:00pm", "8:00pm"], {
    error: "Please select a seating session",
  }),
  mealPeriod: z.literal("Dinner"),
  partySize: z.string().min(1, "Please select a party size"),
  occasion: z.string().optional(),
  specialRequests: z.string().optional(),
});

export type ReservationFormValues = z.infer<typeof reservationSchema>;

export const checkoutSchema = z
  .object({
    fullName: z.string().min(2, "Please enter your full name"),
    phone: z.string().min(7, "Please enter a valid phone number"),
    email: z.string().email("Please enter a valid email address"),
    fulfillment: z.enum(["Pickup", "Delivery"]),
    street: z.string().optional(),
    unit: z.string().optional(),
    city: z.string().optional(),
    postcode: z.string().optional(),
    date: z.date({ error: "Please select a date" }),
    time: z.string().min(1, "Please select a time"),
    instructions: z.string().optional(),
    paymentMethod: z.enum(["Pay at counter", "Card on file"]),
  })
  .refine(
    (data) =>
      data.fulfillment !== "Delivery" ||
      (data.street && data.street.length > 0 && data.city && data.postcode),
    {
      message: "Please complete the delivery address",
      path: ["street"],
    }
  );

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;
