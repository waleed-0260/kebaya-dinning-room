import type { Metadata } from "next";
import { Camera } from "lucide-react";
import { ComingSoon } from "@/components/coming-soon";

export const metadata: Metadata = {
  title: "Gallery — Kebaya Dining Room",
};

export default function GalleryPage() {
  return (
    <ComingSoon
      icon={Camera}
      heading="Gallery coming soon"
      supportingText="We're curating a collection of the dining room, our dishes, and the details that make an evening at Kebaya memorable."
      backHref="/"
      backLabel="Back to Home"
      backgroundImage="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=1600&q=80&auto=format"
    />
  );
}
