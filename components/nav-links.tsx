"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { SiteLink } from "@/components/site-link";
import { navLinks } from "@/constants";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";

const sectionIds = navLinks.flatMap((link) => link.href.split("#")[1] ?? []);

type Pill = { left: number; top: number; width: number; height: number };

export function NavLinks() {
  const pathname = usePathname();
  const activeSection = useActiveSection(sectionIds, pathname);
  const navRef = useRef<HTMLElement>(null);
  const [pill, setPill] = useState<Pill>();

  const activeHref = navLinks.find(({ href }) => {
    const [path, section] = href.split("#");
    return path === pathname && (!section || section === activeSection);
  })?.href;

  // Measures the active link, so one pill can glide from link to link.
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const observer = new ResizeObserver(() => {
      const link = nav.querySelector<HTMLElement>("[aria-current]");
      if (!link) return setPill(undefined);
      setPill({
        left: link.offsetLeft,
        top: link.offsetTop,
        width: link.offsetWidth,
        height: link.offsetHeight,
      });
    });
    observer.observe(nav);
    for (const link of nav.querySelectorAll("a")) observer.observe(link);
    return () => observer.disconnect();
  }, [activeHref]);

  return (
    <nav
      ref={navRef}
      aria-label="Primary"
      className="relative order-last flex w-full items-center justify-between gap-1 rounded-full border border-ink bg-card p-1 md:order-none md:w-auto"
    >
      {pill && (
        <span
          aria-hidden="true"
          className="nav-pill absolute top-0 left-0 rounded-full bg-primary"
          style={{
            width: pill.width,
            height: pill.height,
            translate: `${pill.left}px ${pill.top}px`,
          }}
        />
      )}
      {navLinks.map((link) => {
        const isActive = link.href === activeHref;

        return (
          <SiteLink
            key={link.href}
            href={link.href}
            aria-current={
              isActive ? (link.href.includes("#") ? "location" : "page") : undefined
            }
            className={cn(
              "type-label relative rounded-full px-2 py-2 uppercase transition-[color,background-color,scale] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-safe:active:scale-95 md:px-4 md:py-1",
              isActive ? "text-primary-foreground" : "hover:bg-secondary",
              // Until the pill is measured, the link draws its own.
              isActive && !pill && "bg-primary",
            )}
          >
            {link.label}
          </SiteLink>
        );
      })}
    </nav>
  );
}
