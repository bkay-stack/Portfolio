import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export function Section({ className, ...props }: ComponentProps<"section">) {
  return (
    <section
      className={cn(
        "reveal-group mx-auto flex w-full max-w-6xl flex-col gap-8 border-t px-4 py-12 md:px-8 md:py-16",
        className,
      )}
      {...props}
    />
  );
}
