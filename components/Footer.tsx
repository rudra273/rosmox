"use client";

import Link from "next/link";
import { m, useTransform } from "framer-motion";

import {
  CodexSkyBackdrop,
  EdgeDissolve,
  OverscrollHorizon,
  useBottomOverscroll,
} from "@/components/atmosphere";
import { IconArrowRight } from "@/components/icons";
import Logo from "@/components/ui/Logo";
import { DURATION, EASE_OUT, STAGGER } from "@/lib/motion";
import { PRODUCTS } from "@/lib/products";
import { SERVICES } from "@/lib/services";
import {
  NAV_LINKS,
  PRIMARY_CTA,
  SITE,
  SOCIAL_LINKS,
  type NavLink,
} from "@/lib/site";

/* ──────────────────────────────────────────────────────────
   Footer
   1. Upper · brand blurb + nav-link columns (real links only —
             Social appears once SOCIAL_LINKS has entries)
   2. Lower · legal bar + full-width ROSMOX vector wordmark.

   Uses `viewport={{ once: true, amount: "some" }}` (zero
   negative bottom margin) so bottom-of-page elements trigger
   immediately on mobile without requiring extra scroll.
   ────────────────────────────────────────────────────────── */

const FOOTER_VIEWPORT = { once: true, amount: "some" } as const;

const COLUMNS: { title: string; links: NavLink[] }[] = [
  {
    title: "Company",
    links: [
      { label: "Solutions", href: "/solutions" },
      ...NAV_LINKS,
      { label: "FAQ", href: "/#faq" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Services",
    links: SERVICES.map((s) => ({ label: s.title, href: s.href })),
  },
  {
    title: "Products",
    links: PRODUCTS.map((p) => ({ label: p.name, href: `/products/${p.slug}` })),
  },
  ...(SOCIAL_LINKS.length ? [{ title: "Social", links: SOCIAL_LINKS }] : []),
];

export default function Footer() {
  const { pull, reduceMotion } = useBottomOverscroll();
  const wordmarkLift = useTransform(pull, [0, 1], [0, -18]);

  return (
    <footer
      id="footer"
      data-theme="auto"
      className="relative w-full overflow-hidden border-t border-ink/10 bg-paper text-ink dark:border-white/10 dark:bg-ink dark:text-white"
    >
      {/* Quiet Codex Sky horizon at rest (light in Light Mode, nocturnal in Dark Mode) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 dark:hidden"
      >
        <CodexSkyBackdrop tone="light" className="scale-y-[-1] opacity-65" />
        <EdgeDissolve position="top" to="paper" size="half" />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden dark:block"
      >
        <CodexSkyBackdrop tone="dark" className="scale-y-[-1] opacity-40" />
        <EdgeDissolve position="top" to="ink" size="half" />
      </div>

      {/* ── Upper: brand + link columns ── */}
      <div className="container-page relative z-10 py-16 md:py-24">
        <div
          className={`grid grid-cols-2 gap-x-8 gap-y-12 ${
            COLUMNS.length === 4
              ? "md:grid-cols-[1.4fr_repeat(4,1fr)]"
              : "md:grid-cols-[1.6fr_repeat(3,1fr)]"
          }`}
        >
          {/* Brand blurb */}
          <m.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={FOOTER_VIEWPORT}
            transition={{ duration: DURATION.reveal, ease: EASE_OUT }}
            className="col-span-2 md:col-span-1"
          >
            <Logo tone="auto" className="h-4 sm:h-5 md:h-6" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink/60 dark:text-white/60">
              We design and build AI-native products, platforms and the
              experiences around them.
            </p>
            <Link
              href={PRIMARY_CTA.href}
              className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary-ink transition-colors duration-200 hover:text-primary-ink/80 dark:text-primary dark:hover:text-glow"
            >
              {PRIMARY_CTA.label}
              <IconArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
            <address className="mt-6 max-w-xs not-italic text-xs leading-relaxed text-ink/50 dark:text-white/50">
              {SITE.address.full}
            </address>
          </m.div>

          {/* Link columns */}
          {COLUMNS.map((col, i) => (
            <m.div
              key={col.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={FOOTER_VIEWPORT}
              transition={{
                duration: DURATION.reveal,
                delay: 0.05 + i * STAGGER,
                ease: EASE_OUT,
              }}
            >
              <h2 className="font-mono text-label uppercase text-ink/50 dark:text-white/50">
                {col.title}
              </h2>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => {
                  const external = link.href.startsWith("http");
                  return (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        {...(external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="link-underline text-sm text-ink/65 hover:text-ink dark:text-white/65 dark:hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </m.div>
          ))}
        </div>
      </div>

      {/* ── Lower: legal bar + custom ROSMOX vector wordmark ── */}
      <div className="relative z-10 w-full border-t border-ink/10 dark:border-white/10">
        <div className="container-page flex flex-col gap-4 py-6 md:flex-row md:items-center md:justify-between">
          <p
            suppressHydrationWarning
            className="font-mono text-label uppercase text-ink/55 dark:text-white/55"
          >
            © {new Date().getFullYear()} {SITE.name} — All rights reserved
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link
              href="/privacy"
              className="link-underline text-sm text-ink/55 hover:text-ink dark:text-white/55 dark:hover:text-white"
            >
              Privacy
            </Link>
            <a
              href={`mailto:${SITE.email}`}
              className="link-underline text-sm text-ink/55 hover:text-ink dark:text-white/55 dark:hover:text-white"
            >
              {SITE.email}
            </a>
            <a
              href={`mailto:${SITE.successEmail}`}
              className="link-underline text-sm text-ink/55 hover:text-ink dark:text-white/55 dark:hover:text-white"
            >
              {SITE.successEmail}
            </a>
          </div>
        </div>

        {/* Full-width custom ROSMOX SVG wordmark — buoys gently on elastic bottom overscroll */}
        <div
          aria-hidden
          className="relative z-10 w-full overflow-hidden px-4 pb-4 pt-2 md:px-8 md:pb-6 md:pt-4"
        >
          <m.div style={reduceMotion ? undefined : { y: wordmarkLift }}>
            <m.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={FOOTER_VIEWPORT}
              transition={{ duration: DURATION.reveal, ease: EASE_OUT }}
            >
              <Logo tone="auto" fade decorative className="h-auto w-full" />
            </m.div>
          </m.div>
        </div>
      </div>

      {/* Elastic Codex Sky aurora that rises when scrolling past the bottom and springs back on release */}
      {!reduceMotion && <OverscrollHorizon pull={pull} />}
    </footer>
  );
}
