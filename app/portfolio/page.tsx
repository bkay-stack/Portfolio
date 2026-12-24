import { ExperienceTimeline } from "@/components/experience-timeline";
import { FeaturedProject } from "@/components/featured-project";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { ProjectShelf } from "@/components/project-shelf";
import { TechStack } from "@/components/tech-stack";

export default function PortfolioPage() {
  return (
    <>
      <Navbar />
      <main id="top" className="bg-paper-lattice flex-1 scroll-mt-28">
        <Hero />
        <FeaturedProject />
        <ProjectShelf />
        <ExperienceTimeline />
        <TechStack />
      </main>
      <Footer />
    </>
  );
}
