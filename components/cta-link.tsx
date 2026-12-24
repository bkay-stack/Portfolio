import Link from "next/link";
import type { ComponentProps } from "react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type CtaLinkProps = ComponentProps<typeof Link> & {
  href: string;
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
    <Link
      {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
      className={cn(
        buttonVariants({ variant: variant === "primary" ? "default" : "outline" }),
        "h-auto gap-2 rounded-sm border-ink bg-clip-border px-6 py-2 font-mono text-[0.8125rem] leading-6 font-semibold tracking-[0.6px] duration-120",
        variant === "primary"
          ? "shadow-[2px_2px_0_var(--ink-shadow)] hover:-translate-y-0.5 hover:bg-primary motion-reduce:transform-none motion-reduce:transition-none"
          : "bg-card hover:bg-secondary dark:border-ink dark:bg-card dark:hover:bg-secondary",
        className,
      )}
      {...props}
    />
  );
}
