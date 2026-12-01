import type { Metadata } from "next";

import AboutPage from "@/components/AboutPage";

/* About — /about (content: lib/about.ts). Links to the four
   dedicated /about/[slug] pages, team, FAQ, and company policies. */

const DESCRIPTION =
  "Meet ROSMOX — AI engineering, product development, and business systems. Explore our team, commitments, frequently asked questions, and privacy policies.";

export const metadata: Metadata = {
  title: "About",
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", title: "About ROSMOX", description: DESCRIPTION },
};

export default function Page() {
  return <AboutPage />;
}
