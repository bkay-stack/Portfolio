import { Mail } from "lucide-react";

import { CtaLink } from "@/components/cta-link";
import { contact, profile, socialLinks } from "@/constants";

export function Contact() {
  return (
    <section
      aria-labelledby="contact-title"
      className="rise-group mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between gap-16 px-4 pt-16 pb-8 md:px-8 md:pt-24"
    >
      <div className="flex flex-col items-start gap-4">
        <p className="type-label text-primary uppercase">Contact</p>
        <h1 id="contact-title" className="type-display max-w-3xl text-balance">
          {contact.headline.lead}{" "}
          <span className="text-primary">{contact.headline.emphasis}</span>
        </h1>
        <p className="type-body-lg max-w-xl text-pretty text-muted-foreground">
          {contact.text}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          {profile.email && (
            <CtaLink href={`mailto:${profile.email}`}>
              <Mail aria-hidden="true" />
              {profile.email}
            </CtaLink>
          )}
          {socialLinks.map((link) => (
            <CtaLink key={link.href} href={link.href} variant="outline">
              {link.label}
            </CtaLink>
          ))}
        </div>
      </div>

      <footer className="type-label flex flex-wrap justify-between gap-x-4 gap-y-2 border-t pt-6 text-muted-foreground uppercase">
        <p>
          {profile.name} / {profile.role}
        </p>
        <p>{profile.location}</p>
      </footer>
    </section>
  );
}
