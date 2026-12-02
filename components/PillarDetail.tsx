import Link from "next/link";

import AppliedAiHero from "@/components/AppliedAiHero";
import { IconArrowRight, IconCheck } from "@/components/icons";
import { PILLAR_ILLUSTRATIONS } from "@/components/PillarIllustrations";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import RevealText from "@/components/ui/RevealText";
import { PRINCIPLES, type Principle } from "@/lib/about";
import { cssDelay, STAGGER } from "@/lib/motion";
import { PRIMARY_CTA } from "@/lib/site";

/* ──────────────────────────────────────────────────────────
   PillarDetail — individual page body for /about/[slug]:
     · /about/applied-ai
     · /about/data-security
     · /about/delivery-commitment
     · /about/long-term-support

   Zero eyebrows, zero glow orbs — clean Apple HIG neutral
   surfaces with each pillar's architectural geometric SVG.
   ────────────────────────────────────────────────────────── */

export default function PillarDetail({ principle }: { principle: Principle }) {
  const isAppliedAi = principle.slug === "applied-ai";
  const Illustration = PILLAR_ILLUSTRATIONS[principle.slug];
  const others = PRINCIPLES.filter((p) => p.slug !== principle.slug);

  return (
    <>
      {/* ── 1. Hero ── */}
      {isAppliedAi ? (
        <AppliedAiHero />
      ) : (
        <section data-theme="dark" className="bg-ink text-white">
          <div className="container-page pb-20 pt-28 md:pb-24 md:pt-36">
            <Link
              href="/about"
              className="reveal-rise inline-flex items-center gap-2 text-sm text-white/55 transition-colors duration-200 hover:text-white"
            >
              <IconArrowRight className="h-3.5 w-3.5 rotate-180" />
              About ROSMOX
            </Link>

            <div className="mt-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-7">
                <h1 className="font-display text-display font-semibold text-white">
                  <span className="line-mask">
                    <span className="line" style={cssDelay(60)}>
                      {principle.title}
                    </span>
                  </span>
                </h1>
                <p
                  className="reveal-rise mt-6 max-w-2xl font-display text-h3 font-medium text-white/85"
                  style={cssDelay(140)}
                >
                  {principle.lead}
                </p>
                <p
                  className="reveal-rise mt-5 max-w-xl text-lead text-white/60"
                  style={cssDelay(220)}
                >
                  {principle.body}
                </p>

                <div
                  className="reveal-rise mt-9 flex flex-wrap items-center gap-3"
                  style={cssDelay(300)}
                >
                  <Button href={PRIMARY_CTA.href} size="lg" arrow="right">
                    {PRIMARY_CTA.label}
                  </Button>
                  {principle.link && (
                    <Button
                      href={principle.link.href}
                      size="lg"
                      variant="secondary"
                      arrow="right"
                    >
                      {principle.link.label}
                    </Button>
                  )}
                </div>
              </div>

              <div className="reveal-fade lg:col-span-5" style={cssDelay(180)}>
                <div className="group flex aspect-[4/3] items-center justify-center rounded-lg border border-white/10 bg-surface p-8 text-white/85 lg:p-10">
                  <Illustration tone="dark" className="h-full w-full max-w-72" />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── 2. Core practices (light — matte architectural tiles) ── */}
      <section
        data-theme="light"
        className={`section-y bg-paper text-ink ${isAppliedAi ? "border-t border-ink/10" : ""}`}
      >
        <div className="container-page">
          <RevealText
            text="What this looks like in practice"
            className="max-w-3xl font-display text-h2 font-semibold"
          />

          <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:gap-5">
            {principle.practices.map((item, i) => (
              <Reveal
                as="li"
                key={item.title}
                delay={(i % 2) * STAGGER}
                className="flex flex-col rounded-lg bg-paper-2 p-7 lg:p-9"
              >
                <span className="font-mono text-xs text-ink/45">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="mt-5 font-display text-xl font-semibold tracking-tight text-ink">
                  {item.title}
                </h2>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink/65 lg:text-base">
                  {item.desc}
                </p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 3. Step-by-step process & guarantees (soft mist) ── */}
      <section
        data-theme="light"
        className="section-y border-t border-ink/10 bg-paper-2 text-ink"
      >
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <RevealText
                text="How we put it to work"
                className="font-display text-h2 font-semibold"
              />
              <Reveal
                as="p"
                delay={0.08}
                className="mt-5 max-w-md text-lead text-ink/65"
              >
                Clear milestones and practical checkpoints from the first
                conversation through handover.
              </Reveal>

              <Reveal delay={0.14} className="mt-10 border-t border-ink/10 pt-8">
                <h3 className="font-display text-base font-semibold text-ink">
                  What you can expect
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {principle.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-3 text-sm text-ink/75 lg:text-base"
                    >
                      <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary-ink" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <ol className="divide-y divide-ink/10 border-y border-ink/10 lg:col-span-7">
              {principle.steps.map((step, i) => (
                <Reveal
                  as="li"
                  key={step.title}
                  delay={i * STAGGER}
                  className="grid gap-3 py-7 sm:grid-cols-12 sm:gap-6 lg:py-8"
                >
                  <span className="font-mono text-xs text-ink/45 sm:col-span-2 sm:pt-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink/65 lg:text-base">
                      {step.desc}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>

          {principle.relatedLinks && principle.relatedLinks.length > 0 && (
            <Reveal
              delay={0.15}
              className="mt-14 flex flex-wrap items-center gap-3 border-t border-ink/10 pt-10"
            >
              {principle.relatedLinks.map((rl) => (
                <Link
                  key={rl.href}
                  href={rl.href}
                  className="group inline-flex items-center gap-2 rounded-full border border-ink/15 bg-paper px-4 py-2 text-sm font-medium text-ink transition-colors duration-200 hover:border-ink/30 hover:text-primary-ink"
                >
                  {rl.label}
                  <IconArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              ))}
            </Reveal>
          )}
        </div>
      </section>

      {/* ── 4. Other commitments + CTA (dark) ── */}
      <section data-theme="dark" className="section-y bg-ink text-white">
        <div className="container-page">
          <RevealText
            text="More on how ROSMOX works"
            className="font-display text-h3 font-semibold text-white"
          />

          <ul className="mt-8 grid gap-4 md:grid-cols-3 lg:gap-5">
            {others.map((item, i) => (
              <Reveal as="li" key={item.slug} delay={i * STAGGER}>
                <Link
                  href={item.href}
                  className="group flex h-full flex-col rounded-lg border border-white/10 bg-surface p-6 transition-colors duration-200 hover:border-white/20 hover:bg-elevated"
                >
                  <h3 className="font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">
                    {item.desc}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-primary transition-colors duration-200 group-hover:text-accent">
                    {item.ctaLabel}
                    <IconArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>

          <Reveal
            delay={0.12}
            className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-14 md:flex-row md:items-end"
          >
            <div>
              <h2 className="font-display text-h2 font-semibold text-white">
                Ready to discuss your project?
              </h2>
              <p className="mt-4 max-w-lg text-lead text-white/60">
                Tell us what you want to build, automate, or improve — we’ll
                walk through options in plain terms.
              </p>
            </div>
            <Button href={PRIMARY_CTA.href} size="lg" arrow="right">
              {PRIMARY_CTA.label}
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
