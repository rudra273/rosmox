/* ──────────────────────────────────────────────────────────
   Drive Odyssey privacy policy content.

   Rendered at /products/drive-odyssey/privacy-policy and linked
   from the Google Play listing. Source text in the game project:
   store/PRIVACY_POLICY.md. Keep the two in sync.
   ────────────────────────────────────────────────────────── */

import type { PrivacyPolicyContent } from "@/lib/policy";
import { SITE } from "@/lib/site";

export const DRIVE_ODYSSEY_PRIVACY: PrivacyPolicyContent = {
  product: "Drive Odyssey",
  effectiveDate: "December 26, 2026",
  intro:
    "Drive Odyssey is an offline driving game for Android by ROSMOX. It does not collect, share or sell any personal data.",
  sections: [
    {
      title: "No accounts, ads or tracking",
      body: [
        "The game has no accounts, ads, purchases or analytics. It does not ask for internet access, so it cannot send information from your phone.",
      ],
    },
    {
      title: "What stays on your phone",
      body: [
        "Your settings, best laps and ghost laps are saved only on your device. Uninstalling the game or clearing its data deletes them.",
      ],
    },
    {
      title: "Motion sensor and vibration",
      body: [
        "If you turn on tilt steering, the game reads your phone's motion sensor to steer the car. The readings are not saved or sent anywhere.",
        "The game can vibrate your phone. You can turn this off in Settings.",
      ],
    },
    {
      title: "Google Play",
      body: [
        "Google Play may collect its own information when you download or update the game, under Google's privacy policy.",
      ],
    },
    {
      title: "Changes and contact",
      body: [
        "If this policy changes, the new version will be posted on this page with a new date.",
        `For privacy questions, email ${SITE.adminEmail}.`,
      ],
    },
  ],
};
