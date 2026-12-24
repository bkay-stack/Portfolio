import type { Metadata } from "next";

import { ContactCard } from "@/components/contact-card";
import { Navbar } from "@/components/navbar";
import { profile } from "@/constants";

export const metadata: Metadata = {
  title: `Contact | ${profile.name}`,
  description: `Get in touch with ${profile.name}, a frontend engineer in ${profile.city}.`,
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 items-center">
        <ContactCard />
      </main>
    </>
  );
}
