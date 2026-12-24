import type { ComponentProps } from "react";

import { SiteLink } from "@/components/site-link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type CtaLinkProps = ComponentProps<typeof SiteLink> & {
  variant?: "primary" | "outline";
};

/** The design's inked button, as a link. Outside links open in a new tab. */
export function CtaLink({
  variant = "primary",
  className,
  ...props
}: CtaLinkProps) {
  const isExternal = props.href.startsWith("http");

  return (
    <SiteLink
      {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
      className={cn(
        buttonVariants({ variant: variant === "primary" ? "default" : "outline" }),
        "press-ink nudge-icon h-auto gap-2 rounded-sm border-ink bg-clip-border px-6 py-2 font-mono text-[0.8125rem] leading-6 font-semibold tracking-[0.6px]",
        variant === "primary"
          ? "hover:bg-primary"
          : "bg-card [--ink-depth:0px] hover:bg-secondary active:bg-secondary dark:border-ink dark:bg-card dark:hover:bg-secondary",
        className,
      )}
      {...props}
    />
  );
}
