import { ArrowRight } from "lucide-react";

import { Avatar } from "@/components/avatar";
import { CtaLink } from "@/components/cta-link";
import { Headline } from "@/components/headline";
import { OpenToWork } from "@/components/open-to-work";
import { Paragraph } from "@/components/paragraph";
import { SiteLink } from "@/components/site-link";
import { TechKeys } from "@/components/tech-keys";
import { ThemeToggle } from "@/components/theme-toggle";
import { buttonVariants } from "@/components/ui/button";
import { intro, introLinks, profile } from "@/constants";
import { cn } from "@/lib/utils";

export function Intro() {
  return (
    <>
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-4 md:px-8 md:py-6">
        <SiteLink
          href="/portfolio"
          className="logo-ink type-title inline-flex items-center gap-2 rounded-sm outline-offset-4 focus-visible:outline-2 focus-visible:outline-ring"
        >
          <span
            aria-hidden="true"
            className="press-ink type-label inline-flex size-8 items-center justify-center rounded-sm border border-ink bg-card text-primary [--ink-depth:0px]"
          >
            {profile.name.charAt(0)}
          </span>
          {profile.name}
        </SiteLink>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {introLinks.map((link) => (
            <SiteLink
              key={link.href}
              href={link.href}
              className="type-label rounded-sm text-muted-foreground outline-offset-4 transition-colors duration-120 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
            >
              {link.label}
            </SiteLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <OpenToWork className="rounded-sm" />
          <ThemeToggle className="rounded-sm" />
          <SiteLink
            href="/contact"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "press-ink hidden rounded-sm border-ink bg-card px-4 font-mono text-xs tracking-[0.8px] [--ink-depth:0px] hover:bg-secondary dark:border-ink dark:bg-card dark:hover:bg-secondary lg:inline-flex",
            )}
          >
            Contact me
          </SiteLink>
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center px-4 py-12 text-center md:px-8 md:py-8">
        <div className="flex max-w-3xl flex-col items-center gap-6">
          <div className="flex flex-col items-center gap-2">
            <Avatar className="size-26.5 md:size-30.5" />
            <p className="type-label text-muted-foreground">
              {profile.name} · {profile.city}
            </p>
          </div>

          <div className="flex flex-col items-center gap-4">
            <h1 className="type-display text-balance">
              <Headline {...intro.headline} />
            </h1>
            <div className="type-body-lg flex max-w-prose flex-col gap-3 text-balance text-muted-foreground">
              {intro.text.map((text) => (
                <Paragraph key={text} text={text} />
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
            <CtaLink href="/contact" className="px-8">
              Contact me
            </CtaLink>
            <CtaLink href="/portfolio" variant="outline" className="px-8">
              See portfolio
              <ArrowRight aria-hidden="true" />
            </CtaLink>
          </div>
        </div>
      </main>

      <footer className="mx-auto w-full max-w-5xl border-t border-border/60 px-4 py-8 md:px-8">
        <TechKeys names={intro.stack} />
      </footer>
    </>
  );
}
