/* ──────────────────────────────────────────────────────────
   About content — the homepage About blocks (components/About.tsx)
   and the /about page (components/AboutPage.tsx) both read this.

   Each homepage block links to its section on /about via `slug`
   (/about#<slug>). The data block links to /privacy for specifics.
   ────────────────────────────────────────────────────────── */

export type PrincipleSlug = "quality" | "data-care" | "clarity" | "support";

export type Principle = {
  slug: PrincipleSlug;
  n: string;
  title: string;
  /** homepage block — one or two sentences */
  desc: string;
  /* ── /about detail ── */
  lead: string;
  body: string;
  points: string[];
  link?: { label: string; href: string };
};

export const PRINCIPLES: Principle[] = [
  {
    slug: "quality",
    n: "01",
    title: "Applied AI",
    desc: "Practical AI and engineering built around your workflows, tested against real daily use before release.",
    lead: "Practical AI built to hold up in everyday work.",
    body: "We design and engineer AI systems and software around how your team actually operates. We review progress against agreed goals, test how things behave in practice, and refine the details before handover so the result fits the way your business works.",
    points: [
      "Built around real workflows and goals",
      "Testing that reflects everyday use",
      "Reviews throughout the project",
      "Feedback addressed before handover",
    ],
  },
  {
    slug: "data-care",
    n: "02",
    title: "Data Security",
    desc: "Clear controls on where your information lives, who can access it, and how external tools or AI handle it.",
    lead: "You should understand where your information goes and how it is used.",
    body: "We agree how project information will be accessed, shared, and handled. When external platforms or AI tools are involved, those choices form part of the conversation. The approach reflects the sensitivity of your information and the requirements of your project.",
    points: [
      "Agreed use of project information",
      "Access limited to the people who need it",
      "Clarity on external tools and data sharing",
      "Safeguards suited to your project",
    ],
    link: { label: "Website privacy policy", href: "/privacy" },
  },
  {
    slug: "clarity",
    n: "03",
    title: "Delivery Commitment",
    desc: "Defined scope, transparent pricing, and full ownership of your code, accounts, and handover documentation.",
    lead: "You should know what to expect and what you’ll own.",
    body: "We establish the scope, costs, responsibilities, and ownership before work begins. As the project develops, we keep you informed and discuss how proposed changes affect the plan. Handover covers the agreed files, access, and documentation, so you know what you’re receiving and how to use it.",
    points: [
      "Agreed scope, costs, and responsibilities",
      "Clear updates on progress and decisions",
      "Changes discussed before proceeding",
      "Defined ownership and handover",
    ],
  },
  {
    slug: "support",
    n: "04",
    title: "Long-Term Support",
    desc: "Ongoing maintenance, issue resolution, and planned improvements shaped around how your business evolves.",
    lead: "A clear plan for what comes next.",
    body: "Support is agreed around your solution and the needs of your business. That may include resolving issues, ongoing maintenance, or planning improvements. We clarify what is covered and how to get help, giving you a practical way to keep the work useful as your needs evolve.",
    points: [
      "Support arrangements agreed with you",
      "A clear route for reporting issues",
      "Maintenance suited to your solution",
      "Improvements planned around your priorities",
    ],
  },
];

/* Real people only. `bio` is optional — add one in their own words. */
export type TeamMember = { name: string; role: string; bio?: string };

export const TEAM: TeamMember[] = [
  { name: "Mahesh", role: "Co-founder" },
  { name: "Rudra", role: "Co-founder" },
];
