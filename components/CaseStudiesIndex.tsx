import Image from "next/image";
import Link from "next/link";

import { IconArrowRight } from "@/components/icons";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import RevealText from "@/components/ui/RevealText";
import { CASE_STUDIES } from "@/lib/case-studies";
import { cssDelay, STAGGER } from "@/lib/motion";
import { PRIMARY_CTA, SITE } from "@/lib/site";

/* ──────────────────────────────────────────────────────────
   CaseStudiesIndex — body of /case-studies.

   Clean eyebrow-free editorial index showcasing ROSMOX's
   AI engineering, product engineering, and client delivery
   case studies with full editorial photography.
   ────────────────────────────────────────────────────────── */

export default function CaseStudiesIndex() {
  return (
    <>
      {/* ── 1. Hero (dark) ── */}
      <section data-theme="dark" className="bg-ink text-white">
        <div className="container-page pb-20 pt-32 md:pb-24 md:pt-40">
          <h1 className="max-w-3xl font-display text-display font-semibold text-white">
            <span className="line-mask">
              <span className="line" style={cssDelay(60)}>
                Case studies
              </span>
            </span>
          </h1>
          <p
            className="reveal-rise mt-6 max-w-2xl text-lead text-white/60"
            style={cssDelay(160)}
          >
            How ROSMOX engineers operational AI workflows, builds autonomous
            software products, and delivers practical business systems designed
            for daily use.
          </p>
        </div>
      </section>

      {/* ── 2. Featured Case Studies (light) ── */}
      <section data-theme="light" className="section-y bg-paper text-ink">
        <div className="container-page">
          <div className="divide-y divide-ink/10 border-y border-ink/10">
            {CASE_STUDIES.map((study, i) => (
              <Reveal
                as="div"
                key={study.slug}
                delay={i * STAGGER}
                className="py-12 first:pt-10 last:pb-10 lg:py-16"
              >
                <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  <Link
                    href={study.href}
                    className={`group relative block aspect-[4/3] overflow-hidden rounded-lg bg-paper-2 ring-1 ring-ink/10 lg:col-span-6 ${
                      i % 2 === 1 ? "lg:order-last" : ""
                    }`}
                  >
                    <Image
                      src={study.editorialImage.src}
                      alt={study.editorialImage.alt}
                      fill
                      priority={i === 0}
                      sizes="(min-width: 1280px) 640px, (min-width: 1024px) 48vw, 94vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </Link>

                  <div className="flex flex-col lg:col-span-6">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-ink/55">
                      <span>{study.category}</span>
                      <span aria-hidden>·</span>
                      <span>{study.domain}</span>
                    </div>

                    <h2 className="mt-3 font-display text-h3 font-semibold text-ink">
                      <Link
                        href={study.href}
                        className="transition-colors duration-200 hover:text-primary-ink"
                      >
                        {study.title}
                      </Link>
                    </h2>

                    <p className="mt-4 text-base leading-relaxed text-ink/65">
                      {study.lead}
                    </p>

                    <ul className="mt-6 flex flex-wrap gap-2">
                      {study.focusAreas.map((area) => (
                        <li
                          key={area}
                          className="rounded-sm bg-paper-2 px-2.5 py-1 text-xs font-medium text-ink/70"
                        >
                          {area}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7">
                      <Link
                        href={study.href}
                        className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary-ink"
                      >
                        <span>Read case study</span>
                        <IconArrowRight
                          aria-hidden
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. Closing CTA (dark) ── */}
      <section data-theme="dark" className="section-y bg-ink text-white">
        <div className="container-page text-center">
          <RevealText
            text="Building something with real operational stakes?"
            className="mx-auto max-w-2xl font-display text-h2 font-semibold text-white"
          />
          <Reveal
            as="p"
            delay={0.08}
            className="mx-auto mt-5 max-w-xl text-lead text-white/60"
          >
            Tell us about the workflow, product, or system you want to build.
            We&apos;ll walk through a clear engineering approach together.
          </Reveal>
          <Reveal
            delay={0.14}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Button href={PRIMARY_CTA.href} size="lg" arrow="right">
              {PRIMARY_CTA.label}
            </Button>
            <Button href={`mailto:${SITE.email}`} size="lg" variant="secondary">
              {SITE.email}
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
