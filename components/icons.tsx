import type { ReactElement, SVGProps } from "react";

import type { PrincipleSlug } from "@/lib/about";
import type { ServiceSlug } from "@/lib/services";

/* ──────────────────────────────────────────────────────────
   One icon set: 24px grid, 1.6 stroke, round caps/joins,
   currentColor. Size with className (h-4 w-4, h-5 w-5 …).
   ────────────────────────────────────────────────────────── */

type IconProps = SVGProps<SVGSVGElement>;

function Base({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      {children}
    </svg>
  );
}

export function IconAI(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="M12 8.5 13 11l2.5 1-2.5 1-1 2.5-1-2.5L8.5 12l2.5-1 1-2.5Z" />
    </Base>
  );
}

export function IconWeb(props: IconProps) {
  return (
    <Base {...props}>
      <path d="m8 9-3 3 3 3" />
      <path d="m16 9 3 3-3 3" />
      <path d="M13.5 7.5 10.5 16.5" />
    </Base>
  );
}

export function IconMobile(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="7" y="3" width="10" height="18" rx="2.5" />
      <path d="M10.5 17.5h3" />
    </Base>
  );
}

export function IconPlayStore(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M5 3.5 20 12 5 20.5V3.5Z" />
      <path d="m5 3.5 11 13M5 20.5 16 7.5" />
    </Base>
  );
}

export function IconTesting(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="m8 12 2.5 2.5L16 9" />
    </Base>
  );
}

export function IconSearch(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="11" cy="11" r="6" />
      <path d="m20 20-4.5-4.5" />
    </Base>
  );
}

export const SERVICE_ICONS: Record<ServiceSlug, (p: IconProps) => ReactElement> = {
  "artificial-intelligence": IconAI,
  "product-platform-development": IconWeb,
  "software-testing-qa": IconTesting,
  "seo-ai-search": IconSearch,
};

/* ── About principles (lib/about.ts) ──
   01 Applied AI → IconAI · 02 Data Security → shield ·
   03 Delivery Commitment → document · 04 Long-Term Support → life buoy */

function IconShield(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 3 5 6v5c0 4.5 3 8.5 7 10 4-1.5 7-5.5 7-10V6l-7-3Z" />
      <path d="M12 10v4" />
      <circle cx="12" cy="8.5" r="0.5" />
    </Base>
  );
}

function IconDocument(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
      <path d="M14 3v5h5" />
      <path d="M9 13h6" />
      <path d="M9 17h4" />
    </Base>
  );
}

function IconSupport(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="4" />
      <path d="m5.6 5.6 3.6 3.6" />
      <path d="m14.8 14.8 3.6 3.6" />
      <path d="m14.8 9.2 3.6-3.6" />
      <path d="m5.6 18.4 3.6-3.6" />
    </Base>
  );
}

export const PRINCIPLE_ICONS: Record<PrincipleSlug, (p: IconProps) => ReactElement> = {
  "applied-ai": IconAI,
  "data-security": IconShield,
  "delivery-commitment": IconDocument,
  "long-term-support": IconSupport,
};

/* ── UI glyphs ── */

export function IconCheck(props: IconProps) {
  return (
    <Base {...props}>
      <path d="m5 12 4 4L19 6" />
    </Base>
  );
}

export function IconMail(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </Base>
  );
}

/** → used in buttons/links; slides on hover via group-hover */
export function IconArrowRight(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </Base>
  );
}

/** ↗ for links that leave the site */
export function IconArrowUpRight(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </Base>
  );
}

/** padlock — browser-frame address bar */
export function IconLock(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </Base>
  );
}

export function IconChevronDown(props: IconProps) {
  return (
    <Base {...props}>
      <path d="m6 9 6 6 6-6" />
    </Base>
  );
}

export function IconPlay(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M8 5.5 19 12 8 18.5V5.5Z" />
    </Base>
  );
}

export function IconPause(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M9 5.5v13" />
      <path d="M15 5.5v13" />
    </Base>
  );
}

export function IconSun(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2" />
      <path d="M12 19.5v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2.5 12h2" />
      <path d="M19.5 12h2" />
      <path d="m4.93 19.07 1.41-1.41" />
      <path d="m17.66 6.34 1.41-1.41" />
    </Base>
  );
}

export function IconMoon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a6.8 6.8 0 0 0 11 11Z" />
    </Base>
  );
}
