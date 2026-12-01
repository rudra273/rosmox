import Image from "next/image";
import Link from "next/link";

import { IconArrowRight, IconCheck } from "@/components/icons";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import RevealText from "@/components/ui/RevealText";
import { CASE_STUDIES, type CaseStudy } from "@/lib/case-studies";
import { cssDelay, STAGGER } from "@/lib/motion";
import { PRIMARY_CTA } from "@/lib/site";

/* ──────────────────────────────────────────────────────────
   CaseStudyDetail — body of /case-studies/[slug].

     1. Hero (dark)                   — editorial photo + summary
     2. Challenge & Approach (light)  — problem narrative + 4 pillars
     3. Inside the System (dark)      — real product screenshots
     4. Built & Outcomes (light)      — deliverables, impact, links
     5. More Case Studies + CTA (dark)
   ────────────────────────────────────────────────────────── */

export default function CaseStudyDetail({ study }: { study: CaseStudy }) {
  const others = CASE_STUDIES.filter((c) => c.slug !== study.slug);
  const isPortraitGallery = study.screenshots.every(
    (s) => s.orientation === "portrait",
  );

  return (
    <>
      {/* ── 1. Hero (dark) ── */}
      <section data-theme="dark" className="bg-ink text-white">
        <div className="container-page pb-20 pt-28 md:pb-24 md:pt-36">
          <Link
            href="/case-studies"
            className="reveal-rise inline-flex items-center gap-2 text-sm text-white/55 transition-colors duration-200 hover:text-white"
          >
            <IconArrowRight aria-hidden className="h-3.5 w-3.5 rotate-180" />
            <span>Case studies</span>
          </Link>

          <div className="mt-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <p
                className="reveal-rise text-sm font-medium text-white/55"
                style={cssDelay(40)}
              >
                {study.category} · {study.domain}
              </p>

              <h1 className="mt-4 font-display text-display font-semibold text-white">
                <span className="line-mask">
                  <span className="line" style={cssDelay(80)}>
                    {study.title}
                  </span>
                </span>
              </h1>

              <p
                className="reveal-rise mt-6 max-w-xl text-lead text-white/65"
                style={cssDelay(180)}
              >
                {study.lead}
              </p>

              <dl
                className="reveal-rise mt-8 grid grid-cols-2 gap-6 border-t border-white/10 pt-6"
                style={cssDelay(240)}
              >
                <div>
                  <dt className="text-xs text-white/45">Engagement</dt>
                  <dd className="mt-1 text-sm font-medium text-white">
                    {study.engagement}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-white/45">Domain</dt>
                  <dd className="mt-1 text-sm font-medium text-white">
                    {study.domain}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="reveal-fade lg:col-span-6" style={cssDelay(140)}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-surface ring-1 ring-white/10">
                <Image
                  src={study.editorialImage.src}
                  alt={study.editorialImage.alt}
                  fill
                  priority
                  sizes="(min-width: 1280px) 640px, (min-width: 1024px) 48vw, 94vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. The Challenge & Engineering Approach (light) ── */}
      <section data-theme="light" className="section-y bg-paper text-ink">
        <div className="container-page">
          <div className="grid gap-8 border-b border-ink/10 pb-16 lg:grid-cols-12 lg:gap-12 lg:pb-20">
            <Reveal className="lg:col-span-4">
              <h2 className="font-display text-h3 font-semibold text-ink">
                The challenge
              </h2>
            </Reveal>

            <Reveal delay={0.06} className="lg:col-span-8">
              <p className="font-display text-xl font-medium leading-snug text-ink md:text-2xl">
                {study.challenge.headline}
              </p>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-ink/70">
                {study.challenge.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="pt-16 lg:pt-20">
            <RevealText
              text={study.approach.headline}
              className="max-w-3xl font-display text-h2 font-semibold text-ink"
            />

            <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:gap-5">
              {study.approach.steps.map((step, i) => (
                <Reveal
                  as="li"
                  key={step.title}
                  delay={(i % 2) * STAGGER}
                  className="flex flex-col rounded-lg bg-paper-2 p-7 lg:p-9"
                >
                  <span className="font-mono text-xs text-ink/45">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink/65 lg:text-base">
                    {step.desc}
                  </p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── 3. Inside the System — Real Screenshots (dark) ── */}
      <section data-theme="dark" className="section-y bg-surface text-white">
        <div className="container-page">
          <div className="max-w-2xl">
            <RevealText
              text="Inside the system"
              className="font-display text-h2 font-semibold text-white"
            />
            <Reveal
              as="p"
              delay={0.08}
              className="mt-4 text-lead text-white/60"
            >
              Real screens from the shipped interface and workflow.
            </Reveal>
          </div>

          {study.showcaseBanner && (
            <Reveal
              delay={0.1}
              className="mt-12 overflow-hidden rounded-lg border border-white/10 bg-ink"
            >
              <Image
                src={study.showcaseBanner.src}
                alt={study.showcaseBanner.alt}
                width={study.showcaseBanner.width}
                height={study.showcaseBanner.height}
                sizes="(min-width: 1440px) 1312px, 94vw"
                className="h-auto w-full"
              />
            </Reveal>
          )}

          {isPortraitGallery ? (
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {study.screenshots.map((shot, i) => (
                <Reveal
                  as="li"
                  key={shot.src}
                  delay={(i % 4) * STAGGER}
                  className="flex flex-col"
                >
                  <div className="overflow-hidden rounded-lg border border-white/10 bg-ink p-3">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      width={shot.width}
                      height={shot.height}
                      sizes="(min-width: 1024px) 22vw, (min-width: 640px) 44vw, 90vw"
                      className="h-auto w-full rounded-md"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold text-white">
                    {shot.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/60">
                    {shot.caption}
                  </p>
                </Reveal>
              ))}
            </ul>
          ) : (
            <ul
              className={`mt-12 grid gap-8 ${
                study.screenshots.length > 1 ? "md:grid-cols-2" : ""
              }`}
            >
              {study.screenshots.map((shot, i) => (
                <Reveal
                  as="li"
                  key={shot.src}
                  delay={(i % 2) * STAGGER}
                  className="flex flex-col"
                >
                  <div className="overflow-hidden rounded-lg border border-white/10 bg-ink">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      width={shot.width}
                      height={shot.height}
                      sizes={
                        study.screenshots.length > 1
                          ? "(min-width: 768px) 46vw, 94vw"
                          : "(min-width: 1440px) 1312px, 94vw"
                      }
                      className="h-auto w-full"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">
                    {shot.title}
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-white/60">
                    {shot.caption}
                  </p>
                </Reveal>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* ── 4. Deliverables & Outcomes (light) ── */}
      <section data-theme="light" className="section-y bg-paper text-ink">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <RevealText
                text="What we built"
                className="font-display text-h2 font-semibold text-ink"
              />
              <ul className="mt-10 grid gap-6 sm:grid-cols-2">
                {study.deliverables.map((item, i) => (
                  <Reveal
                    as="li"
                    key={item.title}
                    delay={(i % 2) * STAGGER}
                    className="border-t border-ink/10 pt-5"
                  >
                    <h3 className="font-display text-lg font-semibold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/65">
                      {item.desc}
                    </p>
                  </Reveal>
                ))}
              </ul>
            </div>

            <Reveal
              delay={0.1}
              className="flex flex-col justify-between rounded-lg bg-paper-2 p-7 lg:col-span-5 lg:p-9"
            >
              <div>
                <h2 className="font-display text-h3 font-semibold text-ink">
                  What changes
                </h2>
                <ul className="mt-6 space-y-4">
                  {study.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-3 text-sm leading-relaxed text-ink/80"
                    >
                      <IconCheck
                        aria-hidden
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary-ink"
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 border-t border-ink/10 pt-6">
                  <p className="text-xs font-medium text-ink/50">Focus areas</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {study.focusAreas.map((area) => (
                      <li
                        key={area}
                        className="rounded-sm border border-ink/10 bg-paper px-2.5 py-1 text-xs font-medium text-ink/75"
                      >
                        {area}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {study.relatedLinks.length > 0 && (
                <div className="mt-8 flex flex-col gap-2.5 border-t border-ink/10 pt-6">
                  {study.relatedLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary-ink"
                    >
                      <span>{link.label}</span>
                      <IconArrowRight
                        aria-hidden
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </Link>
                  ))}
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── 5. More Case Studies + Closing CTA (dark) ── */}
      <section data-theme="dark" className="section-y bg-ink text-white">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <RevealText
              text="More case studies"
              className="font-display text-h3 font-semibold text-white"
            />
            <Link
              href="/case-studies"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-white/75 transition-colors duration-200 hover:text-glow"
            >
              <span>View all</span>
              <IconArrowRight
                aria-hidden
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          <ul className="mt-10 grid gap-8 md:grid-cols-2">
            {others.map((other, i) => (
              <Reveal as="li" key={other.slug} delay={i * STAGGER}>
                <Link
                  href={other.href}
                  className="group grid items-center gap-6 rounded-lg border border-white/10 bg-surface p-4 transition-colors duration-200 hover:border-white/20 sm:grid-cols-12"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-ink sm:col-span-5">
                    <Image
                      src={other.editorialImage.src}
                      alt={other.editorialImage.alt}
                      fill
                      sizes="(min-width: 768px) 260px, 90vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="sm:col-span-7 sm:pr-2">
                    <p className="text-xs font-medium text-white/50">
                      {other.category}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-white transition-colors duration-200 group-hover:text-glow">
                      {other.title}
                    </h3>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-white/80 transition-colors duration-200 group-hover:text-glow">
                      <span>Read case study</span>
                      <IconArrowRight
                        aria-hidden
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>

          <div className="mt-20 border-t border-white/10 pt-16 text-center">
            <RevealText
              text="Planning something similar for your team?"
              className="mx-auto max-w-2xl font-display text-h2 font-semibold text-white"
            />
            <Reveal
              as="p"
              delay={0.08}
              className="mx-auto mt-4 max-w-xl text-lead text-white/60"
            >
              Share your goals and current setup — we&apos;ll help map a clear,
              practical path into production.
            </Reveal>
            <Reveal delay={0.14} className="mt-8 flex justify-center">
              <Button href={PRIMARY_CTA.href} size="lg" arrow="right">
                {PRIMARY_CTA.label}
              </Button>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
