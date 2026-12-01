import type { ReactElement } from "react";

import type { PrincipleSlug } from "@/lib/about";

/* ──────────────────────────────────────────────────────────
   Architectural geometric illustrations for the four homepage
   pillars (components/About.tsx).

   Inspired by precision drafting diagrams: crisp 1px hairline
   geometry paired with delicate dotted construction axes.
   Monochrome by default via `currentColor`; a single focal
   element responds subtly on parent `.group` hover.
   ────────────────────────────────────────────────────────── */

type IllustrationProps = {
  className?: string;
};

const SVG_BASE = {
  viewBox: "0 0 220 170",
  fill: "none",
  "aria-hidden": true,
} as const;

/** Applied AI — twin projection planes converging through a focal axis */
export function IllustrationAppliedAI({ className }: IllustrationProps) {
  return (
    <svg {...SVG_BASE} className={className}>
      {/* Dotted construction axes */}
      <g stroke="currentColor" strokeWidth="1" strokeDasharray="2 3.5" opacity="0.4">
        <line x1="96" y1="24" x2="96" y2="146" />
        <line x1="28" y1="100" x2="192" y2="100" />
        <line x1="60" y1="136" x2="136" y2="60" />
      </g>

      {/* Left input plane + tangent projection */}
      <g stroke="currentColor" strokeWidth="1.05" opacity="0.88">
        <ellipse cx="62" cy="82" rx="10" ry="26" />
        <line x1="66.73" y1="59.1" x2="96" y2="100" />
        <line x1="62.91" y1="107.89" x2="96" y2="100" />
      </g>

      {/* Right output plane + tangent projection */}
      <g
        stroke="currentColor"
        strokeWidth="1.05"
        opacity="0.88"
        className="transition-transform duration-500 ease-out group-hover:translate-x-1"
      >
        <ellipse cx="152" cy="72" rx="14" ry="42" />
        <line x1="96" y1="100" x2="146.36" y2="33.55" />
        <line x1="96" y1="100" x2="150.83" y2="113.85" />
      </g>

      {/* Focal convergence node */}
      <circle
        cx="96"
        cy="100"
        r="2.5"
        className="fill-current transition-colors duration-300 group-hover:fill-primary-ink"
      />
    </svg>
  );
}

/** Data Security — subdivided 3D wireframe cube with protected inner core */
export function IllustrationDataSecurity({ className }: IllustrationProps) {
  return (
    <svg {...SVG_BASE} className={className}>
      {/* Dotted internal depth edges & space diagonals */}
      <g stroke="currentColor" strokeWidth="1" strokeDasharray="2 3.5" opacity="0.4">
        {/* Hidden back edges */}
        <line x1="90" y1="34" x2="90" y2="106" />
        <line x1="90" y1="106" x2="162" y2="106" />
        <line x1="62" y1="128" x2="90" y2="106" />
        {/* Internal crossing space diagonals */}
        <line x1="62" y1="56" x2="162" y2="106" />
        <line x1="134" y1="56" x2="90" y2="106" />
        <line x1="90" y1="34" x2="134" y2="128" />
        <line x1="162" y1="34" x2="62" y2="128" />
      </g>

      {/* Outer subdivided wireframe cube */}
      <g stroke="currentColor" strokeWidth="1.05" opacity="0.88">
        {/* Front face (2x2 grid) */}
        <rect x="62" y="56" width="72" height="72" />
        <line x1="98" y1="56" x2="98" y2="128" />
        <line x1="62" y1="92" x2="134" y2="92" />

        {/* Top face */}
        <polyline points="62,56 90,34 162,34 134,56" />
        <line x1="98" y1="56" x2="126" y2="34" />
        <line x1="76" y1="45" x2="148" y2="45" />

        {/* Right face */}
        <polyline points="162,34 162,106 134,128" />
        <line x1="134" y1="92" x2="162" y2="70" />
        <line x1="148" y1="45" x2="148" y2="117" />
      </g>

      {/* Center core intersection */}
      <circle
        cx="112"
        cy="81"
        r="2.5"
        className="fill-current transition-colors duration-300 group-hover:fill-primary-ink"
      />
    </svg>
  );
}

/** Delivery Commitment — three aligned isometric planes locked to a vertical axis */
export function IllustrationDelivery({ className }: IllustrationProps) {
  return (
    <svg {...SVG_BASE} className={className}>
      {/* Dotted vertical alignment guides & plumb line */}
      <g stroke="currentColor" strokeWidth="1" strokeDasharray="2 3.5" opacity="0.4">
        <line x1="110" y1="22" x2="110" y2="148" />
        <line x1="58" y1="56" x2="58" y2="114" />
        <line x1="162" y1="56" x2="162" y2="114" />
      </g>

      {/* Bottom foundation plane */}
      <polygon
        points="110,92 162,114 110,136 58,114"
        stroke="currentColor"
        strokeWidth="1.05"
        opacity="0.65"
      />

      {/* Middle build plane with cross-grid */}
      <g stroke="currentColor" strokeWidth="1.05" opacity="0.82">
        <polygon points="110,63 162,85 110,107 58,85" />
        <line x1="84" y1="74" x2="136" y2="96" opacity="0.45" />
        <line x1="136" y1="74" x2="84" y2="96" opacity="0.45" />
      </g>

      {/* Top handover plane — lifts subtly on hover */}
      <g className="transition-transform duration-500 ease-out group-hover:-translate-y-1">
        <polygon
          points="110,34 162,56 110,78 58,56"
          stroke="currentColor"
          strokeWidth="1.05"
          opacity="0.92"
        />
        <circle
          cx="110"
          cy="56"
          r="2.5"
          className="fill-current transition-colors duration-300 group-hover:fill-primary-ink"
        />
      </g>
    </svg>
  );
}

/** Long-Term Support — nested tangent orbital rings along an equilibrium axis */
export function IllustrationSupport({ className }: IllustrationProps) {
  return (
    <svg {...SVG_BASE} className={className}>
      {/* Dotted equilibrium axis & outer reference orbit */}
      <g stroke="currentColor" strokeWidth="1" strokeDasharray="2 3.5" opacity="0.42">
        <line x1="34" y1="85" x2="186" y2="85" />
        <circle cx="110" cy="85" r="60" />
      </g>

      {/* Nested tangent circles sharing left tangent at (50, 85) */}
      <g stroke="currentColor" strokeWidth="1.05" opacity="0.88">
        <circle cx="104" cy="85" r="54" />
        <circle cx="98" cy="85" r="48" />
        <circle cx="92" cy="85" r="42" />
        <circle cx="86" cy="85" r="36" />
        <circle cx="80" cy="85" r="30" />
        <circle
          cx="74"
          cy="85"
          r="24"
          className="transition-colors duration-300 group-hover:stroke-primary-ink"
        />
      </g>

      {/* Shared tangent anchor */}
      <circle
        cx="50"
        cy="85"
        r="2.5"
        className="fill-current transition-colors duration-300 group-hover:fill-primary-ink"
      />
    </svg>
  );
}

export const PILLAR_ILLUSTRATIONS: Record<
  PrincipleSlug,
  (props: IllustrationProps) => ReactElement
> = {
  "applied-ai": IllustrationAppliedAI,
  "data-security": IllustrationDataSecurity,
  "delivery-commitment": IllustrationDelivery,
  "long-term-support": IllustrationSupport,
};
