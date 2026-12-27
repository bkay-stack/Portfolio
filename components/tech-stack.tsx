import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { skillGroups } from "@/constants";
import { cn } from "@/lib/utils";

export function TechStack() {
  return (
    <Section id="stack">
      <SectionHeading eyebrow="Skills and expertise" title="Keys I reach for" />
      <div className="cursor-pointer divide-y border border-ink bg-card">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="grid items-center gap-3 p-4 sm:px-6 md:grid-cols-6 md:gap-6"
          >
            <h3 className="type-title-lg">{group.title}</h3>
            <ul className="flex flex-wrap gap-2 md:col-span-5">
              {group.skills.map((skill) => (
                <li
                  key={skill}
                  className={cn(
                    "press-ink type-label-lg rounded-sm border border-ink cursor-pointer px-3 py-2 select-none sm:px-4",
                    group.core
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted",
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
