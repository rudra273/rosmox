import type { Metadata } from "next";

import CaseStudiesIndex from "@/components/CaseStudiesIndex";
import { CASE_STUDIES } from "@/lib/case-studies";
import { SITE } from "@/lib/site";

/* ──────────────────────────────────────────────────────────
   Case Studies index route — /case-studies
   ────────────────────────────────────────────────────────── */

const DESCRIPTION =
  "Case studies from ROSMOX covering operational AI engineering, autonomous software QA with Breaksmith, and unified retail billing and inventory management.";

export const metadata: Metadata = {
  title: "Case Studies",
  description: DESCRIPTION,
  alternates: { canonical: "/case-studies" },
  openGraph: {
    url: "/case-studies",
    title: `Case Studies — ${SITE.name}`,
    description: DESCRIPTION,
  },
};

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${SITE.name} Case Studies`,
    description: DESCRIPTION,
    url: `${SITE.url}/case-studies`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: CASE_STUDIES.map((study, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `${SITE.url}${study.href}`,
        name: study.title,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CaseStudiesIndex />
    </>
  );
}
