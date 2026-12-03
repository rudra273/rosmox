import Link from "next/link";

import { CodexSkyBackdrop } from "@/components/atmosphere";
import { IconArrowRight } from "@/components/icons";
import { HOME_HERO } from "@/lib/hero";

/* ──────────────────────────────────────────────────────────
   Hero — single full-viewport editorial opening on dark
   Codex Sky atmosphere, dissolving seamlessly into ink.

   · Server component: zero client JS overhead on LCP.
   · Paints immediately with all copy visible so first paint
     never waits for hydration.
   · Sets `data-theme="dark"` so the sticky Navbar renders
     in dark mode over the luminous sky canvas.
   ────────────────────────────────────────────────────────── */

export default function Hero() {
  return (
    <section
      id="hero"
      data-theme="dark"
      data-cta-off
      aria-label="ROSMOX overview"
      className="relative isolate flex h-svh flex-col overflow-clip bg-ink text-white lg:h-auto lg:min-h-svh"
    >
      <CodexSkyBackdrop
        tone="dark"
        dissolveTo="ink"
        dissolveSize="half"
        className="-z-10"
      />

      <div className="container-page flex flex-1 items-center justify-center pt-20 pb-12 lg:pt-28 lg:pb-16">
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
          <h1 className="font-display text-hero-mobile font-semibold tracking-tight text-balance text-white lg:text-hero">
            {HOME_HERO.headline.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/75 max-lg:leading-relaxed lg:mt-5 lg:text-lead">
            {HOME_HERO.lead}
          </p>

          <div className="mt-5 flex justify-center lg:mt-8">
            <Link
              href={HOME_HERO.primaryCta.href}
              className="group/cta inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-sm bg-white px-5 text-sm font-semibold text-ink transition-colors duration-200 hover:bg-white/90 lg:h-11 lg:px-6"
            >
              {HOME_HERO.primaryCta.label}
              <IconArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
