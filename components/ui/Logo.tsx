/* ROSMOX custom geometric wordmark (vector SVG).
   Monochrome by default (`tone` picks white or ink for the surface it sits on).
   The two circular dots inside the O cutouts live in their own group so an
   accent colour (e.g. primary blue) can be enabled later via `accentDots`. */

export default function Logo({
  tone = "dark",
  accentDots = false,
  fade = false,
  decorative = false,
  className = "h-5",
}: {
  tone?: "dark" | "light" | "auto";
  accentDots?: boolean;
  /** Subtle top-to-bottom architectural fade (used for the giant footer wordmark) */
  fade?: boolean;
  decorative?: boolean;
  className?: string;
}) {
  const toneClass =
    tone === "auto"
      ? "text-ink dark:text-white"
      : tone === "dark"
        ? "text-white"
        : "text-ink";
  const dotClass =
    !fade && accentDots
      ? tone === "auto"
        ? "text-primary-ink dark:text-primary"
        : tone === "dark"
          ? "text-primary"
          : "text-primary-ink"
      : "";
  const fillValue = fade ? "url(#rosmox-logo-fade)" : "currentColor";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 801 118"
      fill="none"
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "ROSMOX"}
      aria-hidden={decorative ? true : undefined}
      className={`block shrink-0 transition-colors duration-300 ${fade ? "h-auto w-full" : "w-auto"} ${toneClass} ${className}`}
    >
      {fade && (
        <defs>
          <linearGradient id="rosmox-logo-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.14" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0.025" />
          </linearGradient>
        </defs>
      )}

      {/* Letterforms: R · O · S · M · O · X */}
      <g fill={fillValue}>
        {/* R */}
        <path
          fillRule="evenodd"
          d="M0 1.62H78.5C103.57 1.62 122.7 8.08 122.7 37C122.7 56.79 112.73 67.94 94.23 73L127.29 116.38H98.62L67.63 75.06H24.04V116.38H0ZM24.04 21.25V55.54H74.5C87.54 55.54 98.6 53.99 98.6 38C98.6 22.89 86.62 21.25 74.5 21.25Z"
        />
        {/* O (upper-right cutout) */}
        <path d="M250.74 53.3A57.38 57.38 0 1 1 219.07 7.56L210.73 24.43A38.56 38.56 0 1 0 232.02 55.17Z" />
        {/* S */}
        <path d="M262.8 99C277.44 117.98 304.63 117.68 326.5 117.48C351.91 117.48 386.16 117.28 386.16 83C386.16 50.54 348.39 52.73 325.5 50.2C313.95 48.92 286.58 50.45 286.58 34C286.58 18.04 310.9 20.06 321.5 20.06C339.67 19.59 359.53 20.41 372.5 34.61L387.08 20C370.52 2.28 344.49 -0.12 321.5 0.52C296.53 0.52 263.69 3.07 263.69 36C263.69 70.22 300.7 67.55 325.5 70.3C334.99 71.35 362.1 70.24 362.1 84C362.1 100.95 338.2 99.17 326.5 99.17C308.87 99.85 290.42 97.44 277.5 84.48Z" />
        {/* M */}
        <path d="M398.91 1.62L425.18 1.62L468.8 57.85L512.39 1.62L538.77 1.62L538.77 116.38L514.69 116.38L514.69 37.2L474.55 87.6L463.02 87.6L422.96 37.3L422.96 116.38L398.91 116.38Z" />
        {/* O (lower-left cutout, 180° counterpart) */}
        <path d="M550.37 64.7A57.38 57.38 0 1 1 582.04 110.44L590.38 93.57A38.56 38.56 0 1 0 569.09 62.83Z" />
        {/* X */}
        <path d="M668.15 1.62L699.09 1.62L733.53 41.8L767.97 1.62L798.9 1.62L748.46 57.85L800.05 116.38L769.11 116.38L733.53 73.88L697.95 116.38L668.15 116.38L718.6 57.85Z" />
      </g>

      {/* O cutout dots */}
      <g fill={fillValue} className={dotClass}>
        <circle cx="233.1" cy="31.41" r="10.22" />
        <circle cx="568.01" cy="86.59" r="10.21" />
      </g>
    </svg>
  );
}

/* Monochrome ROSMOX Orbit "O" mark — extracted directly from the
   wordmark geometry above. Inherits color via currentColor (black
   on light surfaces, white on dark). */
export function BrandMark({
  className = "h-6 w-6",
  label,
}: {
  className?: string;
  label?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 120 120"
      fill="none"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`block shrink-0 ${className}`}
    >
      <path
        fill="currentColor"
        d="M117.1 54.3A57.38 57.38 0 1 1 85.43 8.56L77.09 25.43A38.56 38.56 0 1 0 98.38 56.17Z"
      />
      <circle cx="99.46" cy="32.41" r="10.22" fill="currentColor" />
    </svg>
  );
}
