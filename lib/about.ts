/* ──────────────────────────────────────────────────────────
   About & core commitment content — single source for:
     · homepage About tiles (components/About.tsx)
     · /about overview page (components/AboutPage.tsx)
     · individual /about/[slug] pages (components/PillarDetail.tsx)
     · sitemap.ts

   All copy reflects real ROSMOX practices — no invented
   certifications, stats, or client claims.
   ────────────────────────────────────────────────────────── */

export type PrincipleSlug =
  | "applied-ai"
  | "data-security"
  | "delivery-commitment"
  | "long-term-support";

export type Principle = {
  slug: PrincipleSlug;
  n: string;
  title: string;
  /** Customer-POV CTA label on the homepage card */
  ctaLabel: string;
  /** Dedicated detail page route */
  href: string;
  /** Homepage tile — one or two concise sentences */
  desc: string;
  /* ── /about & /about/[slug] detail ── */
  lead: string;
  body: string;
  points: string[];
  /** Individual page: concrete practice areas */
  practices: { title: string; desc: string }[];
  /** Individual page: step-by-step client experience */
  steps: { title: string; desc: string }[];
  /** Optional contextual links to real ROSMOX pages */
  link?: { label: string; href: string };
  relatedLinks?: { label: string; href: string }[];
};

export const PRINCIPLES: Principle[] = [
  {
    slug: "applied-ai",
    n: "01",
    title: "Applied AI",
    ctaLabel: "Our approach",
    href: "/about/applied-ai",
    desc: "Practical AI and engineering built around your workflows, tested against real daily use before release.",
    lead: "Practical AI built to hold up in everyday work.",
    body: "We design and engineer AI systems and software around how your team actually operates. We review progress against agreed goals, test how things behave in practice, and refine the details before handover so the result fits the way your business works.",
    points: [
      "Built around real workflows and goals",
      "Evaluated against realistic examples before launch",
      "Human review built in at agreed checkpoints",
      "Tested and refined with your team before handover",
    ],
    practices: [
      {
        title: "Workflow-first design",
        desc: "We start by mapping how your team handles documents, requests, or approvals today — and only introduce AI where it removes real friction.",
      },
      {
        title: "Grounded in your data",
        desc: "Assistants and automations pull from your own records, catalogues, and internal documentation rather than generic assumptions.",
      },
      {
        title: "Human-in-the-loop checkpoints",
        desc: "Critical decisions, customer messages, and record updates stay behind clear review and approval steps you define.",
      },
      {
        title: "Tested on realistic cases",
        desc: "Before anything goes live, we evaluate outputs against real edge cases and everyday inputs alongside your team.",
      },
    ],
    steps: [
      {
        title: "Audit the workflow",
        desc: "Identify the repetitive bottlenecks, data sources, and success criteria that actually matter to your team.",
      },
      {
        title: "Design guardrails",
        desc: "Define what the system can automate on its own, what requires human approval, and how outputs will be checked.",
      },
      {
        title: "Build & evaluate",
        desc: "Develop in focused stages and test against real scenarios, refining prompts, integrations, and UI based on feedback.",
      },
      {
        title: "Deploy & monitor",
        desc: "Roll out into daily operations with clear visibility into usage, costs, and areas for ongoing improvement.",
      },
    ],
    relatedLinks: [
      { label: "Explore AI services", href: "/services/artificial-intelligence" },
      { label: "See Breaksmith", href: "/products/breaksmith" },
      { label: "See Orbit AI", href: "/products/orbit-ai" },
    ],
  },
  {
    slug: "data-security",
    n: "02",
    title: "Data Security",
    ctaLabel: "Security practices",
    href: "/about/data-security",
    desc: "Clear controls on where your information lives, who can access it, and how external tools or AI handle it.",
    lead: "You stay in control of where your information goes and how it is used.",
    body: "We agree how project information will be accessed, shared, and handled before development starts. When external platforms or AI tools are involved, those choices form part of the conversation so safeguards match the sensitivity of your business data.",
    points: [
      "Agreed boundaries for how project data is used",
      "Access limited to the people who need it",
      "Full transparency on external APIs and AI models",
      "Safeguards matched to the sensitivity of your project",
    ],
    practices: [
      {
        title: "Least-privilege access",
        desc: "Repositories, environments, and business data are restricted to the specific people and services required to deliver your project.",
      },
      {
        title: "Clarity on AI & third-party tools",
        desc: "Whenever an LLM API, cloud provider, or integration is used, we document what data is sent, how it is retained, and your configuration options.",
      },
      {
        title: "Clean environment separation",
        desc: "Development, testing, and production credentials are kept separate so real customer data is not exposed during routine testing.",
      },
      {
        title: "Account & data ownership",
        desc: "Domains, cloud accounts, databases, and third-party workspaces are set up in your business name so control stays with you.",
      },
    ],
    steps: [
      {
        title: "Classify what's sensitive",
        desc: "Review what customer, financial, or operational data your system will touch and agree how it should be handled.",
      },
      {
        title: "Agree tools & providers",
        desc: "Select hosting, authentication, and AI model providers with clear data-handling terms before building.",
      },
      {
        title: "Configure access & safeguards",
        desc: "Apply role-based permissions, secret management, and reviewable audit trails suited to your application.",
      },
      {
        title: "Document & hand over",
        desc: "Transfer administrative control and provide a clear record of every connected service, credential, and access boundary.",
      },
    ],
    link: { label: "Website privacy policy", href: "/privacy" },
    relatedLinks: [
      { label: "Website privacy policy", href: "/privacy" },
      { label: "Explore Business Solutions", href: "/solutions" },
    ],
  },
  {
    slug: "delivery-commitment",
    n: "03",
    title: "Delivery Commitment",
    ctaLabel: "Our process",
    href: "/about/delivery-commitment",
    desc: "Defined scope, transparent pricing, and full ownership of your code, accounts, and handover documentation.",
    lead: "Clear scope, steady milestones, and full ownership from day one.",
    body: "We establish the scope, costs, responsibilities, and ownership before work begins. As the project develops, we keep you informed and discuss how proposed changes affect the plan. Handover covers the agreed files, access, and documentation, so you know what you’re receiving and how to use it.",
    points: [
      "Agreed scope, costs, and responsibilities upfront",
      "Regular progress updates and working demos",
      "Scope changes discussed before proceeding",
      "Complete ownership of code, accounts, and docs",
    ],
    practices: [
      {
        title: "Plain-language proposals",
        desc: "Every engagement starts with a written breakdown of what will be built, how long each stage takes, and what it costs — no vague retainers.",
      },
      {
        title: "Visible staged progress",
        desc: "You review working software in stages rather than waiting months for a final reveal, keeping decisions grounded in real screens.",
      },
      {
        title: "No surprise scope drift",
        desc: "When priorities shift mid-project, we outline the timeline and cost impact clearly so you decide before any extra work begins.",
      },
      {
        title: "Clean, usable handover",
        desc: "At completion you receive your source code, deployment access, admin credentials, and practical documentation your team can actually follow.",
      },
    ],
    steps: [
      {
        title: "Scope & align",
        desc: "Define business goals, deliverables, timeline, and fixed milestones in plain language.",
      },
      {
        title: "Design & prototype",
        desc: "Validate key flows and architecture early so technical and design decisions are agreed before full build.",
      },
      {
        title: "Build in milestones",
        desc: "Deliver working increments with regular check-ins, testing, and clear status updates.",
      },
      {
        title: "Verify & hand over",
        desc: "Complete final checks, walk your team through the system, and transfer all agreed assets and documentation.",
      },
    ],
    relatedLinks: [
      { label: "Explore Product & Platform Development", href: "/services/product-platform-development" },
      { label: "Explore Software Testing & QA", href: "/services/software-testing-qa" },
    ],
  },
  {
    slug: "long-term-support",
    n: "04",
    title: "Long-Term Support",
    ctaLabel: "Learn more",
    href: "/about/long-term-support",
    desc: "Ongoing maintenance, issue resolution, and planned improvements shaped around how your business evolves.",
    lead: "Reliable support that continues well beyond launch.",
    body: "Support is agreed around your solution and the needs of your business. That may include resolving issues, ongoing maintenance, or planning improvements. We clarify what is covered and how to get help, giving you a practical way to keep the work useful as your needs evolve.",
    points: [
      "Support arrangements agreed around your needs",
      "A clear, direct route for reporting issues",
      "Routine maintenance and dependency updates",
      "Planned improvements paced to your priorities",
    ],
    practices: [
      {
        title: "Direct communication",
        desc: "When something needs attention, you reach the engineers who know your system — not a generic ticket queue.",
      },
      {
        title: "Proactive maintenance",
        desc: "Dependencies, platform APIs, and browsers change over time. We help keep your software stable, fast, and up to date.",
      },
      {
        title: "Post-launch refinement",
        desc: "Real customer usage always reveals opportunities. We help prioritize small, high-value improvements once your system is live.",
      },
      {
        title: "Flexible engagement",
        desc: "Whether you need light monthly upkeep or ongoing feature development, support is structured around what your business actually uses.",
      },
    ],
    steps: [
      {
        title: "Stabilise after launch",
        desc: "Monitor real-world usage closely after go-live and resolve any early friction quickly.",
      },
      {
        title: "Agree support scope",
        desc: "Set clear expectations for response channels, maintenance windows, and what is included.",
      },
      {
        title: "Maintain & protect",
        desc: "Handle routine updates, backups, performance checks, and bug fixes without disrupting daily work.",
      },
      {
        title: "Evolve with your business",
        desc: "Plan and ship new features, integrations, or AI workflows as your team and customer base grow.",
      },
    ],
    relatedLinks: [
      { label: "Explore Business Solutions", href: "/solutions" },
      { label: "Talk to our team", href: "/contact" },
    ],
  },
];

export function getPrinciple(slug: string): Principle | undefined {
  return PRINCIPLES.find((p) => p.slug === slug);
}

/* Real people only. `bio` is optional — add one in their own words. */
export type TeamMember = { name: string; role: string; bio?: string };

export const TEAM: TeamMember[] = [
  { name: "Mahesh", role: "Co-founder" },
  { name: "Rudra", role: "Co-founder" },
];
