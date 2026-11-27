import type { Metadata } from "next";

import PrivacyPolicy from "@/components/PrivacyPolicy";
import { ORBIT_PRIVACY } from "@/lib/orbit-privacy";

export const metadata: Metadata = {
  title: "Orbit AI Privacy Policy",
  description:
    "How the Orbit AI Android app handles local chats, optional cloud AI, device permissions, backups, and reports.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/products/orbit-ai/privacy-policy" },
};

export default function OrbitPrivacyPolicyPage() {
  return <PrivacyPolicy content={ORBIT_PRIVACY} productSlug="orbit-ai" />;
}
