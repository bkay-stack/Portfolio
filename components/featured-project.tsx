import { ArrowUpRight } from "lucide-react";

import { CtaLink } from "@/components/cta-link";
import { Paragraph } from "@/components/paragraph";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/constants";
import type { Project } from "@/types";

const project = projects.find((item) => item.featured);

export function FeaturedProject() {
  if (!project) return null;

  return (
    <Section id="work">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="flex flex-col gap-1">
          <SectionHeading
            eyebrow="Featured build"
            title={project.title}
            tone="highlight"
          />
          <Paragraph
            text={
              project.stack.length > 0
                ? `${project.description} Built with ${project.stack.join(" and ")}.`
                : project.description
            }
            className="type-body max-w-xl text-muted-foreground"
          />
        </div>
        {project.liveUrl && (
          <CtaLink href={project.liveUrl} className="self-start md:self-auto">
            Visit {project.title}
            <ArrowUpRight aria-hidden="true" />
          </CtaLink>
        )}
      </div>

      <div className="flex cursor-pointer flex-col gap-6 border border-ink bg-card p-4 shadow-[3px_3px_0_var(--ink-shadow)] sm:p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b pb-2">
          {project.liveUrl && (
            <p className="type-label inline-flex items-center gap-2">
              <span aria-hidden="true" className="size-2.5 rounded-full border border-ink bg-highlight" />
              {new URL(project.liveUrl).host}
            </p>
          )}
          <p className="type-label text-muted-foreground uppercase">
            {project.stack.join(" · ")}
          </p>
        </div>

        {project.preview && (
          <ProjectPreview
            title={project.title}
            preview={project.preview}
            href={project.liveUrl}
          />
        )}

        {project.highlights && (
          <ul aria-label="Highlights" className="flex flex-wrap gap-2">
            {project.highlights.map((highlight) => (
              <li key={highlight}>
                <Badge
                  variant="outline"
                  className="type-label h-auto rounded-sm bg-muted px-2 py-1"
                >
                  {highlight}
                </Badge>
              </li>
            ))}
          </ul>
        )}
      </div>

      {project.notes && (
        <div className="grid auto-cols-fr gap-6 md:grid-flow-col">
          {project.notes.map((note) => (
            <div key={note.title} className="flex cursor-pointer flex-col gap-2 border bg-card p-6">
              <h3 className="type-title">{note.title}</h3>
              <Paragraph
                text={note.text}
                className="type-body text-pretty text-muted-foreground"
              />
            </div>
          ))}
        </div>
      )}
    </Section>
  );
}

/**
 * A drawn picture of the app, so screen readers get one label for it. Its
 * buttons look real, so with a live site the whole picture opens it.
 */
function ProjectPreview({
  title,
  preview,
  href,
}: {
  title: string;
  preview: NonNullable<Project["preview"]>;
  href?: string;
}) {
  const action =
    "type-label rounded-sm bg-primary px-4 py-1 text-primary-foreground";

  const picture = (
    <div
      role="img"
      aria-label={`Sketch of the ${title} home page on desktop and phone`}
      className="grid gap-6 lg:grid-cols-3"
    >
      <div className="flex flex-col gap-6 rounded-sm border border-ink bg-inset p-4 sm:p-6 lg:col-span-2">
        <div className="flex items-center justify-between">
          <span className="type-label text-primary uppercase">{title}</span>
          <span className="type-label rounded-full border bg-card px-2 py-1 text-muted-foreground">
            Sign in
          </span>
        </div>
        <div className="flex flex-col items-center gap-2 py-6 text-center">
          <p className="type-headline-md text-balance">{preview.headline}</p>
          <p className="type-body max-w-md text-pretty text-muted-foreground">
            {preview.text}
          </p>
          <span className={`${action} mt-1`}>{preview.action}</span>
        </div>
      </div>

      <div className="hidden flex-col justify-between gap-4 rounded-sm border border-ink bg-inset p-4 lg:flex">
        <div className="type-label flex justify-between border-b pb-1">
          <span className="text-primary uppercase">Mobile</span>
          <span className="text-muted-foreground">390px</span>
        </div>
        <div className="flex flex-col items-center gap-2 text-center">
          <p className="type-title text-balance">{preview.headline}</p>
          <span className={action}>{preview.mobileAction}</span>
        </div>
        <p className="type-label border-t pt-1 text-muted-foreground">
          {preview.mobileNote}
        </p>
      </div>
    </div>
  );

  if (!href) return picture;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="block rounded-sm outline-offset-4 focus-visible:outline-2 focus-visible:outline-ring"
    >
      {picture}
    </a>
  );
}
