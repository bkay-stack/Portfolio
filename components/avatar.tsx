import Image from "next/image";
import { ViewTransition } from "react";

import { profile } from "@/constants";
import { cn } from "@/lib/utils";

/** The framed portrait. It travels between the pages that show it. */
export function Avatar({ className }: { className?: string }) {
  return (
    <ViewTransition name="avatar" share="morph" default="none">
      <div
        className={cn(
          "press-ink tilt-ink cursor-pointer border border-ink bg-card p-1 [--ink-depth:3px]",
          className,
        )}
      >
        <Image
          src="/images/kevin-avatar.png"
          alt={`Illustrated portrait of ${profile.name}`}
          width={128}
          height={128}
          loading="eager"
          className="size-full rounded-[inherit] object-cover"
        />
      </div>
    </ViewTransition>
  );
}
