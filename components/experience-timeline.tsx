import { Paragraph } from "@/components/paragraph";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { experiences } from "@/constants";
import { cn } from "@/lib/utils";

export function ExperienceTimeline() {
  return (
    // Tall enough to scroll up under the navbar, like the sections before it.
    <Section id="experience" className="md:min-h-[calc(100svh-11rem)]">
      <SectionHeading
        eyebrow="Experience"
        title="The commits so far"
        tone="highlight"
      />
      <ol className="cursor-pointer divide-y border border-ink bg-card">
        {experiences.map((item) => (
          <li
            key={item.title}
            className={cn(
              "grid items-baseline gap-2 p-6 md:grid-cols-6 md:gap-6",
              item.current && "bg-inset",
            )}
          >
            <p
              className={cn(
                "type-label uppercase",
                item.current
                  ? "text-highlight"
                  : item.company
                    ? "text-primary"
                    : "text-muted-foreground",
              )}
            >
              {item.label}
            </p>
            <div className="flex flex-col gap-1 md:col-span-5">
              <h3 className="type-title-lg">
                {item.title}
                {item.company && `, ${item.company}`}
              </h3>
              {item.period && (
                <p className="type-label text-muted-foreground">{item.period}</p>
              )}
              {item.text && (
                <Paragraph
                  text={item.text}
                  className="type-body text-muted-foreground"
                />
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
