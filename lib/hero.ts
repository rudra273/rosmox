/* ──────────────────────────────────────────────────────────
   Hero data — homepage hero & dedicated subpage heroes.

   All copy is grounded in real ROSMOX capabilities, products,
   and services (no invented stats or testimonials).
   ────────────────────────────────────────────────────────── */

export const HOME_HERO = {
  headline: ["Enterprise AI, engineered", "for real business outcomes."],
  lead: "We partner with organizations to build production AI systems, custom digital platforms, and reliable software around how your teams actually work.",
  primaryCta: { label: "Discuss your project", href: "/contact" },
} as const;

export const BREAKSMITH_HERO = {
  backgroundSrc: "/hero/breaksmith-code-path.webp",
  headline: ["Meet Breaksmith,", "your autonomous QA agent."],
  lead: "Breaksmith explores your app, reviews pull requests, and shows your team what it found, with evidence for each bug.",
} as const;

export const ABOUT_HERO = {
  headline: [
    "ROSMOX brings AI and engineering together to transform the technology you rely on.",
  ],
  lead: "We combine practical thinking, product engineering, and direct accountability to build AI systems, software products, and everyday business tools that hold up in real use.",
  secondaryCta: {
    label: "Common questions",
    href: "#faq",
  },
} as const;

export const QA_STEPS = [
  { label: "Graph", title: "Map the codebase", start: 0 },
  { label: "API", title: "Check the endpoint", start: 1650 },
  { label: "Interface", title: "Submit the form", start: 2900 },
  { label: "Tests", title: "Write unit tests", start: 6400 },
  { label: "Report", title: "Collect the evidence", start: 7900 },
] as const;

export const QA_DURATION_MS = 9800;
