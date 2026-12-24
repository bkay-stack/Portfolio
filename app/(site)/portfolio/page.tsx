import { ExperienceTimeline } from "@/components/experience-timeline";
import { FeaturedProject } from "@/components/featured-project";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { PageTransition } from "@/components/page-transition";
import { ProjectShelf } from "@/components/project-shelf";
import { TechStack } from "@/components/tech-stack";

export default function PortfolioPage() {
  return (
    <PageTransition>
      <main id="top" className="bg-paper-lattice flex-1 scroll-mt-28">
        <Hero />
        <FeaturedProject />
        <ProjectShelf />
        <ExperienceTimeline />
        <TechStack />
      </main>
      <Footer />
    </PageTransition>
  );
}
