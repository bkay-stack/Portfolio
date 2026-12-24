import { ArrowLeft, Mail } from "lucide-react";

import { CtaLink } from "@/components/cta-link";
import { profile, socialLinks } from "@/constants";

export function Footer() {
  return (
    <footer className="border-t border-ink bg-inset">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 py-8 md:flex-row md:items-center md:px-8">
        <div className="flex flex-col gap-1">
          <p className="type-title-lg">Write me a line</p>
          <p className="type-label text-muted-foreground uppercase">
            {profile.name} · {profile.location}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <CtaLink href="/contact" className="rounded-full">
            <Mail aria-hidden="true" />
            Get in touch
          </CtaLink>
          {socialLinks.map((link) => (
            <CtaLink
              key={link.href}
              href={link.href}
              variant="outline"
              className="rounded-full px-4 text-xs font-medium"
            >
              {link.label}
            </CtaLink>
          ))}
          <CtaLink
            href="/"
            variant="outline"
            className="rounded-full px-4 text-xs font-medium"
          >
            <ArrowLeft aria-hidden="true" />
            Back to intro
          </CtaLink>
        </div>
      </div>
    </footer>
  );
}
