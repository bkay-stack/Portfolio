import { ArrowRight, Globe, MapPin } from "lucide-react";
import Image from "next/image";

import { CtaLink } from "@/components/cta-link";
import { Badge } from "@/components/ui/badge";
import { heroFacts, profile } from "@/constants";

const pill =
  "type-label h-auto gap-2 border-ink bg-muted px-4 py-1 uppercase [&>svg]:size-4!";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="mx-auto w-full max-w-6xl px-4 py-8 md:px-8 md:py-16"
    >
      <div className="flex flex-col items-center gap-8 rounded-[1rem] border border-ink bg-card p-5 text-center shadow-[3px_3px_0_var(--ink-shadow)] sm:p-8 md:p-12">
        <div className="flex w-full flex-wrap items-center justify-between gap-4">
          <Badge variant="outline" className={pill}>
            <MapPin aria-hidden="true" className="text-primary" />
            Based in {profile.city}
          </Badge>
          {profile.availability && (
            <Badge variant="outline" className={pill}>
              <Globe aria-hidden="true" className="text-highlight" />
              {profile.availability}
            </Badge>
          )}
        </div>

        <div className="relative mt-2">
          <Image
            src="/images/kevin-avatar.png"
            alt={`Illustrated portrait of ${profile.name}`}
            width={128}
            height={128}
            loading="eager"
            className="size-28 rounded-full border-2 border-ink object-cover shadow-[2px_2px_0_var(--ink-shadow)] md:size-32"
          />
          <p className="type-title absolute -right-12 bottom-2 inline-flex items-center gap-1 rounded-full border border-ink bg-card px-4 py-1 shadow-[2px_2px_0_var(--ink-shadow)] dark:bg-secondary">
            {profile.name}
            <span aria-hidden="true" className="size-2 rounded-full bg-highlight" />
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
          <CtaLink
            href="#work"
            variant="outline"
            className="rounded-full dark:bg-muted"
          >
            View work
          </CtaLink>
        </div>

        {/* The 1px gaps show the border color through as cell dividers. */}
        <dl className="grid w-full grid-cols-1 gap-px overflow-hidden rounded-sm border bg-border text-left min-[420px]:grid-cols-2 lg:grid-cols-4">
          {heroFacts.map((fact) => (
            <div key={fact.label} className="flex flex-col gap-1 bg-inset p-4">
              <dt className="type-label text-muted-foreground uppercase">
                {fact.label}
              </dt>
              <dd className="type-label-lg uppercase">
                {fact.highlight ? (
                  <Badge className="type-label h-auto border-highlight bg-accent px-2 py-1 text-accent-foreground">
                    {fact.value}
                  </Badge>
                ) : (
                  fact.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
