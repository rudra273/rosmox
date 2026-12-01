import Link from "next/link";

import Faq from "@/components/Faq";
import { IconArrowRight, IconArrowUpRight, IconCheck } from "@/components/icons";
import { PILLAR_ILLUSTRATIONS } from "@/components/PillarIllustrations";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import RevealText from "@/components/ui/RevealText";
import { PRINCIPLES, TEAM } from "@/lib/about";
import { cssDelay, STAGGER } from "@/lib/motion";
import { PRODUCTS } from "@/lib/products";
import { PRIMARY_CTA, SITE } from "@/lib/site";

/* ──────────────────────────────────────────────────────────
   AboutPage — body of /about.

     1. Hero (dark)               — company positioning + quick CTAs
     2. Commitments (light)       — 2×2 matte tiles with original SVGs
                                    linking to /about/[slug]
     3. Team (dark)               — founders behind ROSMOX
     4. FAQ (light)               — embedded FAQ accordion card
     5. Policies & Resources      — Privacy policies, FAQ, company links,
                                    and direct contact channels
     6. Closing CTA (dark)
   ────────────────────────────────────────────────────────── */

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

type ResourceLink = {
  label: string;
  href: string;
  external?: boolean;
};

const POLICY_LINKS: ResourceLink[] = [
  { label: "Website Privacy Policy", href: "/privacy" },
  { label: "Data Security Practices", href: "/about/data-security" },
  ...PRODUCTS.filter((p) => p.privacyPolicyPath).map((p) => ({
    label: `${p.name} Privacy Policy`,
    href: p.privacyPolicyPath!,
  })),
  {
    label: "Vidyakalp Account Deletion",
    href: "/products/vidyakalp/delete-account",
  },
];

const COMPANY_LINKS: ResourceLink[] = [
  { label: "Case Studies", href: "/case-studies" },
  { label: "Business Solutions & Industries", href: "/solutions" },
  { label: "Frequently Asked Questions", href: "#faq" },
  { label: "Insights & Blog", href: "/blog" },
];

const CONTACT_LINKS: ResourceLink[] = [
  { label: "Discuss Your Project", href: "/contact" },
  { label: "Share Feedback", href: "/feedback" },
  { label: SITE.email, href: `mailto:${SITE.email}`, external: true },
  {
    label: SITE.successEmail,
    href: `mailto:${SITE.successEmail}`,
    external: true,
  },
  {
    label: SITE.adminEmail,
    href: `mailto:${SITE.adminEmail}`,
    external: true,
  },
];

const RESOURCE_GROUPS: { title: string; desc: string; links: ResourceLink[] }[] =
  [
    {
      title: "Privacy & Trust",
      desc: "How ROSMOX handles data across our website, engagements, and published apps.",
      links: POLICY_LINKS,
    },
    {
      title: "Company & Work",
      desc: "Explore our shipped work, industry playbooks, common questions, and writing.",
      links: COMPANY_LINKS,
    },
    {
      title: "Direct Contact",
      desc: "Reach the right inbox directly for new projects, support, or administration.",
      links: CONTACT_LINKS,
    },
  ];

