import type { Metadata } from "next";
import { CalendarClock } from "lucide-react";
import { ComingSoon } from "@/components/coming-soon";

export const metadata: Metadata = {
  title: "Events — Kebaya Dining Room",
};

export default function EventsPage() {
  return (
    <ComingSoon
      icon={CalendarClock}
      heading="Private dining & events page coming soon"
      supportingText="In the meantime, enquiries about our private dining room and event bookings can be made by phone."
      backHref="/our-story"
      backLabel="Back to Our Story"
      backgroundImage="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&q=80&auto=format"
    />
  );
}
