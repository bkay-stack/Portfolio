"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { navLinks } from "@/constants";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";

const sectionIds = navLinks.flatMap((link) => link.href.split("#")[1] ?? []);

export function NavLinks() {
  const pathname = usePathname();
  const activeSection = useActiveSection(sectionIds);

  return (
    <nav
      aria-label="Primary"
      className="order-last flex w-full items-center justify-between gap-1 rounded-full border border-ink bg-card p-1 md:order-none md:w-auto"
    >
      {navLinks.map((link) => {
        const [path, section] = link.href.split("#");
        const isActive =
          path === pathname && (!section || section === activeSection);

        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive ? (section ? "location" : "page") : undefined}
            className={cn(
              "type-label rounded-full px-2 py-2 uppercase transition-[color,background-color,scale] duration-120 motion-safe:active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:px-4 md:py-1",
              isActive
                ? "bg-primary text-primary-foreground"
                : "hover:bg-secondary",
            )}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