export default function AboutPage() {
  return (
    <>
      {/* ── 1. Hero (dark) ── */}
      <section data-theme="dark" className="bg-ink text-white">
        <div className="container-page pb-20 pt-32 md:pb-24 md:pt-40">
          <h1 className="max-w-4xl font-display text-display font-semibold text-white">
            <span className="line-mask">
              <span className="line" style={cssDelay(60)}>
                ROSMOX brings AI and engineering together to transform the
                technology you rely on.
              </span>
            </span>
          </h1>

          <p
            className="reveal-rise mt-6 max-w-2xl text-lead text-white/60"
            style={cssDelay(160)}
          >
            We combine practical thinking, product engineering, and direct
            accountability to build AI systems, software products, and everyday
            business tools that hold up in real use.
          </p>

          <div
            className="reveal-rise mt-9 flex flex-wrap items-center gap-3"
            style={cssDelay(240)}
          >
            <Button href={PRIMARY_CTA.href} size="lg" arrow="right">
              {PRIMARY_CTA.label}
            </Button>
            <Button href="#faq" size="lg" variant="secondary">
              Common questions
            </Button>
          </div>

          <dl
            className="reveal-rise mt-14 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-3"
            style={cssDelay(300)}
          >
            <div>
              <dt className="text-xs text-white/45">Focus</dt>
              <dd className="mt-1.5 text-sm font-medium text-white/90">
                Applied AI, Platforms, QA &amp; Search Visibility
              </dd>
            </div>
            <div>
              <dt className="text-xs text-white/45">Products</dt>
              <dd className="mt-1.5 text-sm font-medium text-white/90">
                {PRODUCTS.map((p) => p.name).join(" · ")}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-white/45">Direct enquiries</dt>
              <dd className="mt-1.5 text-sm font-medium text-white/90">
                <a
                  href={`mailto:${SITE.email}`}
                  className="transition-colors duration-200 hover:text-glow"
                >
                  {SITE.email}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ── 2. Core Commitments (light) ── */}
      <section data-theme="light" className="section-y bg-paper text-ink">
        <div className="container-page">
          <div className="max-w-2xl">
            <RevealText
              text="How we work"
              className="font-display text-h2 font-semibold text-ink"
            />
            <Reveal
              as="p"
              delay={0.08}
              className="mt-4 text-lead text-ink/60"
            >
              Four standards that guide how we design, protect, deliver, and
              support every system we build.
            </Reveal>
          </div>

          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-16">
            {PRINCIPLES.map((p, i) => {
              const Illustration = PILLAR_ILLUSTRATIONS[p.slug];
              return (
                <Reveal
                  as="li"
                  id={p.slug}
                  key={p.slug}
                  delay={(i % 2) * STAGGER}
                  className="scroll-mt-24"
                >
                  <Link
                    href={p.href}
                    className="group flex h-full flex-col rounded-lg bg-paper-2 p-7 transition-colors duration-300 hover:bg-ink/[0.06] lg:p-9"
                  >
                    <div className="flex items-start justify-between gap-6">
                      <div>
                        <span className="font-mono text-xs text-ink/45">
                          {p.n}
                        </span>
                        <h2 className="mt-2 font-display text-h3 font-semibold text-ink">
                          {p.title}
                        </h2>
                      </div>
                      <div className="hidden h-20 w-28 shrink-0 items-center justify-center text-ink sm:flex">
                        <Illustration className="h-full w-full" />
                      </div>
                    </div>

                    <p className="mt-4 font-display text-base font-medium leading-snug text-ink/85 lg:text-lg">
                      {p.lead}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink/65">
                      {p.body}
                    </p>

                    <ul className="mt-6 grid gap-2.5 border-t border-ink/10 pt-5 sm:grid-cols-2">
                      {p.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2 text-sm text-ink/75"
                        >
                          <IconCheck
                            aria-hidden
                            className="mt-0.5 h-4 w-4 shrink-0 text-primary-ink"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-ink transition-colors duration-200 group-hover:text-primary-ink">
                      <span>{p.ctaLabel}</span>
                      <IconArrowRight
                        aria-hidden
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ── 3. Team (dark) ── */}
      <section
        id="team"
        data-theme="dark"
        className="section-y scroll-mt-16 bg-ink text-white"
      >
        <div className="container-page">
          <div className="max-w-2xl">
            <RevealText
              text="The people you'll work with"
              className="font-display text-h2 font-semibold text-white"
            />
            <Reveal
              as="p"
              delay={0.08}
              className="mt-4 text-lead text-white/60"
            >
              No layers of hand-off — you speak directly with the founders and
              engineers responsible for your product.
            </Reveal>
          </div>

          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:max-w-3xl">
            {TEAM.map((member, i) => (
              <Reveal
                as="li"
                key={member.name}
                delay={i * STAGGER}
                className="flex items-center gap-5 rounded-lg border border-white/10 bg-surface p-6 lg:p-7"
              >
                <span
                  aria-hidden
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md bg-white/[0.06] font-display text-lg font-semibold text-white"
                >
                  {initials(member.name)}
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold tracking-tight text-white">
                    {member.name}
                  </h3>
                  <p className="mt-0.5 text-sm text-white/55">{member.role}</p>
                  {member.bio && (
                    <p className="mt-2.5 text-sm leading-relaxed text-white/65">
                      {member.bio}
                    </p>
                  )}
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 4. FAQ (light) ── */}
      <section
        id="faq"
        data-theme="light"
        className="section-y scroll-mt-20 bg-paper text-ink"
      >
        <div className="container-page">
          <Faq />
        </div>
      </section>

      {/* ── 5. Policies & Company Resources (light) ── */}
      <section
        id="policies"
        data-theme="light"
        className="section-y scroll-mt-20 border-t border-ink/10 bg-paper text-ink"
      >
        <div className="container-page">
          <div className="max-w-2xl">
            <RevealText
              text="Policies & company resources"
              className="font-display text-h2 font-semibold text-ink"
            />
            <Reveal
              as="p"
              delay={0.08}
              className="mt-4 text-lead text-ink/60"
            >
              Direct links to our privacy policies, security practices, common
              questions, and contact channels.
            </Reveal>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {RESOURCE_GROUPS.map((group, i) => (
              <Reveal
                key={group.title}
                delay={i * STAGGER}
                className="flex flex-col rounded-lg bg-paper-2 p-7 lg:p-8"
              >
                <h2 className="font-display text-h3 font-semibold text-ink">
                  {group.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink/60">
                  {group.desc}
                </p>

                <ul className="mt-6 flex flex-col divide-y divide-ink/10 border-t border-ink/10">
                  {group.links.map((item) => (
                    <li key={item.href}>
                      {item.external ? (
                        <a
                          href={item.href}
                          className="group flex items-center justify-between gap-3 py-3 text-sm font-medium text-ink/80 transition-colors duration-200 hover:text-primary-ink"
                        >
                          <span className="truncate">{item.label}</span>
                          <IconArrowUpRight
                            aria-hidden
                            className="h-3.5 w-3.5 shrink-0 text-ink/40 transition-transform duration-200 group-hover:-translate-y-px group-hover:translate-x-px group-hover:text-primary-ink"
                          />
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          className="group flex items-center justify-between gap-3 py-3 text-sm font-medium text-ink/80 transition-colors duration-200 hover:text-primary-ink"
                        >
                          <span>{item.label}</span>
                          <IconArrowRight
                            aria-hidden
                            className="h-3.5 w-3.5 shrink-0 text-ink/40 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-primary-ink"
                          />
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. Closing CTA (dark) ── */}
      <section data-theme="dark" className="section-y bg-ink text-white">
        <div className="container-page text-center">
          <RevealText
            text="Let’s talk about your next step."
            className="mx-auto max-w-2xl font-display text-h2 font-semibold text-white"
          />
          <Reveal
            as="p"
            delay={0.08}
            className="mx-auto mt-4 max-w-lg text-lead text-white/60"
          >
            Tell us what you want to build, improve, or simplify. We&apos;ll
            walk through a clear plan together.
          </Reveal>
          <Reveal
            delay={0.14}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Button href={PRIMARY_CTA.href} size="lg" arrow="right">
              {PRIMARY_CTA.label}
            </Button>
            <Button href={`mailto:${SITE.email}`} size="lg" variant="secondary">
              {SITE.email}
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
