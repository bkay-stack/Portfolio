"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { SiteLink } from "@/components/site-link";
import { navLinks } from "@/constants";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";

const sectionIds = navLinks.flatMap((link) => link.href.split("#")[1] ?? []);

const rowClass = "flex items-center justify-between p-1 md:gap-1";
// The smaller text keeps all the links on one line on very narrow phones.
const linkClass =
  "type-label rounded-full px-1.5 py-2 uppercase max-[359px]:text-[0.625rem] md:px-2 md:py-1 lg:px-4";

export function NavLinks() {
  const pathname = usePathname();
  const [activeSection, goTo] = useActiveSection(sectionIds, pathname);
  const navRef = useRef<HTMLElement>(null);
  const [clipPath, setClipPath] = useState<string>();

  const activeHref = navLinks.find(({ href }) => {
    const [path, section] = href.split("#");
    return path === pathname && (!section || section === activeSection);
  })?.href;

  // Measures the active link, so the highlight can glide from link to link.
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const observer = new ResizeObserver(() => {
      const link = nav.querySelector<HTMLElement>("[aria-current]");
      if (!link) return setClipPath(undefined);
      const { offsetTop: top, offsetLeft: left } = link;
      const right = nav.clientWidth - left - link.offsetWidth;
      const bottom = nav.clientHeight - top - link.offsetHeight;
      setClipPath(`inset(${top}px ${right}px ${bottom}px ${left}px round 99px)`);
    });
    observer.observe(nav);
    for (const link of nav.querySelectorAll("a")) observer.observe(link);
    return () => observer.disconnect();
  }, [activeHref]);

  // While a page slides, the browser sends clicks on the navbar to the page
  // underneath. Hand them back, so quick clicks are never lost.
  useEffect(() => {
    function rescueClick(event: MouseEvent) {
      const nav = navRef.current;
      if (!event.isTrusted || !nav || nav.contains(event.target as Node)) return;

      const link = [...nav.querySelectorAll("a")].find((item) => {
        const box = item.getBoundingClientRect();
        return (
          event.clientX >= box.left &&
          event.clientX <= box.right &&
          event.clientY >= box.top &&
          event.clientY <= box.bottom
        );
      });
      if (!link) return;
      event.preventDefault();
      event.stopPropagation();
      link.click();
    }

    document.addEventListener("click", rescueClick, true);
    return () => document.removeEventListener("click", rescueClick, true);
  }, []);

  return (
    <nav
      ref={navRef}
      aria-label="Primary"
      className={cn(
        rowClass,
        "relative order-last w-full cursor-pointer rounded-full border border-ink bg-card md:order-none md:w-auto",
      )}
    >
      {navLinks.map((link) => {
        const section = link.href.split("#")[1];
        const isActive = link.href === activeHref;

        return (
          <SiteLink
            key={link.href}
            href={link.href}
            onNavigate={() => section && goTo(section)}
            aria-current={isActive ? (section ? "location" : "page") : undefined}
            className={cn(
              linkClass,
              "transition-colors duration-120 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              !isActive && "hover:bg-secondary",
              // Until the highlight is measured, the link draws its own.
              isActive && !clipPath && "bg-primary text-primary-foreground",
            )}
          >
            {link.label}
          </SiteLink>
        );
      })}

      {/* A highlighted copy of the row, cut down to the active link. The words
          stay put while the cut moves, so they are readable all the way. */}
      {clipPath && (
        <div
          aria-hidden="true"
          className={cn(
            rowClass,
            "nav-highlight pointer-events-none absolute inset-0 bg-primary text-primary-foreground select-none",
          )}
          style={{ clipPath }}
        >
          {navLinks.map((link) => (
            <span key={link.href} className={linkClass}>
              {link.label}
            </span>
          ))}
        </div>
      )}
    </nav>
  );
}
