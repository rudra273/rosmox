/* ──────────────────────────────────────────────────────────
   Shared case studies data — single source of truth for:
     · Homepage 3-card Case Studies section (components/CaseStudies.tsx)
     · Case Studies index page (/case-studies)
     · Individual detail pages (/case-studies/[slug])
     · Sitemap (app/sitemap.ts)

   All copy is grounded in real ROSMOX engineering, products,
   and client delivery work. No invented metrics or client claims.
   ────────────────────────────────────────────────────────── */

export type CaseStudySlug =
  | "ai-workflow-engineering"
  | "breaksmith"
  | "retail-billing-management";

export type CaseStudyScreenshot = {
  src: string;
  alt: string;
  title: string;
  caption: string;
  width: number;
  height: number;
  orientation: "landscape" | "portrait";
};

export type CaseStudy = {
  slug: CaseStudySlug;
  n: string;
  /** Short category shown quietly above the title */
  category: string;
  /** Engagement lens shown in detail metadata */
  engagement: string;
  /** Domain / industry label */
  domain: string;
  href: string;
  title: string;
  /** Concise 2-line summary for homepage & index cards */
  summary: string;
  /** Detail page opening lead */
  lead: string;
  /** Editorial photography for homepage cards and detail hero */
  editorialImage: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  /** The problem and real-world context */
  challenge: {
    headline: string;
    paragraphs: string[];
  };
  /** How ROSMOX designed and engineered the solution */
  approach: {
    headline: string;
    steps: { title: string; desc: string }[];
  };
  /** Optional wide banner shown above portrait screenshots */
  showcaseBanner?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  /** Real product / system screenshots displayed inside the detail page */
  screenshots: CaseStudyScreenshot[];
  /** Concrete capabilities delivered */
  deliverables: { title: string; desc: string }[];
  /** Qualitative operational outcomes — real changes only */
  outcomes: string[];
  /** Core engineering focus areas */
  focusAreas: string[];
  /** Links to related ROSMOX products, services, or solutions */
  relatedLinks: { label: string; href: string }[];
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "ai-workflow-engineering",
    n: "01",
    category: "AI Engineering",
    engagement: "Applied AI Architecture",
    domain: "Operations & Workflow Automation",
    href: "/case-studies/ai-workflow-engineering",
    title: "Context-aware AI copilots built for real operational workflows",
    summary:
      "Designing an AI layer that reads context across existing business tools, drafts next actions, and executes safely inside human approval checkpoints.",
    lead: "Most teams already have capable software — the real friction sits in the repetitive coordination between tools. We engineered an operational AI copilot architecture that connects to existing workflows, acts with clear guardrails, and keeps humans in control of every critical decision.",
    editorialImage: {
      src: "/case-studies/ai-workflow-engineering.webp",
      alt: "Engineers reviewing AI system architecture in a glass-walled engineering studio at dusk",
      width: 1200,
      height: 896,
    },
    challenge: {
      headline: "Moving AI past isolated chat answers into dependable daily execution.",
      paragraphs: [
        "Standalone chat interfaces rarely reduce operational load on their own. Teams still end up copying context out of documents, tickets, and internal tools, checking policies manually, and pasting results back into the systems where work actually lives.",
        "At the same time, giving an automated agent unrestricted write access to operational systems introduces obvious risk. The engineering goal was to bridge existing tools through clean APIs while enforcing explicit policy rules, human review steps, and complete auditability.",
      ],
    },
    approach: {
      headline: "Built around context, guardrails, and real-world evaluation.",
      steps: [
        {
          title: "Unified context across existing tools",
          desc: "Connected operational records, internal documents, and active workflows directly through plug-in integrations so the copilot works from current business context instead of manual prompts.",
        },
        {
          title: "Action drafting with policy guardrails",
          desc: "Structured every automated step around typed tool interfaces and role-based permissions, separating read-only synthesis from state-changing actions.",
        },
        {
          title: "Human-in-the-loop approval checkpoints",
          desc: "Introduced clear review states where the copilot prepares the exact action, surfaces its reasoning and affected records, and executes only once an authorised team member approves.",
        },
        {
          title: "Evaluation and live observability",
          desc: "Tested workflows against realistic operational edge cases prior to rollout and instrumented live activity logs so teams can inspect what the copilot did, why, and what changed.",
        },
      ],
    },
    screenshots: [
      {
        src: "/products/orbit-ai/orbit-ai-demo.webp",
        alt: "Orbit AI operational copilot workspace showing connected tools, drafted actions, and approval controls",
        title: "Operational copilot workspace",
        caption:
          "The Orbit AI copilot layer reading cross-tool context, drafting actions, and surfacing live observability with explicit approval checkpoints.",
        width: 1672,
        height: 941,
        orientation: "landscape",
      },
    ],
    deliverables: [
      {
        title: "Cross-stack tool integrations",
        desc: "API connectors that plug into existing operational software without forcing teams to rebuild their core stack.",
      },
      {
        title: "Structured action pipelines",
        desc: "Reliable multi-step execution paths for request routing, document synthesis, and record updates.",
      },
      {
        title: "Approval and role governance",
        desc: "Granular permissions, policy boundaries, and human checkpoints for sensitive operational actions.",
      },
      {
        title: "Live audit trail",
        desc: "Real-time visibility into every suggestion, approval, tool call, and resulting state change.",
      },
    ],
    outcomes: [
      "Teams move from passive Q&A assistants to structured, reviewable operational execution.",
      "Existing business tools stay in place while AI coordinates the repetitive handoffs between them.",
      "Every automated action remains transparent, auditable, and bounded by clear human sign-off.",
    ],
    focusAreas: [
      "LLM orchestration",
      "Tool-calling & API integrations",
      "Human-in-the-loop guardrails",
      "AI evaluation",
      "Live observability",
    ],
    relatedLinks: [
      { label: "Explore Orbit AI", href: "/products/orbit-ai" },
      {
        label: "Artificial Intelligence Services",
        href: "/services/artificial-intelligence",
      },
      { label: "Our Applied AI Approach", href: "/about/applied-ai" },
    ],
  },
  {
    slug: "breaksmith",
    n: "02",
    category: "Product Case Study",
    engagement: "ROSMOX Product Engineering",
    domain: "Autonomous Software Testing & QA",
    href: "/case-studies/breaksmith",
    title: "Breaksmith: Autonomous AI QA that catches bugs before release",
    summary:
      "Engineering an autonomous testing platform that maps codebases, discovers API routes, explores live flows, and ships verifiable proof for every bug.",
    lead: "Maintaining brittle end-to-end test scripts slows down fast-moving engineering teams — and still misses the odd sequences real users stumble into. We built Breaksmith as an autonomous AI QA engineer that understands both the live application and its underlying codebase.",
    editorialImage: {
      src: "/case-studies/breaksmith.webp",
      alt: "Minimal dark engineering workstation displaying an abstract software architecture and testing workspace",
      width: 1200,
      height: 896,
    },
    challenge: {
      headline: "Traditional test suites break on UI changes while edge cases slip through.",
      paragraphs: [
        "Most software teams face the same QA trade-off: write and constantly repair selector-heavy end-to-end scripts every time a screen evolves, or rely on manual spot-checks before a release and hope nothing regressed in an adjacent flow.",
        "We set out to engineer a system that requires zero boilerplate test scripts up front — one that reads a repository and live build together, maps every route and dependency, generates targeted edge-case checks, and hands developers hard proof instead of noisy false alerts.",
      ],
    },
    approach: {
      headline: "Combining static codebase intelligence with autonomous live exploration.",
      steps: [
        {
          title: "Full codebase and API mapping",
          desc: "Built an analysis layer that constructs a live software map of files, definitions, and connections, tracing every API endpoint directly back to its source implementation.",
        },
        {
          title: "Autonomous exploration and edge-case generation",
          desc: "Engineered an exploration engine that crawls screens, forms, buttons, and API calls while deliberately testing boundary inputs and unusual user sequences.",
        },
        {
          title: "Self-healing flow execution",
          desc: "Designed test execution to adapt to intentional layout and label updates rather than failing noisily when a button is renamed or moved.",
        },
        {
          title: "Evidence-first bug reports and PR reviews",
          desc: "Attached reproduction steps, recorded video, runtime logs, and revision-level pull request analysis to every finding so engineers can verify and fix issues immediately.",
        },
      ],
    },
    screenshots: [
      {
        src: "/products/breaksmith/breaksmith-overview.webp",
        alt: "Breaksmith project overview with interactive software map of files and connections",
        title: "Whole-codebase software map",
        caption:
          "Visualises repository files, definitions, and inter-module connections to ground test coverage in real architecture.",
        width: 2940,
        height: 1604,
        orientation: "landscape",
      },
      {
        src: "/products/breaksmith/breaksmith-api.webp",
        alt: "Breaksmith API routes list showing HTTP methods, source files, and analysis status",
        title: "Automatic API route discovery",
        caption:
          "Detects API endpoints across the codebase and links each route directly back to its source handler.",
        width: 2940,
        height: 1602,
        orientation: "landscape",
      },
      {
        src: "/products/breaksmith/breaksmith-test.webp",
        alt: "Breaksmith test runs screen showing generated test plans and recorded check evidence",
        title: "Test planning and recorded checks",
        caption:
          "Creates structured test plans, runs end-to-end checks automatically, and captures verifiable evidence.",
        width: 2940,
        height: 1602,
        orientation: "landscape",
      },
      {
        src: "/products/breaksmith/breaksmith-pr-review.webp",
        alt: "Breaksmith PR review interface comparing revisions and analysing impact",
        title: "Commit and pull request review",
        caption:
          "Compares revisions on every change so regressions are caught the day the code is written.",
        width: 2936,
        height: 1600,
        orientation: "landscape",
      },
    ],
    deliverables: [
      {
        title: "Interactive codebase & API mapper",
        desc: "Static analysis views linking files, definitions, and API routes to guide targeted test coverage.",
      },
      {
        title: "Autonomous exploration & edge-case engine",
        desc: "Zero-script crawling across forms, buttons, user flows, and unexpected input combinations.",
      },
      {
        title: "Self-healing end-to-end checks",
        desc: "Resilient execution across browsers and viewports that adapts as interfaces evolve.",
      },
      {
        title: "Evidence bundle for every bug",
        desc: "Actionable findings backed by reproduction steps, video recordings, runtime logs, and suggested fixes.",
      },
    ],
    outcomes: [
      "Removes the overhead of writing and maintaining brittle test scripts for every UI update.",
      "Surfaces edge cases across both front-end journeys and backend API routes on every commit.",
      "Gives developers concrete proof — video, logs, and exact repro steps — instead of vague bug reports.",
    ],
    focusAreas: [
      "Autonomous AI agents",
      "Static code & API analysis",
      "End-to-end test execution",
      "Self-healing verification",
      "PR regression review",
    ],
    relatedLinks: [
      { label: "Explore Breaksmith", href: "/products/breaksmith" },
      {
        label: "Software Testing & QA Services",
        href: "/services/software-testing-qa",
      },
    ],
  },
  {
    slug: "retail-billing-management",
    n: "03",
    category: "Client Delivery",
    engagement: "Billing & Product Management",
    domain: "Retail & Everyday Commerce",
    href: "/case-studies/retail-billing-management",
    title: "Unified GST billing and product management for daily retail",
    summary:
      "Replacing handwritten bills, stock guesswork, and scattered registers with one connected mobile workspace for billing, live inventory, and daily profit visibility.",
    lead: "Busy retail counters cannot slow down for complicated back-office software — yet disconnected billing books and stock registers quietly leak margin every day. We designed and engineered a focused mobile billing and product management system built around real shop-floor speed.",
    editorialImage: {
      src: "/case-studies/retail-billing-management.webp",
      alt: "Shop manager checking inventory and billing on a mobile device at a modern sunlit retail counter",
      width: 1200,
      height: 896,
    },
    challenge: {
      headline: "Connecting fast counter checkout with accurate stock and tax records.",
      paragraphs: [
        "Independent retailers and growing stores routinely split daily operations across separate tools: fast manual billing at the counter, mental checks or notebooks for shelf stock, separate lists for unpaid credit bills, and stressful month-end GST reconciliation.",
        "The goal was to bring billing, catalogue inventory, customer and supplier records, tax defaults, and live analytics into one clean Android workspace that counter staff can pick up on day one without desktop hardware overhead.",
      ],
    },
    approach: {
      headline: "Shaped around a single connected rhythm from scan to daily report.",
      steps: [
        {
          title: "Counter-first scan and GST billing",
          desc: "Designed a direct Scan & Bill flow accessible from the main navigation, applying configured category GST and pricing defaults automatically while tracking active, unpaid, and cancelled bills.",
        },
        {
          title: "Live product catalogue and stock alerts",
          desc: "Tied every bill directly to product inventory with search, category filters, purchase dates, stock quantities, and configurable low-stock attention thresholds.",
        },
        {
          title: "Integrated customer and supplier records",
          desc: "Brought repeat customers, supplier details, and pending bill balances alongside daily sales so follow-ups and reorders happen from the same workspace.",
        },
        {
          title: "Store-level pricing defaults and analytics",
          desc: "Built straightforward settings for bill numbering, GST rates, and margins — feeding directly into live analytics covering booked sales, revenue, profit, GST totals, and unit volume.",
        },
      ],
    },
    showcaseBanner: {
      src: "/products/storely/storely-banner.webp",
      alt: "Storely retail billing and product management screens across inventory, dashboard, and billing",
      width: 1672,
      height: 941,
    },
    screenshots: [
      {
        src: "/products/storely/storely-home.webp",
        alt: "Store dashboard displaying today's booked sales, product and bill counts, quick actions, and unpaid bills",
        title: "Store dashboard",
        caption:
          "Today's booked sales, product counts, unpaid bills, and one-tap Scan & Bill in a single daily overview.",
        width: 738,
        height: 1600,
        orientation: "portrait",
      },
      {
        src: "/products/storely/storely-products.webp",
        alt: "Product inventory list with search, category filters, stock quantities, and low-stock indicators",
        title: "Live product inventory",
        caption:
          "Searchable product catalogue with stock quantities, purchase records, and low-stock visibility.",
        width: 738,
        height: 1600,
        orientation: "portrait",
      },
      {
        src: "/products/storely/storely-bill.webp",
        alt: "Bills management view with active and cancelled tabs, unpaid summary, and new bill creation",
        title: "Active & unpaid bills",
        caption:
          "Create bills rapidly, review active or cancelled invoices, and keep pending balances visible.",
        width: 738,
        height: 1600,
        orientation: "portrait",
      },
      {
        src: "/products/storely/storely-setting.webp",
        alt: "Store configuration screen for categories, suppliers, GST pricing defaults, bill settings, and analytics",
        title: "Store settings & analytics",
        caption:
          "Configure GST and margin defaults, supplier lists, bill numbering, and open revenue and profit analytics.",
        width: 738,
        height: 1600,
        orientation: "portrait",
      },
    ],
    deliverables: [
      {
        title: "Fast GST-ready mobile billing",
        desc: "Barcode scan-and-bill workflow with automated tax calculations and active/cancelled invoice tracking.",
      },
      {
        title: "Product & stock management",
        desc: "Real-time inventory tracking with searchable catalogue, category filters, and low-stock thresholds.",
      },
      {
        title: "Customers, suppliers & credit view",
        desc: "Unified party records and unpaid bill visibility alongside day-to-day counter sales.",
      },
      {
        title: "Revenue, profit & GST analytics",
        desc: "Clear visibility into daily booked sales, unit volume, net margins, and tax totals from one dashboard.",
      },
    ],
    outcomes: [
      "Counter billing updates stock quantities and sales numbers automatically in one connected flow.",
      "Unpaid bills and low-stock products surface immediately instead of being discovered weeks later.",
      "Store owners gain clear visibility into daily revenue, profit margins, and GST totals from their phone.",
    ],
    focusAreas: [
      "Mobile product engineering",
      "GST billing workflows",
      "Inventory & catalogue management",
      "Retail analytics",
      "Intuitive shop-floor UX",
    ],
    relatedLinks: [
      { label: "Explore Storely", href: "/products/storely" },
      {
        label: "Billing & Shop Management Solutions",
        href: "/solutions#billing-and-management",
      },
      {
        label: "Retail & Supermarkets Playbook",
        href: "/solutions#retail-and-supermarkets",
      },
    ],
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
