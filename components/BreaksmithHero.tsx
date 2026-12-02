"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";

import BreaksmithWorkflow from "@/components/BreaksmithWorkflow";
import { IconArrowRight } from "@/components/icons";
import Button from "@/components/ui/Button";
import { BREAKSMITH_HERO, QA_DURATION_MS, QA_STEPS } from "@/lib/hero";
import type { Product } from "@/lib/products";
import { PRIMARY_CTA } from "@/lib/site";

/* ──────────────────────────────────────────────────────────
   BreaksmithHero — dedicated hero for /products/breaksmith.

   Obsidian surface over code-path photography paired with
   the live, looping 5-step interactive BreaksmithWorkflow
   walkthrough. Pauses automatically when scrolled out of
   view, when the browser tab is hidden, or under reduced
   motion.
   ────────────────────────────────────────────────────────── */

export default function BreaksmithHero({ product }: { product: Product }) {
  const reduceMotion = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);
  const elapsedRef = useRef(0);

  const [qaStep, setQaStep] = useState(0);
  const [inView, setInView] = useState(true);
  const [docHidden, setDocHidden] = useState(false);

  const canAnimate = !reduceMotion && inView && !docHidden;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onVisibility = () => setDocHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (!canAnimate) return;
    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(now - last, 100);
      last = now;
      elapsedRef.current += dt;

      if (elapsedRef.current >= QA_DURATION_MS) {
        elapsedRef.current = 0;
        setQaStep(0);
      } else {
        let next = 0;
        for (let i = QA_STEPS.length - 1; i >= 0; i--) {
          if (elapsedRef.current >= QA_STEPS[i].start) {
            next = i;
            break;
          }
        }
        setQaStep((prev) => (prev === next ? prev : next));
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [canAnimate]);

  return (
    <section
      ref={sectionRef}
      data-theme="dark"
      className="relative isolate flex min-h-svh flex-col overflow-clip bg-ink text-paper-2"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <Image
          src={BREAKSMITH_HERO.backgroundSrc}
          alt=""
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          className="object-cover object-right opacity-40 sm:opacity-60 lg:opacity-100"
        />
        <div className="absolute inset-0 bg-linear-to-r from-ink via-ink/80 to-transparent" />
        <div className="absolute inset-0 bg-linear-to-t from-ink via-transparent to-ink/40" />
      </div>

      <div className="container-page flex flex-1 items-center pt-24 pb-16 lg:pt-32 lg:pb-20">
        <div className="grid w-full items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Copy column */}
          <div className="min-w-0 lg:col-span-6">
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex items-center gap-2 font-mono text-label text-white/50 lg:mb-8"
            >
              <Link
                href="/#products"
                className="transition-colors hover:text-white"
              >
                PRODUCTS
              </Link>
              <span aria-hidden>/</span>
              <span style={{ color: product.accent }}>{product.tag}</span>
            </nav>

            <h1 className="font-display text-hero-mobile font-semibold tracking-tight text-balance lg:text-display">
              {BREAKSMITH_HERO.headline.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>

            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/65 lg:mt-5 lg:text-base lg:leading-relaxed">
              {BREAKSMITH_HERO.lead}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 lg:mt-8">
              <Link
                href={PRIMARY_CTA.href}
                className="group/cta inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-sm bg-white px-5 text-sm font-semibold text-ink transition-colors duration-200 hover:bg-white/90 lg:h-11 lg:px-6"
              >
                {PRIMARY_CTA.label}
                <IconArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-0.5" />
              </Link>
              <Button href="/#products" variant="secondary">
                All products
              </Button>
            </div>
          </div>

          {/* Interactive 5-step QA workflow */}
          <BreaksmithWorkflow
            step={qaStep}
            paused={!canAnimate}
            onSelect={(index) => {
              elapsedRef.current = QA_STEPS[index].start;
              setQaStep(index);
            }}
          />
        </div>
      </div>
    </section>
  );
}
