import { NavLinks } from "@/components/nav-links";
import { OpenToWork } from "@/components/open-to-work";
import { SiteLink } from "@/components/site-link";
import { ThemeToggle } from "@/components/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { profile } from "@/constants";

export function Navbar() {
  return (
    <header className="site-header sticky top-0 z-30 border-b bg-background">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-2 gap-y-3 px-4 py-3 md:gap-x-4 md:px-8 md:py-4">
        <SiteLink
          href="/"
          aria-label={`${profile.name}, back to the landing page`}
          className="logo-ink type-label-lg inline-flex items-center gap-2 rounded-sm uppercase outline-offset-4 focus-visible:outline-2 focus-visible:outline-ring"
        >
          <span aria-hidden="true" className="wiggle-art size-3 border border-ink bg-highlight" />
          <span>{profile.name}</span>
          <span className="font-medium text-muted-foreground">/</span>
          <span className="text-primary">FE</span>
        </SiteLink>

        <NavLinks />

        <div className="flex items-center gap-2">
          <Badge
            variant="outline"
            className="type-label hidden h-auto bg-card px-4 py-1 uppercase lg:inline-flex"
          >
            {profile.city}
          </Badge>
          <OpenToWork />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
