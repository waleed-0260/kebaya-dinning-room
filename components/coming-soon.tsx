import Link from "next/link";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ComingSoon({
  icon: Icon,
  heading,
  supportingText,
  backHref,
  backLabel,
  backgroundImage,
}: {
  icon: LucideIcon;
  heading: string;
  supportingText: string;
  backHref: string;
  backLabel: string;
  backgroundImage: string;
}) {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-ink">
      <Image
        src={backgroundImage}
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-20"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/80 to-ink" />
      <div className="relative z-10 mx-auto flex max-w-lg flex-col items-center gap-5 px-6 text-center text-background">
        <div className="flex size-16 items-center justify-center rounded-full border border-brass/40 bg-brass/10">
          <Icon className="size-7 text-brass" />
        </div>
        <h1 className="font-heading text-3xl sm:text-4xl">{heading}</h1>
        <p className="text-sm text-background/70">{supportingText}</p>
        <Button
          render={<Link href={backHref} />}
          nativeButton={false}
          className="mt-2 bg-primary text-primary-foreground hover:bg-primary/90"
        >
          {backLabel}
        </Button>
      </div>
    </section>
  );
}
