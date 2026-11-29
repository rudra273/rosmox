/* ──────────────────────────────────────────────────────────
   Hero slides — components/Hero.tsx

   Four distinct Apple HIG neutral surfaces & compositions:
     01 Enterprise AI      · Obsidian  · Full-width editorial type over photography
     02 Breaksmith         · Obsidian    · Illustrated QA walkthrough
     03 Business Solutions · Soft mist   · Editorial visual showcase (swappable image)
     04 Applied AI         · Pure white  · 3D morphing particle sculpture (video-ready)

   All copy is grounded in real ROSMOX capabilities, products,
   and services (no invented stats or testimonials).
   ────────────────────────────────────────────────────────── */

export type HeroSurface = "obsidian" | "white" | "mist" | "graphite";

export type HeroStage =
  | { kind: "editorial" }
  | {
      kind: "image";
      src: string;
      alt: string;
      caption: string;
      width: number;
      height: number;
    }
  | { kind: "qa-workflow" }
  | { kind: "ai-particles" }
  | {
      kind: "video";
      src: string;
      poster: string;
      alt: string;
      caption?: string;
    };

export type HeroSlide = {
  id: string;
  index: string;
  tab: string;
  theme: "dark" | "light";
  surface: HeroSurface;
  backgroundSrc?: string;
  headline: readonly string[];
  lead: string;
  primaryCta: { label: string; href: string };
  stage: HeroStage;
};

export const HERO_SLIDE_DURATION_MS = 6500;

const FIBER_BACKGROUND = "/hero/fiber-optic-current.webp";

export const HERO_SLIDES: readonly HeroSlide[] = [
  {
    id: "enterprise-ai",
    index: "01",
    tab: "Enterprise AI",
    theme: "dark",
    surface: "obsidian",
    backgroundSrc: FIBER_BACKGROUND,
    headline: ["Enterprise AI, engineered", "for real business outcomes."],
    lead: "We partner with organizations to build production AI systems, custom digital platforms, and reliable software around how your teams actually work.",
    primaryCta: { label: "Discuss your project", href: "/contact" },
    stage: { kind: "editorial" },
  },
  {
    id: "breaksmith",
    index: "02",
    tab: "Breaksmith",
    theme: "dark",
    surface: "obsidian",
    backgroundSrc: "/hero/breaksmith-code-path.webp",
    headline: ["Meet your autonomous QA agent."],
    lead: "Breaksmith explores your app, reviews pull requests, and shows your team what it found, with evidence for each bug.",
    primaryCta: { label: "Explore Breaksmith", href: "/products/breaksmith" },
    stage: { kind: "qa-workflow" },
  },
  {
    id: "business-solutions",
    index: "03",
    tab: "Business Solutions",
    theme: "light",
    surface: "mist",
    headline: ["Websites, billing, and", "automation that work together."],
    lead: "From search-ready business websites to GST billing, Google Workspace, and automated WhatsApp follow-ups — one team, built around how you work.",
    primaryCta: { label: "Explore solutions", href: "/solutions" },
    stage: {
      kind: "image",
      src: "/products/storely/storely-banner.webp",
      alt: "Storely retail app screens showing inventory, sales dashboard, and GST billing",
      caption: "Connected operations — Websites, billing & automation",
      width: 1920,
      height: 1080,
    },
  },
  {
    id: "applied-ai",
    index: "04",
    tab: "Applied AI",
    theme: "light",
    surface: "white",
    headline: ["Practical AI grounded in", "your workflows and data."],
    lead: "Assistants, workflow automation, and custom mobile and web products — designed with clear guardrails, human review, and full ownership.",
    primaryCta: { label: "Explore AI services", href: "/services/artificial-intelligence" },
    stage: { kind: "ai-particles" },
  },
] as const;

export const QA_STEPS = [
  { label: "Graph", title: "Map the codebase", start: 0 },
  { label: "API", title: "Check the endpoint", start: 1650 },
  { label: "Interface", title: "Submit the form", start: 2900 },
  { label: "Tests", title: "Write unit tests", start: 6400 },
  { label: "Report", title: "Collect the evidence", start: 7900 },
] as const;

export const QA_DURATION_MS = 9800;
