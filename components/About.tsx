"use client";

import { useRef } from "react";
import Link from "next/link";
import { m, useInView, useReducedMotion } from "framer-motion";

import { IconArrowRight } from "@/components/icons";
import { PILLAR_ILLUSTRATIONS } from "@/components/PillarIllustrations";
import Reveal from "@/components/ui/Reveal";
import { PRINCIPLES } from "@/lib/about";
import { DURATION, EASE_OUT, STAGGER, VIEWPORT } from "@/lib/motion";

/* ──────────────────────────────────────────────────────────
   About — Cognizant-style positioning statement with a soft
   blur-to-crisp word reveal, followed by four matte
   architectural tiles (Applied AI, Data Security, Delivery
   Commitment, Long-Term Support).
   ────────────────────────────────────────────────────────── */

const STATEMENT_WORDS = [
  "ROSMOX", "brings", "AI", "and", "engineering", "together", "to",
  "transform", "the", "technology", "you", "rely", "on", "and",
  "create", "new", "possibilities", "for", "your", "business.",
];

export default function About() {
  const reduced = useReducedMotion() ?? false;
  const statementRef = useRef<HTMLHeadingElement>(null);
  const statementInView = useInView(statementRef, VIEWPORT);

  return (
    <section id="about" data-theme="light" className="bg-paper text-ink">
      {/* ── Positioning statement ── */}
      <div className="container-page pb-16 pt-20 lg:pb-20 lg:pt-28">
        <h2
          ref={statementRef}
          className="max-w-4xl font-display text-statement font-semibold text-ink"
        >
          {STATEMENT_WORDS.map((word, i) => (
            <span key={`${word}-${i}`} className="mr-[0.26em] inline-block">
              <m.span
                initial={
                  reduced
                    ? false
                    : { opacity: 0.08, y: 8, filter: "blur(8px)" }
                }
                animate={
                  reduced || statementInView
                    ? { opacity: 1, y: 0, filter: "blur(0px)" }
                    : { opacity: 0.08, y: 8, filter: "blur(8px)" }
                }
                transition={{
                  duration: reduced ? 0 : DURATION.emphasis,
                  delay: reduced ? 0 : i * 0.055,
                  ease: EASE_OUT,
                }}
                className="inline-block"
              >
                {word}
              </m.span>
            </span>
          ))}
        </h2>
      </div>

      {/* ── Core commitments — matte architectural tiles ── */}
      <div className="container-page pb-20 lg:pb-28">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {PRINCIPLES.map((p, i) => {
            const Illustration = PILLAR_ILLUSTRATIONS[p.slug];
            return (
              <Reveal as="li" key={p.slug} delay={i * STAGGER}>
                <Link
                  href={p.href}
                  className="group flex h-full flex-col rounded-lg bg-paper-2 p-6 transition-colors duration-300 hover:bg-ink/[0.06] lg:p-7"
                >
                  <div className="flex aspect-[4/3] items-center justify-center py-4 text-ink">
                    <Illustration className="h-full w-full max-w-56" />
                  </div>

                  <div className="mt-6 flex flex-1 flex-col">
                    <h3 className="font-display text-lg font-semibold tracking-tight text-ink">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/60">
                      {p.desc}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-ink transition-colors duration-200 group-hover:text-primary-ink">
                      {p.ctaLabel}
                      <IconArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
