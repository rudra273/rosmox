"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";

import { IconArrowRight, IconCheck } from "@/components/icons";
import Reveal from "@/components/ui/Reveal";
import RevealText from "@/components/ui/RevealText";
import { DURATION, EASE_OUT, SPRING } from "@/lib/motion";
import { PRODUCTS, type Product } from "@/lib/products";

/* ──────────────────────────────────────────────────────────
   Products — interactive tabbed product canvas on light.

   A segmented switcher glides cleanly across ROSMOX's four
   products, updating a matte showcase stage with key features
   on the left and a large 16:9 real UI preview on the right.
   ────────────────────────────────────────────────────────── */

const PRODUCT_CATEGORY: Record<string, string> = {
  breaksmith: "AI Testing",
  vidyakalp: "AI Learning · Android",
  storely: "Retail Operations · Android",
  "orbit-ai": "AI Platform",
};

const PRODUCT_IMAGE_SIZE: Record<string, { width: number; height: number }> = {
  breaksmith: { width: 2940, height: 1604 },
  vidyakalp: { width: 1672, height: 941 },
  storely: { width: 1672, height: 941 },
  "orbit-ai": { width: 1672, height: 941 },
};

const categoryOf = (p: Product) => PRODUCT_CATEGORY[p.slug] ?? p.tag;

export default function Products() {
  const [active, setActive] = useState(0);
  const current = PRODUCTS[active];

  return (
    <section
      id="products"
      data-theme="light"
      className="section-y relative scroll-mt-16 bg-paper text-ink"
    >
      <div className="container-page">
        <div className="max-w-2xl">
          <RevealText
            text="Making AI products for everyday work."
            className="font-display text-h2 font-semibold text-ink"
          />
          <Reveal as="p" delay={0.08} className="mt-4 text-lead text-ink/60">
            Focused solutions for real businesses, designed and built by ROSMOX.
          </Reveal>
        </div>

        <div className="mt-10 lg:mt-14">
          {/* Segmented switcher — balanced 2×2 grid on phones, single-row pill bar from sm up */}
          <div
            role="tablist"
            aria-label="ROSMOX products"
            className="grid w-full grid-cols-2 gap-1 rounded-md bg-paper-2 p-1 sm:inline-flex sm:w-auto sm:items-center"
          >
            {PRODUCTS.map((product, i) => {
              const isActive = active === i;
              return (
                <button
                  key={product.slug}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(i)}
                  className={`relative rounded-sm px-4 py-2.5 text-center text-sm font-medium transition-colors duration-200 sm:py-2 ${
                    isActive ? "text-ink" : "text-ink/60 hover:text-ink"
                  }`}
                >
                  {isActive && (
                    <m.span
                      layoutId="products-tab-pill"
                      transition={SPRING}
                      aria-hidden
                      className="absolute inset-0 rounded-sm bg-paper shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{product.name}</span>
                </button>
              );
            })}
          </div>

          {/* Matte showcase stage */}
          <div className="mt-5 overflow-hidden rounded-lg bg-paper-2 p-6 md:p-8 lg:p-10">
            <AnimatePresence mode="wait">
              <m.div
                key={current.slug}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: DURATION.base, ease: EASE_OUT }}
                className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
              >
                {/* Copy + key capabilities */}
                <div className="flex flex-col lg:col-span-5">
                  <p className="text-xs font-medium text-primary-ink">
                    {categoryOf(current)}
                  </p>
                  <h3 className="mt-2 font-display text-h3 font-semibold text-ink">
                    {current.name}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-ink/65">
                    {current.tagline}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-ink/10 pt-5">
                    {current.features.slice(0, 3).map((feat) => (
                      <li
                        key={feat.title}
                        className="flex items-start gap-2.5 text-sm text-ink/80"
                      >
                        <IconCheck
                          aria-hidden
                          className="mt-0.5 h-4 w-4 shrink-0 text-primary-ink"
                        />
                        <span>
                          <strong className="font-medium text-ink">
                            {feat.title}:
                          </strong>{" "}
                          <span className="text-ink/65">{feat.desc}</span>
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <Link
                      href={`/products/${current.slug}`}
                      className="group inline-flex items-center gap-2 rounded-sm bg-ink px-4 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-ink/90"
                    >
                      <span>Explore {current.name}</span>
                      <IconArrowRight
                        aria-hidden
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </div>
                </div>

                {/* Uncropped product UI inside monochrome Apple-style window frame */}
                <div className="lg:col-span-7">
                  <Link
                    href={`/products/${current.slug}`}
                    className="block overflow-hidden rounded-lg border border-ink/15 bg-paper shadow-lg shadow-ink/10"
                  >
                    <div
                      aria-hidden
                      className="flex h-9 items-center justify-between border-b border-ink/10 bg-paper px-3.5"
                    >
                      <span className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full border border-ink/20 bg-ink/15" />
                        <span className="h-2.5 w-2.5 rounded-full border border-ink/20 bg-ink/15" />
                        <span className="h-2.5 w-2.5 rounded-full border border-ink/20 bg-ink/15" />
                      </span>
                      <span className="text-xs font-medium text-ink/45">
                        {current.name}
                      </span>
                      <span className="w-11" />
                    </div>

                    <Image
                      src={current.image}
                      alt={current.imageAlt ?? `${current.name} interface`}
                      width={PRODUCT_IMAGE_SIZE[current.slug]?.width ?? 1672}
                      height={PRODUCT_IMAGE_SIZE[current.slug]?.height ?? 941}
                      sizes="(min-width: 1280px) 740px, (min-width: 1024px) 56vw, 94vw"
                      className="block h-auto w-full"
                    />
                  </Link>
                </div>
              </m.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
