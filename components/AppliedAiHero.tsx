"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";

import AiParticleField from "@/components/AiParticleField";
import { IconArrowRight } from "@/components/icons";
import { APPLIED_AI_HERO } from "@/lib/hero";
import { cssDelay } from "@/lib/motion";
import { PRIMARY_CTA } from "@/lib/site";

/* ──────────────────────────────────────────────────────────
   AppliedAiHero — dedicated pure-white hero for
   /about/applied-ai.

   Pairs the Applied AI editorial headline with the live 3D
   morphing particle canvas (<AiParticleField theme="light" />).
   Sets `data-theme="light"` so the sticky Navbar switches to
   light mode cleanly over the hero.
   ────────────────────────────────────────────────────────── */

export default function AppliedAiHero() {
  const reduceMotion = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);
  const [docHidden, setDocHidden] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onVisibility = () => setDocHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  return (
    <section
      ref={sectionRef}
      data-theme="light"
      className="relative flex min-h-svh flex-col overflow-clip bg-paper text-ink"
    >
      <div className="container-page flex flex-1 flex-col justify-center pb-16 pt-28 md:pb-20 md:pt-36">
        <Link
          href="/about"
          className="reveal-rise inline-flex w-fit items-center gap-2 text-sm text-ink/55 transition-colors duration-200 hover:text-ink"
        >
          <IconArrowRight className="h-3.5 w-3.5 rotate-180" />
          About ROSMOX
        </Link>

        <div className="mt-8 grid w-full items-center gap-6 sm:gap-8 lg:mt-10 lg:grid-cols-12 lg:gap-12">
          {/* Copy column */}
          <div className="min-w-0 lg:col-span-6">
            <h1 className="font-display text-hero-mobile font-semibold tracking-tight text-ink lg:text-display">
              {APPLIED_AI_HERO.headline.map((line, i) => (
                <span key={line} className="line-mask">
                  <span className="line" style={cssDelay(60 + i * 70)}>
                    {line}
                  </span>
                </span>
              ))}
            </h1>

            <p
              className="reveal-rise mt-4 max-w-xl text-sm leading-relaxed text-ink/65 lg:mt-5 lg:text-lead"
              style={cssDelay(200)}
            >
              {APPLIED_AI_HERO.lead}
            </p>

            <div
              className="reveal-rise mt-7 flex flex-wrap items-center gap-3 lg:mt-8"
              style={cssDelay(280)}
            >
              <Link
                href={PRIMARY_CTA.href}
                className="group/cta inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-sm bg-ink px-6 text-sm font-semibold text-white transition-colors duration-200 hover:bg-ink/90"
              >
                {PRIMARY_CTA.label}
                <IconArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-0.5" />
              </Link>
              <Link
                href={APPLIED_AI_HERO.secondaryCta.href}
                className="group/sec inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-sm border border-ink/15 px-6 text-sm font-medium text-ink transition-colors duration-200 hover:border-ink/35 hover:bg-ink/[0.04]"
              >
                {APPLIED_AI_HERO.secondaryCta.label}
                <IconArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/sec:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* 3D morphing particle sculpture */}
          <div className="lg:col-span-6">
            <AiParticleField
              active={inView && !docHidden && !reduceMotion}
              theme="light"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
