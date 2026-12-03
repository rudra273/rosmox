import type { ReactNode } from "react";

import {
  EdgeDissolve,
  FilmGrain,
  type AtmosphereTone,
  type SurfaceToken,
} from "./shared";

/* ──────────────────────────────────────────────────────────
   Option 01 · Codex Sky
   Inspired by OpenAI Codex — fluid periwinkle, sky-blue and
   cobalt silk meshes that dissolve seamlessly into ink or paper.
   ────────────────────────────────────────────────────────── */

export function CodexSkyBackdrop({
  tone = "light",
  dissolveTo,
  dissolveSize = "default",
  animated = true,
  className = "",
}: {
  tone?: AtmosphereTone;
  dissolveTo?: SurfaceToken;
  dissolveSize?: "default" | "half";
  animated?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${
        tone === "dark" ? "atmo-codex-dark-base" : "atmo-codex-light-base"
      } ${className}`}
    >
      <div
        className={`absolute -inset-12 ${
          tone === "dark" ? "atmo-codex-dark-veil" : "atmo-codex-light-veil"
        } ${animated ? "atmo-drift-a" : ""}`}
      />
      <FilmGrain tone={tone} />
      {dissolveTo ? (
        <EdgeDissolve position="bottom" to={dissolveTo} size={dissolveSize} />
      ) : null}
    </div>
  );
}

const TRANSITION_HEIGHT = {
  sm: "h-24 sm:h-32",
  md: "h-36 sm:h-48",
  lg: "h-48 sm:h-64",
} as const;

export function CodexSkyTransition({
  from,
  to,
  height = "md",
  className = "",
}: {
  from: SurfaceToken;
  to: SurfaceToken;
  height?: keyof typeof TRANSITION_HEIGHT;
  className?: string;
}) {
  const isDarkBand = from === "ink" || to === "ink";

  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden ${TRANSITION_HEIGHT[height]} ${className}`}
    >
      <div
        className={`absolute inset-0 ${
          isDarkBand ? "atmo-codex-dark-base" : "atmo-codex-light-base"
        }`}
      />
      <div
        className={`atmo-drift-b absolute -inset-10 ${
          isDarkBand ? "atmo-codex-dark-veil" : "atmo-codex-light-veil"
        }`}
      />
      <FilmGrain tone={isDarkBand ? "dark" : "light"} />
      <EdgeDissolve position="top" to={from} size="half" />
      <EdgeDissolve position="bottom" to={to} size="half" />
    </div>
  );
}

export function CodexSkyCardFrame({
  tone = "light",
  flushBottom = false,
  className = "",
  children,
}: {
  tone?: AtmosphereTone | "auto";
  flushBottom?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const pad = flushBottom
    ? "px-4 pt-4 sm:px-6 sm:pt-6"
    : "p-4 sm:p-6";

  const shellClass =
    tone === "auto"
      ? "bg-paper-2 dark:bg-ink"
      : tone === "dark"
        ? "bg-ink"
        : "bg-paper-2";

  return (
    <div
      className={`relative overflow-hidden rounded-lg ${shellClass} ${pad} ${className}`}
    >
      {tone === "auto" ? (
        <>
          <div
            aria-hidden="true"
            className="atmo-codex-card-plate pointer-events-none absolute inset-0 dark:hidden"
          />
          <div
            aria-hidden="true"
            className="atmo-codex-light-veil atmo-drift-a pointer-events-none absolute -inset-8 opacity-75 dark:hidden"
          />
          <FilmGrain tone="light" className="dark:hidden" />

          <div
            aria-hidden="true"
            className="atmo-codex-dark-base pointer-events-none absolute inset-0 hidden dark:block"
          />
          <div
            aria-hidden="true"
            className="atmo-codex-dark-veil atmo-drift-a pointer-events-none absolute -inset-8 hidden opacity-75 dark:block"
          />
          <FilmGrain tone="dark" className="hidden dark:block" />
        </>
      ) : (
        <>
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 ${
              tone === "dark" ? "atmo-codex-dark-base" : "atmo-codex-card-plate"
            }`}
          />
          <div
            aria-hidden="true"
            className={`atmo-drift-a pointer-events-none absolute -inset-8 opacity-75 ${
              tone === "dark" ? "atmo-codex-dark-veil" : "atmo-codex-light-veil"
            }`}
          />
          <FilmGrain tone={tone} />
        </>
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export function CodexSkyText({
  tone = "dark",
  className = "",
  children,
}: {
  tone?: AtmosphereTone | "auto";
  className?: string;
  children: ReactNode;
}) {
  const toneClass =
    tone === "auto"
      ? "atmo-codex-text-auto"
      : tone === "dark"
        ? "atmo-codex-text-dark"
        : "atmo-codex-text-light";

  return (
    <span
      className={`inline-block bg-clip-text text-transparent [-webkit-background-clip:text] [-webkit-text-fill-color:transparent] ${toneClass} ${className}`}
    >
      {children}
    </span>
  );
}
