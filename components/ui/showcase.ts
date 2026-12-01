/* ──────────────────────────────────────────────────────────
   Shared item shape for ROSMOX's reusable editorial showcase
   components:
     · components/ui/ExpandingPhotoPanels.tsx
     · components/ui/AsymmetricMagazineGrid.tsx
     · components/ui/InteractiveVisualStage.tsx
   ────────────────────────────────────────────────────────── */

export type ShowcaseItem = {
  id: string;
  /** Optional display index such as "01", "02", "03" */
  index?: string;
  category: string;
  /** Optional secondary metadata line (e.g. domain or engagement) */
  meta?: string;
  title: string;
  summary: string;
  href: string;
  ctaLabel?: string;
  image: {
    src: string;
    alt: string;
  };
  tags?: string[];
};
