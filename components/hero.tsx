import { ArrowRight } from "lucide-react";
import Image from "next/image";

import { CtaLink } from "@/components/cta-link";
import { profile } from "@/constants";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="rise-group mx-auto flex w-full max-w-6xl flex-col items-center gap-8 px-4 py-16 text-center md:px-8 md:py-24"
    >
      <div className="flex flex-col items-center gap-6">
        <div className="press-ink tilt-ink rounded-[1rem] border border-ink bg-card p-1 [--ink-depth:3px]">
          <Image
            src="/images/kevin-avatar.png"
            alt={`Illustrated portrait of ${profile.name}`}
            width={128}
            height={128}
            loading="eager"
            className="size-28 rounded-[0.75rem] object-cover md:size-32"
          />
        </div>
        <p className="inline-flex items-center gap-2 rounded-full border bg-card px-4 py-1.5 leading-6 shadow-[2px_2px_0_var(--ink-shadow)]">
          <span className="wave-once type-label rounded-full bg-accent px-2 py-0.5 text-accent-foreground">
            Hey!
          </span>
          <span>
            I&apos;m <strong className="font-semibold">{profile.name}</strong>
          </span>
        </p>
      </div>

      <div className="flex max-w-3xl flex-col items-center gap-4">
        <h1 id="hero-title" className="type-display text-balance">
          {profile.headline.lead}{" "}
          <span className="text-primary">{profile.headline.emphasis}</span>.
        </h1>
        <p className="type-body-lg max-w-prose text-pretty text-muted-foreground">
          {profile.about}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <CtaLink href="/contact" className="rounded-full px-8">
          Get in touch
          <ArrowRight aria-hidden="true" />
        </CtaLink>
        <CtaLink href="#work" variant="outline" className="rounded-full">
          View work
        </CtaLink>
      </div>
    </section>
  );
}
