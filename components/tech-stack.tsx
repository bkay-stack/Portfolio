import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { skillGroups } from "@/constants";
import { cn } from "@/lib/utils";

export function TechStack() {
  return (
    <Section id="stack">
      <SectionHeading eyebrow="Technical stack" title="Keys I reach for" />
      <div className="grid gap-6 md:grid-cols-2">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className={cn(
              "flex flex-col gap-4 border bg-card p-6",
              !group.learning && "border-ink",
            )}
          >
            <h3
              className={cn(
                "type-label uppercase",
                group.learning ? "text-highlight" : "text-muted-foreground",
              )}
            >
              {group.title}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {group.skills.map((skill, index) => (
                <li
                  key={skill}
                  className={cn(
                    "press-ink type-label-lg rounded-sm border px-4 py-2 select-none",
                    !group.learning &&
                      "border-ink bg-muted",
                    group.learning && "[--ink-depth:0px]",
                    group.learning &&
                      (index === 0
                        ? "border-highlight bg-accent text-accent-foreground"
                        : "bg-muted"),
                  )}
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
