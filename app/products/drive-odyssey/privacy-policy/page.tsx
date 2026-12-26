import type { Metadata } from "next";

import PrivacyPolicy from "@/components/PrivacyPolicy";
import { DRIVE_ODYSSEY_PRIVACY } from "@/lib/drive-odyssey-privacy";

/* ──────────────────────────────────────────────────────────
   Drive Odyssey privacy policy —
   /products/drive-odyssey/privacy-policy

   Linked from the Google Play listing. The game has no product
   page, so the policy stands alone (no productSlug).
   ────────────────────────────────────────────────────────── */

export const metadata: Metadata = {
  title: "Drive Odyssey Privacy Policy",
  description:
    "Privacy policy for the Drive Odyssey Android game: it works offline, collects no personal data, and keeps settings and lap times on your device.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/products/drive-odyssey/privacy-policy" },
};

export default function DriveOdysseyPrivacyPolicyPage() {
  return <PrivacyPolicy content={DRIVE_ODYSSEY_PRIVACY} accent="#fbbf24" />;
}
