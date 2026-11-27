import Link from "next/link";

import { IconArrowRight } from "@/components/icons";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import RevealText from "@/components/ui/RevealText";
import { STAGGER } from "@/lib/motion";
import { SOLUTIONS } from "@/lib/solutions";

/* ──────────────────────────────────────────────────────────
   SolutionsOverview — concise homepage index of turnkey
   business systems from lib/solutions.ts, rendered on pure
   white with tinted row cards.
   ────────────────────────────────────────────────────────── */

export default function SolutionsOverview() {
  return (
    <section
      id="solutions"
      data-theme="light"
      className="section-y scroll-mt-16 border-t border-ink/10 bg-paper text-ink"
    >
      <div className="container-page">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow tone="light">Business Solutions</Eyebrow>
            </Reveal>
            <RevealText
              text="Practical systems for everyday business operations."
              className="mt-4 max-w-2xl font-display text-h2 font-semibold text-ink"
            />
          </div>
          <Reveal delay={0.08} className="lg:col-span-5 lg:flex lg:justify-end">
            <Button href="/solutions" variant="secondary-light" arrow="right">
              Explore all solutions &amp; industry playbooks
            </Button>
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-3">
          {SOLUTIONS.map((sol, i) => (
            <Reveal as="li" key={sol.slug} delay={i * STAGGER}>
              <Link
                href={`/solutions#${sol.slug}`}
                className="group grid items-center gap-4 rounded-md border border-ink/10 bg-paper-2 p-5 transition-colors duration-150 hover:border-ink/20 hover:bg-paper-3/60 md:grid-cols-12 md:gap-6 md:px-6 md:py-5"
              >
                <div className="flex items-center gap-4 md:col-span-4">
                  <span className="font-mono text-xs text-primary-ink">
                    {sol.n}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold tracking-tight text-ink">
                      {sol.title}
                    </h3>
                    <p className="mt-0.5 font-mono text-label text-ink/55">
                      {sol.tag}
                    </p>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-ink/70 md:col-span-6">
                  {sol.outcome}
                </p>

                <div className="flex items-center justify-start md:col-span-2 md:justify-end">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-ink">
                    Details
                    <IconArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
