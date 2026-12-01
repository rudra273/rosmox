import type { Metadata } from "next";
import { notFound } from "next/navigation";

import CaseStudyDetail from "@/components/CaseStudyDetail";
import { CASE_STUDIES, getCaseStudy } from "@/lib/case-studies";
import { SITE } from "@/lib/site";

/* ──────────────────────────────────────────────────────────
   Case study detail routes — /case-studies/[slug]

   Prerenders three static pages:
     · /case-studies/ai-workflow-engineering
     · /case-studies/breaksmith
     · /case-studies/retail-billing-management
   ────────────────────────────────────────────────────────── */

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return { title: "Case study not found" };

  return {
    title: study.title,
    description: study.summary,
    alternates: { canonical: study.href },
    openGraph: {
      url: study.href,
      title: `${study.title} — ${SITE.name}`,
      description: study.summary,
      images: [
        {
          url: study.editorialImage.src,
          width: study.editorialImage.width,
          height: study.editorialImage.height,
          alt: study.editorialImage.alt,
        },
      ],
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: study.title,
    description: study.summary,
    image: `${SITE.url}${study.editorialImage.src}`,
    url: `${SITE.url}${study.href}`,
    author: {
      "@type": "Organization",
      name: SITE.name,
      url: SITE.url,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CaseStudyDetail study={study} />
    </>
  );
}
