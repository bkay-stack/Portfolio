import type { Metadata } from "next";

import { ExperienceTimeline } from "@/components/experience-timeline";
import { FeaturedProject } from "@/components/featured-project";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { PageTransition } from "@/components/page-transition";
import { ProjectShelf } from "@/components/project-shelf";
import { TechStack } from "@/components/tech-stack";
import { profile } from "@/constants";

export const metadata: Metadata = {
  title: "Portfolio",
  description: `Projects, skills and experience of ${profile.name}, a frontend engineer in ${profile.location}.`,
};

export default function PortfolioPage() {
  return (
    <PageTransition>
      <main className="bg-paper-lattice flex-1">
        <Hero />
        <FeaturedProject />
        <ProjectShelf />
        <TechStack />
        <ExperienceTimeline />
      </main>
      <Footer />
    </PageTransition>
  );
}
