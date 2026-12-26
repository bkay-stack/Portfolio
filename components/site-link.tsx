"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

/** The site from left to right. Later pages slide in from the right. */
const pageOrder = ["/", "/about", "/portfolio", "/contact"];

type SiteLinkProps = ComponentProps<typeof Link> & { href: string };

/** A link that tells the page transition which way the visitor is going. */
export function SiteLink({ href, onNavigate, ...props }: SiteLinkProps) {
  const from = pageOrder.indexOf(usePathname());
  const to = pageOrder.indexOf(href.split("#")[0]);
  const changesPage = from !== -1 && to !== -1 && from !== to;

  // The router ignores a second click on the same "#section", so scroll there.
  function scrollToSection() {
    const { pathname, hash } = window.location;
    const [path, section] = href.split("#");
    if (section && hash === `#${section}` && (!path || path === pathname)) {
      document.getElementById(section)?.scrollIntoView();
    }
  }

  return (
    <Link
      href={href}
      onNavigate={(event) => {
        onNavigate?.(event);
        // A scroll still gliding here would carry on into the next page.
        if (changesPage) {
          window.scrollTo({ top: window.scrollY, behavior: "instant" });
          // The next page slides in, so it skips the entrance of a first load.
          delete document.documentElement.dataset.arriving;
          delete document.documentElement.dataset.intro;
        }
        scrollToSection();
      }}
      transitionTypes={
        changesPage ? [to > from ? "nav-forward" : "nav-back"] : undefined
      }
      {...props}
    />
  );
}
