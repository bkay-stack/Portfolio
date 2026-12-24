import type { Metadata } from "next";

import { About } from "@/components/about";
import { Footer } from "@/components/footer";
import { PageTransition } from "@/components/page-transition";
import { profile } from "@/constants";

export const metadata: Metadata = {
  title: `About | ${profile.name}`,
  description: `${profile.name} is a frontend engineer in ${profile.city} with a systems mindset, building with React, Next.js and TypeScript.`,
};

export default function AboutPage() {
  return (
    <PageTransition>
      <main className="bg-paper-lattice flex flex-1 flex-col">
        <About />
      </main>
      <Footer />
    </PageTransition>
  );
}
