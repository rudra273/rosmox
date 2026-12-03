"use client";

import { Fragment, useRef } from "react";
import Link from "next/link";
import { m, useInView, useReducedMotion } from "framer-motion";

import { CodexSkyText } from "@/components/atmosphere";
import { IconArrowRight } from "@/components/icons";
import { PILLAR_ILLUSTRATIONS } from "@/components/PillarIllustrations";
import { PRINCIPLES } from "@/lib/about";
import { DURATION, EASE_OUT, STAGGER, VIEWPORT } from "@/lib/motion";

/* ──────────────────────────────────────────────────────────
   About — Cognizant-style positioning statement with a soft
   blur-to-crisp word reveal, followed by four matte
   architectural tiles (Applied AI, Data Security, Delivery
   Commitment, Long-Term Support).

   On mobile (< sm), the four tiles scroll horizontally with
   scroll-snap; from sm up they expand into a 2×2 / 4-col grid.
   ────────────────────────────────────────────────────────── */

const STATEMENT_WORDS = [
  "ROSMOX", "brings", "AI", "and", "engineering", "together", "to",
  "transform", "the", "technology", "you", "rely", "on", "and",
  "create", "new", "possibilities", "for", "your", "business.",
];

/* Highlight only "transform" and "possibilities" with deep Codex Sky Dark tones. */
const GRADIENT_WORD_INDICES = new Set([7, 16]);

export default function About() {
  const reduced = useReducedMotion() ?? false;
  const statementRef = useRef<HTMLHeadingElement>(null);
  const statementInView = useInView(statementRef, VIEWPORT);

  const railRef = useRef<HTMLUListElement>(null);
  const cardsInView = useInView(railRef, VIEWPORT);

  return (
    <section
      id="about"
      data-theme="auto"
      className="bg-paper text-ink dark:bg-ink dark:text-white"
    >
      {/* ── Positioning statement ── */}
      <div className="container-page pb-16 pt-20 lg:pb-24 lg:pt-28">
        <h2
          ref={statementRef}
          className="mx-auto max-w-5xl text-center font-statement text-statement font-light text-balance text-ink dark:text-white"
        >
          {STATEMENT_WORDS.map((word, i) => {
            const isAccent = GRADIENT_WORD_INDICES.has(i);
            return (
              <Fragment key={`${word}-${i}`}>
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
                  className={`inline-block ${isAccent ? "font-semibold" : ""}`}
                >
                  {isAccent ? (
                    <CodexSkyText tone="auto" className="pb-[0.04em]">
                      {word}
                    </CodexSkyText>
                  ) : (
                    word
                  )}
                </m.span>
                {i < STATEMENT_WORDS.length - 1 ? " " : null}
              </Fragment>
            );
          })}
        </h2>
      </div>

      {/* ── Core commitments — horizontal snap rail on mobile, 2×2 / 4-col grid on sm+ ── */}
      <div className="container-page pb-20 lg:pb-28">
        <ul
          ref={railRef}
          className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 scroll-px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4 lg:gap-5"
        >
          {PRINCIPLES.map((p, i) => {
            const Illustration = PILLAR_ILLUSTRATIONS[p.slug];
            return (
              <m.li
                key={p.slug}
                initial={reduced ? false : { opacity: 0, y: 18 }}
                animate={
                  reduced || cardsInView
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 18 }
                }
                transition={{
                  duration: reduced ? 0 : DURATION.reveal,
                  delay: reduced ? 0 : i * STAGGER,
                  ease: EASE_OUT,
                }}
                className="w-[82vw] max-w-80 shrink-0 snap-start sm:w-auto sm:max-w-none"
              >
                <Link
                  href={p.href}
                  className="group flex h-full flex-col rounded-lg bg-paper-2 p-6 transition-colors duration-300 hover:bg-ink/[0.06] dark:border dark:border-white/[0.06] dark:bg-surface dark:hover:bg-elevated lg:p-7"
                >
                  <div className="flex aspect-[4/3] items-center justify-center py-4 text-ink dark:text-white">
                    <Illustration tone="auto" className="h-full w-full max-w-56" />
                  </div>

                  <div className="mt-6 flex flex-1 flex-col">
                    <h3 className="font-display text-lg font-semibold tracking-tight text-ink dark:text-white">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/60 dark:text-white/60">
                      {p.desc}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-ink transition-colors duration-200 group-hover:text-primary-ink dark:text-white dark:group-hover:text-primary">
                      {p.ctaLabel}
                      <IconArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </m.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
