import { ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { profile, socialLinks } from "@/constants";

/** Leads with the email once profile.email is set, and the first link until then. */
const callout = profile.email
  ? { lead: "Drop me an", label: "email", href: `mailto:${profile.email}` }
  : {
      lead: "Find me on",
      label: socialLinks[0].label,
      href: socialLinks[0].href,
    };

export function ContactCard() {
  return (
    <section
      aria-labelledby="contact-title"
      className="rise-group mx-auto w-full max-w-6xl px-4 py-8 md:px-8 md:py-16"
    >
      <div className="flex min-h-[540px] flex-col overflow-hidden rounded-[1rem] border border-ink bg-card shadow-[3px_3px_0_var(--ink-shadow)]">
        <Badge
          variant="outline"
          className="type-label mx-auto mt-8 h-auto gap-2 bg-muted px-4 py-1 uppercase"
        >
          <span aria-hidden="true" className="size-2 rounded-full bg-highlight" />
          Contact
        </Badge>

        <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 py-16 text-center">
          <h1 id="contact-title" className="type-display text-balance">
            {callout.lead}{" "}
            <a
              href={callout.href}
              {...(!profile.email && {
                target: "_blank",
                rel: "noopener noreferrer",
              })}
              className="rounded-sm text-primary underline decoration-2 underline-offset-8 outline-offset-4 transition-colors duration-120 hover:text-highlight active:text-highlight focus-visible:outline-2 focus-visible:outline-ring"
            >
              {callout.label}
            </a>
          </h1>
          <p className="type-label text-muted-foreground uppercase">
            {profile.email && `${profile.email} · `}
            {profile.location}
          </p>
        </div>

        {/* Cells grow to fill the row, so any number of links looks complete. */}
        <nav
          aria-label="Social links"
          className="flex flex-wrap gap-px border-t border-ink bg-border"
        >
          {socialLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="nudge-icon type-body flex min-w-56 flex-1 items-center justify-between gap-4 bg-inset p-6 transition-colors duration-120 hover:bg-secondary active:bg-secondary focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-ring"
            >
              {link.label}
              <ArrowUpRight aria-hidden="true" className="size-4 text-primary" />
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
