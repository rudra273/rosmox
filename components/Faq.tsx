"use client";

import { useId, useState } from "react";

import { IconArrowUpRight } from "@/components/icons";
import { BrandMark } from "@/components/ui/Logo";
import RevealText from "@/components/ui/RevealText";
import { FAQ } from "@/lib/faq";
import { SITE } from "@/lib/site";

/* ──────────────────────────────────────────────────────────
   FAQ — section eyebrow, then one large rounded card on the light Contact surface
   (the former Approach card design):

     · left  — heading, a line of context, the direct email
     · right — the questions as an accordion, one open at a time

   Panels open with grid-rows 0fr → 1fr, so they animate to the
   answer's real height. Also emits FAQPage JSON-LD.
   ────────────────────────────────────────────────────────── */

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="relative overflow-hidden rounded-lg bg-paper-2 p-6 dark:bg-surface md:p-8 lg:p-12">
        <BrandMark className="pointer-events-none absolute -bottom-14 -left-14 h-64 w-64 select-none text-ink/[0.045] dark:text-white/[0.04] lg:-bottom-16 lg:-left-16 lg:h-84 lg:w-84" />

        <div className="relative z-10 grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* ── Left — heading + direct line ── */}
          <div className="flex flex-col">
            <RevealText
              as="h3"
              text="Common questions"
              className="max-w-xl font-display text-h2 font-semibold text-ink dark:text-white"
            />
            <p className="mt-5 max-w-md text-lead text-ink/65 dark:text-white/65">
              What we do, how to get started and what to expect when working with us.
            </p>

            <div className="mt-10 lg:mt-auto lg:pt-16">
              <p className="text-sm text-ink/60 dark:text-white/60">
                Something else on your mind?
              </p>
              <a
                href={`mailto:${SITE.successEmail}`}
                className="group mt-1 inline-flex items-center gap-2 font-display text-xl font-medium text-ink transition-colors duration-200 hover:text-primary-ink dark:text-white dark:hover:text-primary"
              >
                {SITE.successEmail}
                <IconArrowUpRight className="h-4 w-4 text-primary-ink transition-transform duration-200 group-hover:-translate-y-px group-hover:translate-x-px dark:text-primary" />
              </a>
            </div>
          </div>

          {/* ── Right — questions accordion ── */}
          <ul className="flex list-none flex-col gap-2.5">
            {FAQ.map((f, i) => {
              const isOpen = open === i;
              const btnId = `${baseId}-q${i}`;
              const panelId = `${baseId}-a${i}`;
              return (
                <li
                  key={f.q}
                  className={`rounded-md bg-paper transition-colors duration-200 dark:bg-elevated ${
                    isOpen
                      ? "bg-paper dark:bg-elevated"
                      : "hover:bg-paper/80 dark:hover:bg-elevated/80"
                  }`}
                >
                  <h4>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen((o) => (o === i ? null : i))}
                      className="group flex w-full items-center gap-4 rounded-md px-5 py-4 text-left"
                    >
                      <span className="flex-1 font-display text-sm font-semibold tracking-tight text-ink dark:text-white md:text-base">
                        {f.q}
                      </span>
                      <span
                        aria-hidden
                        className={`relative flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full transition-colors duration-300 ${
                          isOpen
                            ? "text-ink dark:text-white"
                            : "bg-ink/[0.05] text-ink/70 group-hover:bg-ink/[0.09] dark:bg-white/[0.08] dark:text-white/75 dark:group-hover:bg-white/[0.14]"
                        }`}
                      >
                        {isOpen && (
                          <>
                            <span className="atmo-codex-card-plate pointer-events-none absolute inset-0 dark:hidden" />
                            <span className="atmo-codex-dark-base pointer-events-none absolute inset-0 hidden dark:block" />
                          </>
                        )}
                        <span className="absolute z-10 h-[1.5px] w-3 rounded-full bg-current" />
                        <span
                          className={`absolute z-10 h-3 w-[1.5px] rounded-full bg-current transition-transform duration-300 ease-out ${
                            isOpen ? "scale-y-0" : "scale-y-100"
                          }`}
                        />
                      </span>
                    </button>
                  </h4>

                  {/* grid-rows 0fr → 1fr: animates to the content's real height */}
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden" inert={!isOpen}>
                      <p
                        className={`px-5 pb-5 text-[0.9375rem] leading-relaxed text-ink/70 transition-[opacity,transform] duration-500 ease-out dark:text-white/65 ${
                          isOpen
                            ? "translate-y-0 opacity-100"
                            : "-translate-y-1 opacity-0"
                        }`}
                      >
                        {f.a}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
