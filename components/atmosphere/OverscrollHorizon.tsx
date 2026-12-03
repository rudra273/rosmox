"use client";

import { useEffect, useRef } from "react";
import {
  m,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

import { FilmGrain } from "./shared";

/* ──────────────────────────────────────────────────────────
   OverscrollHorizon — tactile rubber-band Codex Sky aurora
   that rises smoothly from beneath the bottom edge when a
   visitor keeps scrolling past the end of the page, then
   springs cleanly back down on release.

   · Works seamlessly alongside Lenis smoothWheel and native
     mobile touch drag via passive listeners (zero scroll
     blocking).
   · 100% GPU-composited (`transform` & `opacity` only).
   · Disabled automatically under `prefers-reduced-motion`.
   ────────────────────────────────────────────────────────── */

const SPRING_CONFIG = {
  stiffness: 170,
  damping: 24,
  mass: 0.72,
} as const;

function isAtPageBottom() {
  const doc = document.documentElement;
  return window.scrollY + window.innerHeight >= doc.scrollHeight - 4;
}

export function useBottomOverscroll() {
  const reduceMotion = useReducedMotion() ?? false;
  const rawPull = useMotionValue(0);
  const pull = useSpring(rawPull, SPRING_CONFIG);

  const accumulatedRef = useRef(0);
  const releaseTimerRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  useEffect(() => {
    if (reduceMotion) {
      rawPull.set(0);
      return;
    }

    const scheduleRelease = (delayMs: number) => {
      if (releaseTimerRef.current !== null) {
        window.clearTimeout(releaseTimerRef.current);
      }
      releaseTimerRef.current = window.setTimeout(() => {
        accumulatedRef.current = 0;
        rawPull.set(0);
        releaseTimerRef.current = null;
      }, delayMs);
    };

    const resetNow = () => {
      if (releaseTimerRef.current !== null) {
        window.clearTimeout(releaseTimerRef.current);
        releaseTimerRef.current = null;
      }
      if (accumulatedRef.current !== 0 || rawPull.get() > 0.001) {
        accumulatedRef.current = 0;
        rawPull.set(0);
      }
    };

    const onWheel = (e: WheelEvent) => {
      // Scrolling back upward immediately releases the elastic glow
      if (e.deltaY < 0) {
        resetNow();
        return;
      }

      if (!isAtPageBottom()) {
        resetNow();
        return;
      }

      // Ignore tiny macOS trackpad inertia tails so spring-back starts immediately
      if (e.deltaY < 3) return;

      const step = Math.min(e.deltaY, 85);
      accumulatedRef.current = Math.min(accumulatedRef.current + step, 560);
      const normalized = 1 - Math.exp(-accumulatedRef.current / 210);
      rawPull.set(normalized);
      scheduleRelease(150);
    };

    const onTouchStart = (e: TouchEvent) => {
      if (isAtPageBottom() && e.touches.length === 1) {
        touchStartYRef.current = e.touches[0].clientY;
      } else {
        touchStartYRef.current = null;
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (touchStartYRef.current === null || e.touches.length !== 1) return;
      if (!isAtPageBottom()) {
        resetNow();
        return;
      }
      const dy = touchStartYRef.current - e.touches[0].clientY;
      if (dy <= 0) {
        resetNow();
        return;
      }
      const normalized = 1 - Math.exp(-dy / 160);
      rawPull.set(normalized);
    };

    const onTouchEnd = () => {
      touchStartYRef.current = null;
      resetNow();
    };

    const onScroll = () => {
      if (!isAtPageBottom()) {
        resetNow();
      }
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      if (releaseTimerRef.current !== null) {
        window.clearTimeout(releaseTimerRef.current);
      }
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      window.removeEventListener("scroll", onScroll);
    };
  }, [rawPull, reduceMotion]);

  return { pull, reduceMotion };
}

export default function OverscrollHorizon({
  pull,
}: {
  pull: MotionValue<number>;
}) {
  const containerOpacity = useTransform(pull, [0, 0.04, 1], [0, 0.6, 1]);

  // Full-width horizon rises cleanly edge-to-edge from beneath the bottom floor
  const riseY = useTransform(pull, [0, 1], ["100%", "0%"]);
  const riseScaleY = useTransform(pull, [0, 1], [0.4, 1.05]);
  const rimOpacity = useTransform(pull, [0.12, 0.85], [0, 0.9]);

  return (
    <m.div
      aria-hidden="true"
      style={{ opacity: containerOpacity }}
      className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[min(46svh,100%)] overflow-hidden"
    >
      {/* Full-width edge-to-edge Codex Sky horizon sheet (zero rounded domes) */}
      <m.div
        style={{ y: riseY, scaleY: riseScaleY }}
        className="absolute inset-0 origin-bottom"
      >
        {/* ── Light mode Codex Sky horizon ── */}
        <div className="absolute inset-0 dark:hidden">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(to top, color-mix(in srgb, var(--color-atmo-periwinkle) 72%, var(--color-atmo-lavender)) 0%, color-mix(in srgb, var(--color-atmo-lavender) 64%, transparent) 24%, color-mix(in srgb, var(--color-atmo-sky) 56%, transparent) 54%, color-mix(in srgb, var(--color-atmo-ice) 34%, transparent) 78%, transparent 100%)",
            }}
          />
          <div
            className="absolute inset-0 opacity-60"
            style={{
              backgroundImage:
                "linear-gradient(90deg, color-mix(in srgb, var(--color-atmo-periwinkle) 50%, transparent) 0%, color-mix(in srgb, var(--color-atmo-sky) 60%, transparent) 30%, color-mix(in srgb, var(--color-primary) 34%, transparent) 52%, color-mix(in srgb, var(--color-atmo-lavender) 62%, transparent) 78%, color-mix(in srgb, var(--color-atmo-periwinkle) 50%, transparent) 100%)",
              maskImage:
                "linear-gradient(to top, black 0%, black 42%, transparent 92%)",
              WebkitMaskImage:
                "linear-gradient(to top, black 0%, black 42%, transparent 92%)",
            }}
          />
          <FilmGrain tone="light" className="opacity-[0.06]" />
        </div>

        {/* ── Dark mode Codex Sky horizon ── */}
        <div className="absolute inset-0 hidden dark:block">
          {/* Primary full-bleed vertical gradient: ice-sky -> primary -> cobalt -> sapphire -> transparent */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(to top, color-mix(in srgb, var(--color-atmo-sky) 86%, var(--color-primary)) 0%, color-mix(in srgb, var(--color-primary) 82%, transparent) 18%, color-mix(in srgb, var(--color-atmo-cobalt) 72%, transparent) 42%, color-mix(in srgb, var(--color-atmo-sapphire) 56%, transparent) 68%, transparent 100%)",
            }}
          />

          {/* Subtle horizontal periwinkle / iris sheen across the full width */}
          <div
            className="absolute inset-0 opacity-55"
            style={{
              backgroundImage:
                "linear-gradient(90deg, color-mix(in srgb, var(--color-atmo-cobalt) 45%, transparent) 0%, color-mix(in srgb, var(--color-atmo-periwinkle) 55%, transparent) 32%, color-mix(in srgb, var(--color-atmo-sky) 45%, transparent) 54%, color-mix(in srgb, var(--color-atmo-iris) 50%, transparent) 80%, color-mix(in srgb, var(--color-atmo-cobalt) 45%, transparent) 100%)",
              maskImage:
                "linear-gradient(to top, black 0%, black 38%, transparent 92%)",
              WebkitMaskImage:
                "linear-gradient(to top, black 0%, black 38%, transparent 92%)",
            }}
          />

          {/* Fine photographic film grain for rich tactile finish */}
          <FilmGrain tone="dark" className="opacity-[0.14]" />
        </div>
      </m.div>

      {/* Full-width luminous horizon gleam along the bottom floor */}
      <m.div
        style={{
          opacity: rimOpacity,
          backgroundImage:
            "linear-gradient(90deg, color-mix(in srgb, var(--color-atmo-periwinkle) 75%, transparent) 0%, color-mix(in srgb, var(--color-atmo-iris) 80%, transparent) 32%, var(--color-primary) 50%, color-mix(in srgb, var(--color-atmo-iris) 80%, transparent) 68%, color-mix(in srgb, var(--color-atmo-periwinkle) 75%, transparent) 100%)",
        }}
        className="absolute inset-x-0 bottom-0 h-[2px] dark:hidden"
      />
      <m.div
        style={{
          opacity: rimOpacity,
          backgroundImage:
            "linear-gradient(90deg, color-mix(in srgb, var(--color-atmo-cobalt) 70%, transparent) 0%, color-mix(in srgb, var(--color-atmo-periwinkle) 85%, transparent) 28%, var(--color-atmo-ice) 50%, color-mix(in srgb, var(--color-atmo-periwinkle) 85%, transparent) 72%, color-mix(in srgb, var(--color-atmo-cobalt) 70%, transparent) 100%)",
        }}
        className="absolute inset-x-0 bottom-0 hidden h-[2px] dark:block"
      />
    </m.div>
  );
}
