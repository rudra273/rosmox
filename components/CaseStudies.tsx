import Link from "next/link";

import { IconArrowRight } from "@/components/icons";
import ExpandingPhotoPanels from "@/components/ui/ExpandingPhotoPanels";
import Reveal from "@/components/ui/Reveal";
import RevealText from "@/components/ui/RevealText";
import type { ShowcaseItem } from "@/components/ui/showcase";
import { CASE_STUDIES } from "@/lib/case-studies";

/* ──────────────────────────────────────────────────────────
   CaseStudies — light-theme homepage showcase using the
   reusable ExpandingPhotoPanels component.
   ────────────────────────────────────────────────────────── */

const CASE_STUDY_ITEMS: ShowcaseItem[] = CASE_STUDIES.map((study) => ({
  id: study.slug,
  index: study.n,
  category: study.category,
  meta: study.domain,
  title: study.title,
  summary: study.summary,
  href: study.href,
  ctaLabel: "Read case study",
  image: {
    src: study.editorialImage.src,
    alt: study.editorialImage.alt,
  },
  tags: study.focusAreas,
}));

export default function CaseStudies() {
  return (
    <section
      id="case-studies"
      data-theme="auto"
      className="section-y relative scroll-mt-16 border-t border-ink/10 bg-paper text-ink dark:border-white/10 dark:bg-ink dark:text-white"
    >
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <RevealText
              text="Case studies"
              className="font-display text-h2 font-semibold text-ink dark:text-white"
            />
            <Reveal
              as="p"
              delay={0.08}
              className="mt-4 text-lead text-ink/60 dark:text-white/60"
            >
              A closer look at how we apply AI engineering, build our own
              products, and deliver practical systems for everyday operations.
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <Link
              href="/case-studies"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary-ink dark:text-primary"
            >
              <span>All case studies</span>
              <IconArrowRight
                aria-hidden
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 lg:mt-16">
          <ExpandingPhotoPanels items={CASE_STUDY_ITEMS} />
        </div>
      </div>
    </section>
  );
}
