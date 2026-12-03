"use client";

import { useRef, type ReactNode } from "react";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";

/* ──────────────────────────────────────────────────────────
   ExpandingPortalSection — zero-pause expanding pure-black
   obsidian portal bridging a light (paper) section into a
   full-bleed dark (ink) section.

   · No `position: sticky` lock — 1:1 natural scroll with
     zero pause or dead scroll distance.
   · Enters from the bottom as a sleek rounded pure-obsidian
     arch on `bg-paper`, smoothly widening edge-to-edge
     (`inset -> 0`, `radius -> 0`) and dropping `clip-path`
     to `none` once full-bleed.
   ────────────────────────────────────────────────────────── */

export default function ExpandingPortalSection({
  id,
  heading,
  lead,
  children,
}: {
  id: string;
  heading: string;
  lead?: string;
  children: ReactNode;
}) {
  const reduceMotion = useReducedMotion() ?? false;
  const triggerRef = useRef<HTMLDivElement>(null);

  // Drives 1:1 with natural scroll as the portal top climbs from bottom (96vh) to near top (14vh)
  const { scrollYProgress } = useScroll({
    target: triggerRef,
    offset: ["start 0.96", "start 0.14"],
  });

  const portalClip = useTransform(scrollYProgress, (p) => {
    const t = Math.min(1, Math.max(0, p));
    if (t >= 0.995) return "none";
    const e = 1 - Math.pow(1 - t, 3);
    const inv = 1 - e;
    const radius = inv * 32;
    return `inset(0px calc(min(7vw, 88px) * ${inv.toFixed(4)}) 0px calc(min(7vw, 88px) * ${inv.toFixed(4)}) round ${radius.toFixed(1)}px ${radius.toFixed(1)}px 0px 0px)`;
  });

  // Heading gently settles into full crispness as the portal opens wide
  const headingOpacity = useTransform(scrollYProgress, [0.1, 0.72], [0.45, 1]);
  const headingY = useTransform(scrollYProgress, [0.08, 0.78], [22, 0]);
  const headingScale = useTransform(scrollYProgress, [0.08, 0.78], [0.96, 1]);

  if (reduceMotion) {
    return (
      <section
        id={id}
        data-theme="dark"
        className="relative scroll-mt-16 bg-ink text-white dark:border-t dark:border-white/10 dark:bg-surface"
      >
        <div className="container-page pb-14 pt-20 md:text-center lg:pb-20 lg:pt-28">
          <h2 className="mx-auto max-w-4xl font-display text-h2 font-semibold tracking-tight text-white lg:text-display">
            {heading}
          </h2>
          {lead && (
            <p className="mx-auto mt-5 max-w-xl text-lead text-white/60">
              {lead}
            </p>
          )}
        </div>
        {children}
      </section>
    );
  }

  return (
    <div ref={triggerRef} className="relative bg-paper dark:bg-ink">
      {/* Dark expanding obsidian portal — pure ink in light mode, raised dark surface in dark mode so the arch remains crisp */}
      <m.section
        id={id}
        data-theme="dark"
        style={{ clipPath: portalClip }}
        className="relative isolate scroll-mt-16 overflow-x-clip bg-ink text-white dark:border-t dark:border-white/10 dark:bg-surface"
      >
        {/* Heading framed right inside the opening portal */}
        <m.div
          style={{
            opacity: headingOpacity,
            y: headingY,
            scale: headingScale,
          }}
          className="container-page pb-14 pt-20 md:text-center lg:pb-20 lg:pt-28"
        >
          <h2 className="mx-auto max-w-4xl font-display text-h2 font-semibold tracking-tight text-balance text-white lg:text-display">
            {heading}
          </h2>
          {lead && (
            <p className="mx-auto mt-5 max-w-xl text-lead text-white/65">
              {lead}
            </p>
          )}
        </m.div>

        {/* Dark section content flows uninterrupted inside the same obsidian portal */}
        {children}
      </m.section>
    </div>
  );
}
