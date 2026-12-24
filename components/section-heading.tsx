import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  tone?: "primary" | "highlight";
};

export function SectionHeading({
  eyebrow,
  title,
  tone = "primary",
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-1">
      <p
        className={cn(
          "type-label uppercase",
          tone === "primary" ? "text-primary" : "text-highlight",
        )}
      >
        {eyebrow}
      </p>
      <h2 className="type-headline">{title}</h2>
    </div>
  );
}
