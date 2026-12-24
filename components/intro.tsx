import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { CtaLink } from "@/components/cta-link";
import { ThemeToggle } from "@/components/theme-toggle";
import { buttonVariants } from "@/components/ui/button";
import { intro, introLinks, profile } from "@/constants";
import { cn } from "@/lib/utils";

export function Intro() {
  return (
    <>
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-4 md:px-8 md:py-6">
        <Link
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
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {introLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="type-label rounded-sm text-muted-foreground outline-offset-4 transition-colors duration-120 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle className="rounded-sm" />
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "press-ink rounded-sm border-ink bg-card px-4 font-mono text-xs tracking-[0.8px] [--ink-depth:0px] hover:bg-secondary dark:border-ink dark:bg-card dark:hover:bg-secondary",
            )}
          >
            Contact me
          </Link>
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center px-4 py-12 text-center md:px-8 md:py-16">
        <div className="rise-group flex max-w-3xl flex-col items-center gap-6">
          <div className="flex flex-col items-center gap-2">
            <div className="press-ink tilt-ink border border-ink bg-card p-1 [--ink-depth:3px]">
              <Image
                src="/images/kevin-avatar.png"
                alt={`Illustrated portrait of ${profile.name}`}
                width={112}
                height={112}
                loading="eager"
                className="size-24 rounded-sm object-cover md:size-28"
              />
            </div>
            <p className="type-label text-muted-foreground">
              {profile.name} · {profile.city}
            </p>
          </div>

          <div className="flex flex-col items-center gap-4">
            <h1 className="type-display text-balance">
              {intro.headline.lead}{" "}
              <span className="text-primary">{intro.headline.emphasis}</span>.
            </h1>
            <p className="type-body-lg max-w-xl text-pretty text-muted-foreground">
              {intro.text}
            </p>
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
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
          {intro.tags.map((tag) => (
            <li
              key={tag.label}
              className={cn(
                "type-label",
                tag.highlight ? "text-highlight" : "text-muted-foreground",
              )}
            >
              #{tag.label}
            </li>
          ))}
        </ul>
      </footer>
    </>
  );
}
