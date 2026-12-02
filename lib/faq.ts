/* ──────────────────────────────────────────────────────────
   FAQ — shown in the Contact section (components/Faq.tsx), and
   published as FAQPage JSON-LD for search.

   Answers come from the founders (Oct 2026). They are business
   promises — change them here only when the policy changes.
   ────────────────────────────────────────────────────────── */

export type FaqItem = { q: string; a: string };

export const FAQ: FaqItem[] = [
  {
    q: "What is Rosmox?",
    a: "Rosmox is an AI consultancy and software engineering company. We help businesses identify where AI can add value and design, build and support software around the way their teams work.",
  },
  {
    q: "What services do you offer?",
    a: "We offer AI consulting and implementation, product and platform development, software testing and quality assurance, and SEO and AI search visibility. We build web and mobile apps, internal business tools, and AI features that integrate with your existing software.",
  },
  {
    q: "How can AI help my business?",
    a: "AI can save your team time by extracting information from documents, routing incoming requests or answering common questions using your company’s knowledge. We start with a workflow where you can measure the impact, then test the solution against real examples and agree where your team should review the results.",
  },
  {
    q: "How do I start working with Rosmox?",
    a: "Get in touch with a brief description of what you want to achieve. On an initial call, we’ll discuss your goals and any systems already in place, then propose a scope, timeline and quote. An early idea is enough to start the conversation.",
  },
  {
    q: "Do you support the product after launch?",
    a: "Yes. Post-launch support is included in the project cost. We agree what’s covered and how to reach us if an issue comes up. We can also plan ongoing maintenance and future improvements around your needs.",
  },
  {
    q: "Can you take over an existing project?",
    a: "Yes. We can take over an existing project to stabilise it, improve it or add new features. We start by reviewing the codebase and how the software is deployed. Then we agree what to address first and plan the handover with your team.",
  },
];
