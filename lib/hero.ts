/* ──────────────────────────────────────────────────────────
   Hero slides — components/Hero.tsx

   Four distinct Apple HIG neutral surfaces & compositions:
     01 Enterprise AI      · Matte black · Full-width editorial typography
     02 Breaksmith         · Pure white  · Real product UI showcase
     03 Business Solutions · Soft mist   · Editorial visual showcase (swappable image)
     04 Applied AI         · Graphite    · Live coded AI execution flow (video-ready)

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
  | { kind: "ai-flow" }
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
  headline: readonly string[];
  lead: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  stage: HeroStage;
};

export const HERO_SLIDE_DURATION_MS = 6500;

export const HERO_SLIDES: readonly HeroSlide[] = [
  {
    id: "enterprise-ai",
    index: "01",
    tab: "Enterprise AI",
    theme: "dark",
    surface: "obsidian",
    headline: ["Enterprise AI, engineered", "for real business outcomes."],
    lead: "We partner with organizations to build production AI systems, custom digital platforms, and reliable software around how your teams actually work.",
    primaryCta: { label: "Discuss your project", href: "/contact" },
    secondaryCta: { label: "Explore services", href: "/#services" },
    stage: { kind: "editorial" },
  },
  {
    id: "breaksmith",
    index: "02",
    tab: "Breaksmith",
    theme: "light",
    surface: "white",
    headline: ["AI that breaks your app", "before your users do."],
    lead: "Autonomous QA that explores your application, maps APIs, reviews pull requests, and hands your team every bug with proof.",
    primaryCta: { label: "Explore Breaksmith", href: "/products/breaksmith" },
    secondaryCta: { label: "Testing & QA", href: "/services/software-testing-qa" },
    stage: {
      kind: "image",
      src: "/products/breaksmith/breaksmith-overview.webp",
      alt: "Breaksmith workspace showing the software map of files, routes, and connections",
      caption: "Breaksmith — Software map & automated QA",
      width: 2940,
      height: 1604,
    },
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
    secondaryCta: { label: "See Storely", href: "/products/storely" },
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
    theme: "dark",
    surface: "graphite",
    headline: ["Practical AI grounded in", "your workflows and data."],
    lead: "Assistants, workflow automation, and custom mobile and web products — designed with clear guardrails, human review, and full ownership.",
    primaryCta: { label: "Explore AI services", href: "/services/artificial-intelligence" },
    secondaryCta: { label: "Explore Orbit AI", href: "/products/orbit-ai" },
    stage: { kind: "ai-flow" },
  },
] as const;
