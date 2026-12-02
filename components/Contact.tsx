import Link from "next/link";

import ContactForm from "@/components/ContactForm";
import Faq from "@/components/Faq";
import { IconArrowRight, IconArrowUpRight } from "@/components/icons";
import { BrandMark } from "@/components/ui/Logo";
import Reveal from "@/components/ui/Reveal";
import RevealText from "@/components/ui/RevealText";
import { PRIMARY_CTA, SITE } from "@/lib/site";

/* ──────────────────────────────────────────────────────────
   FAQ + Contact — one light sheet, two sections.

   The FAQ card sits cleanly above, followed by an unboxed
   editorial Contact section directly on the white surface:
   copy + direct channels on the left, compact 3-field form
   directly on the page on the right (no outer card wrapper).
   ────────────────────────────────────────────────────────── */

export default function Contact() {
  return (
    <div data-theme="light" className="section-y relative z-10 bg-paper text-ink">
      <section
        id="faq"
        data-theme="light"
        className="container-page scroll-mt-24"
      >
        <Faq />
      </section>

      <section
        id="contact"
        data-theme="light"
        data-cta-off="late"
        className="container-page mt-20 scroll-mt-24 border-t border-ink/10 pt-16 lg:mt-24 lg:pt-20"
      >
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* ── Left: heading + direct channels ── */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <Reveal>
                <BrandMark className="mb-5 h-7 w-7 text-ink" />
              </Reveal>
              <RevealText
                text="Start a conversation"
                className="font-display text-h2 font-semibold text-ink"
              />
              <Reveal
                as="p"
                delay={0.08}
                className="mt-4 max-w-md text-lead text-ink/65"
              >
                Tell us what you&apos;re building or looking to improve. We read
                every message and reply within one business day.
              </Reveal>
            </div>

            <Reveal
              delay={0.14}
              className="mt-10 flex flex-col gap-5 border-t border-ink/10 pt-6 lg:mt-16"
            >
              <div>
                <p className="text-xs text-ink/50">Direct email</p>
                <a
                  href={`mailto:${SITE.email}`}
                  className="group mt-1 inline-flex items-center gap-1.5 font-display text-lg font-medium text-ink transition-colors duration-200 hover:text-primary-ink"
                >
                  <span>{SITE.email}</span>
                  <IconArrowUpRight
                    aria-hidden
                    className="h-4 w-4 text-ink/45 transition-[color,transform] duration-200 group-hover:-translate-y-px group-hover:translate-x-px group-hover:text-primary-ink"
                  />
                </a>
              </div>

              <div>
                <Link
                  href={PRIMARY_CTA.href}
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink/70 transition-colors duration-200 hover:text-primary-ink"
                >
                  <span>Have a detailed brief? Use the full contact form</span>
                  <IconArrowRight
                    aria-hidden
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* ── Right: compact form directly on the page (no card) ── */}
          <Reveal delay={0.1} className="lg:col-span-7 lg:pt-12">
            <ContactForm tone="light" compact />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
