import type { Metadata } from "next";
import { notFound } from "next/navigation";

import PillarDetail from "@/components/PillarDetail";
import { getPrinciple, PRINCIPLES } from "@/lib/about";

/* ──────────────────────────────────────────────────────────
   Commitment detail routes — /about/[slug]

   Prerenders four static pages:
     · /about/applied-ai
     · /about/data-security
     · /about/delivery-commitment
     · /about/long-term-support
   ────────────────────────────────────────────────────────── */

export function generateStaticParams() {
  return PRINCIPLES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const principle = getPrinciple(slug);
  if (!principle) return { title: "Page not found" };

  return {
    title: principle.title,
    description: principle.desc,
    alternates: { canonical: principle.href },
    openGraph: {
      url: principle.href,
      title: `${principle.title} — ROSMOX`,
      description: principle.desc,
    },
  };
}

export default async function AboutPillarPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const principle = getPrinciple(slug);
  if (!principle) notFound();

  return <PillarDetail principle={principle} />;
}
