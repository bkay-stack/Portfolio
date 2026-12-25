import type { Metadata } from "next";

import { Contact } from "@/components/contact";
import { PageTransition } from "@/components/page-transition";
import { profile } from "@/constants";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${profile.name}, a frontend engineer in ${profile.location}.`,
};

export default function ContactPage() {
  return (
    <PageTransition>
      <main className="flex flex-1 flex-col">
        <Contact />
      </main>
    </PageTransition>
  );
}
