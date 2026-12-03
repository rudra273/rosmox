import type { Metadata } from "next";

import About from "@/components/About";
import { ExpandingPortalSection } from "@/components/atmosphere";
import CaseStudies from "@/components/CaseStudies";
import Contact from "@/components/Contact";
import DiscussProjectButton from "@/components/DiscussProjectButton";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import Services from "@/components/Services";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
};

/* Navbar, <main> and Footer live in app/layout.tsx.
   Every section sets data-theme="dark|light" — the navbar reads
   it to restyle itself over light vs dark surfaces. */
export default function Home() {
  return (
    <>
      <DiscussProjectButton />

      {/* Hero — auto Light / Dark Codex Sky atmosphere */}
      <Hero />

      <About />

      {/* Services — always-dark zero-pause expanding obsidian portal into dark scroll timeline */}
      <ExpandingPortalSection
        id="services"
        heading="Expertise that moves you forward."
        lead="We bring the skills and perspective to help your business take its next step."
      >
        <Services embedded />
      </ExpandingPortalSection>

      {/* Products — interactive tabbed showcase with Light / Dark Codex Sky frames */}
      <Products />

      {/* Case Studies — expanding photo panels */}
      <CaseStudies />

      {/* Contact — FAQ + compact inline form */}
      <Contact />
    </>
  );
}
