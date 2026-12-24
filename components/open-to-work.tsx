import { SiteLink } from "@/components/site-link";
import { profile } from "@/constants";
import { cn } from "@/lib/utils";

/** Shows while `profile.available` is true, and leads to the contact page. */
export function OpenToWork({ className }: { className?: string }) {
  if (!profile.available) return null;

  return (
    <SiteLink
      href="/contact"
      className={cn(
        "press-ink type-label inline-flex h-8 items-center gap-2 rounded-full border border-ink bg-card px-3 max-[359px]:px-2 whitespace-nowrap uppercase [--ink-depth:0px] hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="status-dot size-2 rounded-full bg-available text-available"
      />
      Open to work
    </SiteLink>
  );
}
