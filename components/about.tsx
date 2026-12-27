import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Avatar } from "@/components/avatar";
import { CtaLink } from "@/components/cta-link";
import { Headline } from "@/components/headline";
import { Paragraph } from "@/components/paragraph";
import { about } from "@/constants";

export function About() {
  const [opening, ...story] = about.text;

  return (
    <section
      aria-labelledby="about-title"
      className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-10 px-4 py-12 md:px-8 md:py-16"
    >
      <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:gap-10">
        <Avatar className="size-26.5 shrink-0 rounded-[1rem] md:size-34.5" />
        <div className="flex flex-col items-start gap-4">
          <p className="type-label text-primary uppercase">About me</p>
          <h1 id="about-title" className="type-display text-balance">
            <Headline {...about.headline} />
          </h1>
        </div>
      </div>

      <div className="grid items-start gap-10 md:grid-cols-3">
        <div className="flex flex-col items-start gap-5 text-pretty md:col-span-2">
          <Paragraph text={opening} className="type-title-lg" />
          {story.map((text, index) => (
            <Paragraph
              key={text}
              text={text}
              delay={350 + index * 100}
              className="type-body-lg text-muted-foreground"
            />
          ))}
          <div className="mt-3 flex flex-wrap items-center gap-4">
            <CtaLink href="/contact">
              Tell me your problem
              <ArrowRight aria-hidden="true" />
            </CtaLink>
            <CtaLink href="/portfolio#work" variant="outline">
              See my work
            </CtaLink>
          </div>
        </div>

        <aside
          aria-labelledby="about-now"
          className="press-ink flex cursor-pointer flex-col items-start gap-3 border border-ink bg-card p-6 [--ink-depth:3px]"
        >
          <p className="type-label text-highlight uppercase">
            Currently building
          </p>
          <h2 id="about-now" className="type-headline">
            {about.now.title}
          </h2>
          <Paragraph
            text={about.now.text}
            delay={350}
            className="text-pretty text-muted-foreground"
          />
          <CtaLink href={about.now.href} variant="outline" className="mt-2 px-4">
            Visit {about.now.title}
            <ArrowUpRight aria-hidden="true" />
          </CtaLink>
        </aside>
      </div>
    </section>
  );
}
