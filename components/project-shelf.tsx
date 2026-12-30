import { ArrowUpRight } from "lucide-react";

import { Paragraph } from "@/components/paragraph";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { SiteLink } from "@/components/site-link";
import { projects } from "@/constants";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

const shelf = projects.filter((project) => !project.featured);

export function ProjectShelf() {
  return (
    <Section aria-label="More projects">
      <SectionHeading eyebrow="Archive" title="Also on the shelf" />
      <div className="grid gap-6 md:grid-cols-2">
        {shelf.map((project) => (
          <article
            key={project.title}
            className="press-ink relative flex cursor-pointer flex-col justify-between gap-4 border border-ink bg-card p-6 [--ink-depth:0px]"
          >
            <div className="flex flex-col gap-4">
              {project.art && <ShelfArt title={project.title} art={project.art} />}
              <div className="flex flex-col gap-1">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h3 className="type-headline-md">{project.title}</h3>
                  {project.inProgress && (
                    <p className="type-label rounded-full border px-2 py-1 text-highlight">
                      In progress
                    </p>
                  )}
                </div>
                <Paragraph
                  text={project.description}
                  className="type-body text-muted-foreground"
                />
              </div>
              {project.notes?.map((note) => (
                <div key={note.title} className="flex flex-col gap-1">
                  <h4 className="type-title">{note.title}</h4>
                  <Paragraph
                    text={note.text}
                    className="type-body text-muted-foreground"
                  />
                </div>
              ))}
            </div>
            <div className="type-label flex flex-wrap items-center justify-between gap-2 border-t pt-4">
              {project.stack.length > 0 && (
                <p className="text-muted-foreground uppercase">
                  {project.stack.join(" · ")}
                </p>
              )}
              {/* The link covers the whole card, so the card is the button. */}
              <SiteLink
                {...(project.liveUrl
                  ? {
                      href: project.liveUrl,
                      target: "_blank",
                      rel: "noopener noreferrer",
                    }
                  : {
                      href: "/contact",
                      "aria-label": `Ask about ${project.title}`,
                    })}
                className="ml-auto inline-flex items-center gap-1 rounded-sm py-1 text-primary underline-offset-4 outline-offset-2 after:absolute after:inset-0 hover:underline focus-visible:outline-2 focus-visible:outline-ring"
              >
                {project.liveUrl ? (
                  <>
                    Visit {project.title}
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </>
                ) : (
                  "Ask about build"
                )}
              </SiteLink>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

/** Decorative drawings that hint at what each project does. */
function ShelfArt({
  title,
  art,
}: {
  title: string;
  art: NonNullable<Project["art"]>;
}) {
  return (
    <div
      aria-hidden="true"
      className="flex h-28 flex-col gap-2 rounded-sm border border-ink bg-inset p-4"
    >
      <div className="type-label flex justify-between border-b pb-1">
        <span className="text-muted-foreground">{title}</span>
        <span
          className={cn(
            "uppercase",
            art === "booking" ? "text-primary" : "text-highlight",
          )}
        >
          {art}
        </span>
      </div>
      {art === "booking" ? (
        <div className="wiggle-art my-auto grid grid-cols-5 gap-1">
          <span className="h-6 border bg-secondary" />
          <span className="h-6 border border-ink bg-primary" />
          <span className="h-6 border bg-secondary" />
          <span className="h-6 border border-ink bg-highlight" />
          <span className="h-6 border bg-secondary" />
        </div>
      ) : (
        <div className="wiggle-art my-auto flex items-center justify-between rounded-sm border border-dashed border-ink bg-card px-2 py-1.5 dark:bg-secondary">
          <span className="type-title">Admit one</span>
          <span className="type-label text-primary">#0042</span>
        </div>
      )}
    </div>
  );
}
