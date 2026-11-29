"use client";

import { useEffect, useState } from "react";
import { m, useReducedMotion } from "framer-motion";

import { DURATION, EASE_OUT } from "@/lib/motion";

/* ──────────────────────────────────────────────────────────
   AiFlowVisual — live coded architectural AI execution flow
   for Hero Slide 04 (Applied AI).

   Orthogonal 1px tracks + elevated graphite nodes + GPU-only
   transform/opacity signal sweeps. Cycles calmly through the
   5 production stages in sync with the slide; clicking any
   stage pins it for inspection. Zero blur orbs, zero neon.
   ────────────────────────────────────────────────────────── */

const STEP_LABELS = [
  "01 / 05 · INGEST",
  "02 / 05 · GROUND",
  "03 / 05 · VERIFY",
  "04 / 05 · APPROVE",
  "05 / 05 · EXECUTE",
] as const;

const SOURCES = ["Documents", "APIs & Tools", "Business Data"] as const;
const STEP_MS = 1250;

export default function AiFlowVisual({ active }: { active: boolean }) {
  const reduceMotion = useReducedMotion() ?? false;
  const [autoStep, setAutoStep] = useState(0);
  const [pinnedStep, setPinnedStep] = useState<number | null>(null);

  const step = pinnedStep ?? (reduceMotion ? 3 : autoStep);

  useEffect(() => {
    if (!active || reduceMotion || pinnedStep !== null) return;
    const id = window.setInterval(() => {
      setAutoStep((prev) => (prev + 1) % STEP_LABELS.length);
    }, STEP_MS);
    return () => window.clearInterval(id);
  }, [active, reduceMotion, pinnedStep]);

  const togglePin = (idx: number) => {
    setPinnedStep((cur) => (cur === idx ? null : idx));
  };

  const nodeBase =
    "relative w-full rounded-sm border px-3.5 py-2.5 text-left transition-colors duration-300";

  const nodeTone = (isOn: boolean) =>
    isOn
      ? "border-primary/70 bg-elevated text-paper-2"
      : "border-white/10 bg-graphite text-white/65 hover:border-white/20 hover:text-paper-2";

  return (
    <div
      className="rounded-md border border-white/10 bg-graphite-elevated p-4 sm:p-5"
      aria-label="Applied AI execution workflow diagram"
    >
      {/* Top telemetry bar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <span className="text-xs font-medium text-white/65">
          AI Execution Flow
        </span>
        <span className="font-mono text-xs text-primary">
          {STEP_LABELS[step]}
        </span>
      </div>

      {/* ── Row 1: Sources ── */}
      <div className="mt-4 grid grid-cols-3 gap-2">
        {SOURCES.map((label) => {
          const isOn = step === 0;
          return (
            <button
              key={label}
              type="button"
              onClick={() => togglePin(0)}
              className={`rounded-sm border px-2.5 py-2 text-center text-xs font-medium transition-colors duration-300 ${nodeTone(isOn)}`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* ── Connector 1 → 2: 3-into-1 orthogonal merge ── */}
      <ConnectorMerge firing={!reduceMotion && step === 1} />

      {/* ── Row 2: Retrieve & Ground ── */}
      <button
        type="button"
        onClick={() => togglePin(1)}
        className={`${nodeBase} flex items-center justify-between gap-3 ${nodeTone(step === 1)}`}
      >
        <div className="min-w-0">
          <div className="text-xs font-semibold text-paper-2">
            Retrieve &amp; ground context
          </div>
          <div className="mt-0.5 text-xs text-white/50">
            Reads approved records, documents, and live state
          </div>
        </div>
        <span
          className={`shrink-0 font-mono text-xs ${
            step === 1 ? "text-primary" : "text-white/35"
          }`}
        >
          01
        </span>
      </button>

      {/* ── Connector 2 → 3: 1-into-2 orthogonal split ── */}
      <ConnectorSplit firing={!reduceMotion && step === 2} />

      {/* ── Row 3: Parallel Agent + Policy Guardrails ── */}
      <div className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => togglePin(2)}
          className={`${nodeBase} ${nodeTone(step === 2)}`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-paper-2">
              Agent reasoning
            </span>
            <span
              className={`font-mono text-xs ${
                step === 2 ? "text-primary" : "text-white/35"
              }`}
            >
              02
            </span>
          </div>
          <div className="mt-0.5 text-xs text-white/50">
            Plans steps &amp; drafts action
          </div>
        </button>

        <button
          type="button"
          onClick={() => togglePin(2)}
          className={`${nodeBase} ${nodeTone(step === 2)}`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-paper-2">
              Policy guardrails
            </span>
            <span
              className={`font-mono text-xs ${
                step === 2 ? "text-primary" : "text-white/35"
              }`}
            >
              03
            </span>
          </div>
          <div className="mt-0.5 text-xs text-white/50">
            Validates rules &amp; access
          </div>
        </button>
      </div>

      {/* ── Connector 3 → 4: 2-into-1 orthogonal converge ── */}
      <ConnectorConverge firing={!reduceMotion && step === 3} />

      {/* ── Row 4: Human Approval ── */}
      <button
        type="button"
        onClick={() => togglePin(3)}
        className={`${nodeBase} flex items-center justify-between gap-3 ${nodeTone(step === 3)}`}
      >
        <div className="min-w-0">
          <div className="text-xs font-semibold text-paper-2">
            Human review checkpoint
          </div>
          <div className="mt-0.5 text-xs text-white/50">
            Team approves before changes touch production
          </div>
        </div>
        <span
          className={`shrink-0 rounded-sm border px-2 py-0.5 font-mono text-xs transition-colors duration-300 ${
            step >= 3
              ? "border-primary/40 bg-primary/15 text-primary"
              : "border-white/10 text-white/40"
          }`}
        >
          {step >= 3 ? "Approved" : "Ready"}
        </span>
      </button>

      {/* ── Connector 4 → 5: direct vertical drop ── */}
      <ConnectorDrop firing={!reduceMotion && step === 4} />

      {/* ── Row 5: Execute & Audit ── */}
      <button
        type="button"
        onClick={() => togglePin(4)}
        className={`${nodeBase} flex items-center justify-between gap-3 ${nodeTone(step === 4)}`}
      >
        <div className="min-w-0">
          <div className="text-xs font-semibold text-paper-2">
            Execute &amp; audit log
          </div>
          <div className="mt-0.5 text-xs text-white/50">
            Action completed across your tools with full trace
          </div>
        </div>
        <span
          className={`shrink-0 font-mono text-xs ${
            step === 4 ? "text-primary" : "text-white/35"
          }`}
        >
          {step === 4 ? "Logged" : "05"}
        </span>
      </button>
    </div>
  );
}

/* ── Razor-sharp 1px orthogonal connectors (transform + opacity only) ── */

function ConnectorMerge({ firing }: { firing: boolean }) {
  return (
    <div aria-hidden className="relative h-7 w-full">
      {/* Static 1px tracks: 3 columns (16.6%, 50%, 83.3%) → center */}
      <span className="absolute top-0 left-1/6 h-3.5 w-px bg-white/15" />
      <span className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 bg-white/15" />
      <span className="absolute top-0 right-1/6 h-3.5 w-px bg-white/15" />
      <span className="absolute top-3.5 right-1/6 left-1/6 h-px bg-white/15" />

      {/* Animated blue sweep along tracks */}
      <m.span
        initial={false}
        animate={
          firing
            ? { scaleY: [0, 1, 1], opacity: [0, 1, 0] }
            : { scaleY: 0, opacity: 0 }
        }
        transition={{ duration: DURATION.slow, ease: EASE_OUT }}
        className="absolute top-0 left-1/6 h-3.5 w-px origin-top bg-primary"
      />
      <m.span
        initial={false}
        animate={
          firing
            ? { scaleY: [0, 1, 1], opacity: [0, 1, 0] }
            : { scaleY: 0, opacity: 0 }
        }
        transition={{ duration: DURATION.slow, ease: EASE_OUT }}
        className="absolute top-0 right-1/6 h-3.5 w-px origin-top bg-primary"
      />
      <m.span
        initial={false}
        animate={
          firing
            ? { scaleX: [0, 1, 1], opacity: [0, 1, 0] }
            : { scaleX: 0, opacity: 0 }
        }
        transition={{ duration: DURATION.slow, delay: 0.12, ease: EASE_OUT }}
        className="absolute top-3.5 left-1/6 h-px w-1/3 origin-left bg-primary"
      />
      <m.span
        initial={false}
        animate={
          firing
            ? { scaleX: [0, 1, 1], opacity: [0, 1, 0] }
            : { scaleX: 0, opacity: 0 }
        }
        transition={{ duration: DURATION.slow, delay: 0.12, ease: EASE_OUT }}
        className="absolute top-3.5 right-1/6 h-px w-1/3 origin-right bg-primary"
      />
      <m.span
        initial={false}
        animate={
          firing
            ? { scaleY: [0, 1, 1], opacity: [0, 1, 0] }
            : { scaleY: 0, opacity: 0 }
        }
        transition={{ duration: DURATION.slow, delay: 0.2, ease: EASE_OUT }}
        className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 origin-top bg-primary"
      />
    </div>
  );
}

function ConnectorSplit({ firing }: { firing: boolean }) {
  return (
    <div aria-hidden className="relative h-7 w-full">
      {/* Static 1px tracks: center → 25% & 75% */}
      <span className="absolute top-0 left-1/2 h-3.5 w-px -translate-x-1/2 bg-white/15" />
      <span className="absolute top-3.5 right-1/4 left-1/4 h-px bg-white/15" />
      <span className="absolute top-3.5 left-1/4 h-3.5 w-px bg-white/15" />
      <span className="absolute top-3.5 right-1/4 h-3.5 w-px bg-white/15" />

      {/* Animated blue split sweep */}
      <m.span
        initial={false}
        animate={
          firing
            ? { scaleY: [0, 1, 1], opacity: [0, 1, 0] }
            : { scaleY: 0, opacity: 0 }
        }
        transition={{ duration: DURATION.base, ease: EASE_OUT }}
        className="absolute top-0 left-1/2 h-3.5 w-px -translate-x-1/2 origin-top bg-primary"
      />
      <m.span
        initial={false}
        animate={
          firing
            ? { scaleX: [0, 1, 1], opacity: [0, 1, 0] }
            : { scaleX: 0, opacity: 0 }
        }
        transition={{ duration: DURATION.slow, delay: 0.1, ease: EASE_OUT }}
        className="absolute top-3.5 left-1/4 h-px w-1/4 origin-right bg-primary"
      />
      <m.span
        initial={false}
        animate={
          firing
            ? { scaleX: [0, 1, 1], opacity: [0, 1, 0] }
            : { scaleX: 0, opacity: 0 }
        }
        transition={{ duration: DURATION.slow, delay: 0.1, ease: EASE_OUT }}
        className="absolute top-3.5 right-1/4 h-px w-1/4 origin-left bg-primary"
      />
      <m.span
        initial={false}
        animate={
          firing
            ? { scaleY: [0, 1, 1], opacity: [0, 1, 0] }
            : { scaleY: 0, opacity: 0 }
        }
        transition={{ duration: DURATION.base, delay: 0.24, ease: EASE_OUT }}
        className="absolute top-3.5 left-1/4 h-3.5 w-px origin-top bg-primary"
      />
      <m.span
        initial={false}
        animate={
          firing
            ? { scaleY: [0, 1, 1], opacity: [0, 1, 0] }
            : { scaleY: 0, opacity: 0 }
        }
        transition={{ duration: DURATION.base, delay: 0.24, ease: EASE_OUT }}
        className="absolute top-3.5 right-1/4 h-3.5 w-px origin-top bg-primary"
      />
    </div>
  );
}

function ConnectorConverge({ firing }: { firing: boolean }) {
  return (
    <div aria-hidden className="relative h-7 w-full">
      {/* Static 1px tracks: 25% & 75% → center */}
      <span className="absolute top-0 left-1/4 h-3.5 w-px bg-white/15" />
      <span className="absolute top-0 right-1/4 h-3.5 w-px bg-white/15" />
      <span className="absolute top-3.5 right-1/4 left-1/4 h-px bg-white/15" />
      <span className="absolute top-3.5 left-1/2 h-3.5 w-px -translate-x-1/2 bg-white/15" />

      {/* Animated blue converge sweep */}
      <m.span
        initial={false}
        animate={
          firing
            ? { scaleY: [0, 1, 1], opacity: [0, 1, 0] }
            : { scaleY: 0, opacity: 0 }
        }
        transition={{ duration: DURATION.base, ease: EASE_OUT }}
        className="absolute top-0 left-1/4 h-3.5 w-px origin-top bg-primary"
      />
      <m.span
        initial={false}
        animate={
          firing
            ? { scaleY: [0, 1, 1], opacity: [0, 1, 0] }
            : { scaleY: 0, opacity: 0 }
        }
        transition={{ duration: DURATION.base, ease: EASE_OUT }}
        className="absolute top-0 right-1/4 h-3.5 w-px origin-top bg-primary"
      />
      <m.span
        initial={false}
        animate={
          firing
            ? { scaleX: [0, 1, 1], opacity: [0, 1, 0] }
            : { scaleX: 0, opacity: 0 }
        }
        transition={{ duration: DURATION.slow, delay: 0.1, ease: EASE_OUT }}
        className="absolute top-3.5 left-1/4 h-px w-1/4 origin-left bg-primary"
      />
      <m.span
        initial={false}
        animate={
          firing
            ? { scaleX: [0, 1, 1], opacity: [0, 1, 0] }
            : { scaleX: 0, opacity: 0 }
        }
        transition={{ duration: DURATION.slow, delay: 0.1, ease: EASE_OUT }}
        className="absolute top-3.5 right-1/4 h-px w-1/4 origin-right bg-primary"
      />
      <m.span
        initial={false}
        animate={
          firing
            ? { scaleY: [0, 1, 1], opacity: [0, 1, 0] }
            : { scaleY: 0, opacity: 0 }
        }
        transition={{ duration: DURATION.base, delay: 0.24, ease: EASE_OUT }}
        className="absolute top-3.5 left-1/2 h-3.5 w-px -translate-x-1/2 origin-top bg-primary"
      />
    </div>
  );
}

function ConnectorDrop({ firing }: { firing: boolean }) {
  return (
    <div aria-hidden className="relative h-5 w-full">
      <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/15" />
      <m.span
        initial={false}
        animate={
          firing
            ? { scaleY: [0, 1, 1], opacity: [0, 1, 0] }
            : { scaleY: 0, opacity: 0 }
        }
        transition={{ duration: DURATION.slow, ease: EASE_OUT }}
        className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 origin-top bg-primary"
      />
    </div>
  );
}
