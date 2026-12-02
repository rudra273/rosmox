"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, m } from "framer-motion";

import { BrandMark } from "@/components/ui/Logo";
import { DURATION, EASE_OUT } from "@/lib/motion";

import {
  CodexSkyBackdrop,
  CodexSkyCardFrame,
  CodexSkyText,
  CodexSkyTransition,
} from "./CodexSky";
import {
  PastelPrismBackdrop,
  PastelPrismCardFrame,
  PastelPrismText,
  PastelPrismTransition,
} from "./PastelPrism";
import {
  VolumetricAuraBackdrop,
  VolumetricAuraCardFrame,
  VolumetricAuraText,
  VolumetricAuraTransition,
} from "./VolumetricAura";
import type { AtmosphereOptionId, AtmosphereTone } from "./shared";

interface OptionMeta {
  id: AtmosphereOptionId;
  index: string;
  name: string;
  reference: string;
  summary: string;
  defaultTone: AtmosphereTone;
  bestFor: string;
}

const OPTIONS: readonly OptionMeta[] = [
  {
    id: "codex-sky",
    index: "01",
    name: "Codex Sky",
    reference: "Inspired by OpenAI Codex",
    summary:
      "Fluid periwinkle, sky-blue, and cobalt silk meshes that drift slowly and melt seamlessly into dark obsidian or clean white.",
    defaultTone: "light",
    bestFor: "Hero backdrops, dark/light section dissolves, and vibrant product card stages.",
  },
  {
    id: "volumetric-aura",
    index: "02",
    name: "Volumetric Aura",
    reference: "Inspired by DeepMind & Antigravity SDK",
    summary:
      "Deep obsidian stages illuminated by a sculpted sapphire optical halo ring, curved horizon arcs, and crisp specular rim lines.",
    defaultTone: "dark",
    bestFor: "Dark heroes, dark-to-dark horizon transitions, focal capability cards, and closing CTAs.",
  },
  {
    id: "pastel-prism",
    index: "03",
    name: "Pastel Prism",
    reference: "Inspired by Antigravity & Apple HIG",
    summary:
      "Gallery-bright centers wrapped in an airy ice-blue, mint-pearl, and warm-champagne perimeter halo that keeps UI crisp.",
    defaultTone: "light",
    bestFor: "Light product frames, calm gallery cards, light transitions, and subtle editorial accents.",
  },
];

function getOptionPrimitives(id: AtmosphereOptionId) {
  switch (id) {
    case "codex-sky":
      return {
        Backdrop: CodexSkyBackdrop,
        Transition: CodexSkyTransition,
        CardFrame: CodexSkyCardFrame,
        Text: CodexSkyText,
      };
    case "volumetric-aura":
      return {
        Backdrop: VolumetricAuraBackdrop,
        Transition: VolumetricAuraTransition,
        CardFrame: VolumetricAuraCardFrame,
        Text: VolumetricAuraText,
      };
    case "pastel-prism":
      return {
        Backdrop: PastelPrismBackdrop,
        Transition: PastelPrismTransition,
        CardFrame: PastelPrismCardFrame,
        Text: PastelPrismText,
      };
  }
}

export default function AtmosphereShowcase() {
  const [selectedId, setSelectedId] = useState<AtmosphereOptionId>("codex-sky");
  const [tone, setTone] = useState<AtmosphereTone>("light");

  const activeIndex = OPTIONS.findIndex((o) => o.id === selectedId);
  const active = OPTIONS[activeIndex] ?? OPTIONS[0];
  const { Backdrop, Transition, CardFrame, Text } = getOptionPrimitives(active.id);

  function selectOption(option: OptionMeta) {
    setSelectedId(option.id);
    setTone(option.defaultTone);
  }

  function stepOption(delta: number) {
    const next = OPTIONS[(activeIndex + delta + OPTIONS.length) % OPTIONS.length];
    selectOption(next);
  }

  const isDark = tone === "dark";

  return (
    <section
      id="atmosphere-preview"
      data-theme="light"
      aria-labelledby="atmosphere-preview-heading"
      className="relative border-t border-ink/8 bg-paper text-ink section-y"
    >
      <div className="container-page">
        {/* Header + 1-by-1 option switcher */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-label uppercase text-ink/45">
              Design Assets Preview · Temporary Validation Board
            </p>
            <h2
              id="atmosphere-preview-heading"
              className="mt-3 font-display text-h2 font-medium tracking-tight text-ink"
            >
              Atmospheric gradient options.
            </h2>
            <p className="mt-3 text-lead text-ink/60">
              Validate each option one by one across hero canvases, section
              transitions, card frames, and typography before we place them on
              the live sections.
            </p>
          </div>

          {/* Dark / Light tone switcher */}
          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Preview surface tone"
              className="inline-flex rounded-md bg-paper-2 p-1"
            >
              {(["light", "dark"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setTone(mode)}
                  aria-pressed={tone === mode}
                  className={`rounded-sm px-3.5 py-1.5 text-sm font-medium capitalize transition-colors ${
                    tone === mode
                      ? "bg-paper text-ink shadow-xs"
                      : "text-ink/55 hover:text-ink"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>

            <div className="inline-flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => stepOption(-1)}
                aria-label="Previous option"
                className="rounded-sm border border-ink/12 px-3 py-1.5 text-sm font-medium text-ink/75 transition-colors hover:border-ink/25 hover:text-ink"
              >
                Prev
              </button>
              <button
                type="button"
                onClick={() => stepOption(1)}
                aria-label="Next option"
                className="rounded-sm bg-ink px-3 py-1.5 text-sm font-medium text-paper transition-opacity hover:opacity-90"
              >
                Next
              </button>
            </div>
          </div>
        </div>

        {/* Option tabs (1 by 1) */}
        <div
          role="tablist"
          aria-label="Atmospheric gradient design options"
          className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3"
        >
          {OPTIONS.map((option) => {
            const isSelected = option.id === active.id;
            return (
              <button
                key={option.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => selectOption(option)}
                className={`group rounded-md border p-4 text-left transition-colors ${
                  isSelected
                    ? "border-ink bg-ink text-paper"
                    : "border-ink/10 bg-paper-2 text-ink hover:border-ink/25"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-label uppercase ${
                      isSelected ? "text-paper/65" : "text-ink/45"
                    }`}
                  >
                    Option {option.index}
                  </span>
                  <span
                    className={`text-xs ${
                      isSelected ? "text-paper/65" : "text-ink/50"
                    }`}
                  >
                    {option.reference}
                  </span>
                </div>
                <p className="mt-2 font-display text-h3 font-medium">
                  {option.name}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Option Details & 4-Specimen Validation Sheet */}
        <AnimatePresence mode="wait">
          <m.div
            key={`${active.id}-${tone}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: DURATION.base, ease: EASE_OUT }}
            className="mt-8 space-y-10"
          >
            {/* Option brief bar */}
            <div className="flex flex-col gap-2 rounded-md bg-paper-2 p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
              <p className="text-sm leading-relaxed text-ink/75 sm:max-w-2xl">
                <span className="font-medium text-ink">
                  Option {active.index} — {active.name}:
                </span>{" "}
                {active.summary}
              </p>
              <p className="shrink-0 text-xs text-ink/55 sm:max-w-xs sm:text-right">
                <span className="font-medium text-ink/80">Best for:</span>{" "}
                {active.bestFor}
              </p>
            </div>

            {/* 1. Hero Backdrop Specimen */}
            <div className="space-y-3">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-h3 font-medium text-ink">
                  1. Hero Canvas
                </h3>
                <span className="font-mono text-label uppercase text-ink/45">
                  {tone} mode · bottom dissolve
                </span>
              </div>

              <div
                className={`relative overflow-hidden rounded-lg border ${
                  isDark
                    ? "border-white/10 bg-ink text-paper"
                    : "border-ink/10 bg-paper text-ink"
                }`}
              >
                <Backdrop
                  tone={tone}
                  dissolveTo={isDark ? "ink" : "paper"}
                />

                <div className="relative z-10 flex min-h-80 flex-col items-center justify-center px-6 py-16 text-center sm:min-h-96 sm:px-12 sm:py-20">
                  <BrandMark
                    className={`h-8 w-8 ${
                      isDark ? "text-paper/90" : "text-ink/85"
                    }`}
                  />
                  <h4 className="mt-5 max-w-3xl font-display text-display font-medium tracking-tight text-balance">
                    Engineering software that{" "}
                    <Text tone={tone}>moves your business forward.</Text>
                  </h4>
                  <p
                    className={`mt-4 max-w-xl text-lead text-pretty ${
                      isDark ? "text-paper/70" : "text-ink/65"
                    }`}
                  >
                    Applied AI systems, custom products, and dependable
                    engineering built by ROSMOX.
                  </p>
                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <span
                      className={`inline-flex items-center rounded-sm px-5 py-2.5 text-sm font-medium ${
                        isDark
                          ? "bg-paper text-ink"
                          : "bg-ink text-paper"
                      }`}
                    >
                      Start a project
                    </span>
                    <span
                      className={`inline-flex items-center rounded-sm border px-5 py-2.5 text-sm font-medium ${
                        isDark
                          ? "border-white/20 bg-white/6 text-paper"
                          : "border-ink/15 bg-paper/70 text-ink"
                      }`}
                    >
                      Explore work
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. Section Transitions Specimen ("The Between Parts") */}
            <div className="space-y-3">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-h3 font-medium text-ink">
                  2. Section Transitions
                </h3>
                <span className="font-mono text-label uppercase text-ink/45">
                  between components
                </span>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {/* Dark -> Light bridge */}
                <div className="overflow-hidden rounded-lg border border-ink/10">
                  <div className="bg-ink px-6 py-5 text-paper">
                    <p className="font-mono text-label uppercase text-paper/50">
                      Dark Section (e.g. Hero / Services)
                    </p>
                  </div>
                  <Transition from="ink" to="paper" height="md" />
                  <div className="bg-paper px-6 py-5 text-ink">
                    <p className="font-mono text-label uppercase text-ink/50">
                      Light Section (e.g. About / Products)
                    </p>
                  </div>
                </div>

                {/* Dark -> Dark horizon bridge */}
                <div className="overflow-hidden rounded-lg border border-ink/10">
                  <div className="bg-ink px-6 py-5 text-paper">
                    <p className="font-mono text-label uppercase text-paper/50">
                      Dark Section Above
                    </p>
                  </div>
                  <Transition from="ink" to="ink" height="md" />
                  <div className="bg-ink px-6 py-5 text-paper">
                    <p className="font-mono text-label uppercase text-paper/50">
                      Dark Section / CTA Below
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Card Backplates Specimen */}
            <div className="space-y-3">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-h3 font-medium text-ink">
                  3. Card Stages
                </h3>
                <span className="font-mono text-label uppercase text-ink/45">
                  product &amp; capability frames
                </span>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Product screenshot backplate card */}
                <div className="lg:col-span-7">
                  <div className="mb-3">
                    <p className="font-display text-h3 font-medium text-ink">
                      Breaksmith
                    </p>
                    <p className="mt-1 text-sm text-ink/60">
                      Autonomous AI QA that tests your app and catches bugs
                      before release.
                    </p>
                  </div>
                  <CardFrame tone={tone} flushBottom>
                    <div className="overflow-hidden rounded-t-md border border-b-0 border-ink/12 bg-ink shadow-sm">
                      <Image
                        src="/products/breaksmith/breaksmith-overview.webp"
                        alt="Breaksmith product preview inside atmospheric card frame"
                        width={2940}
                        height={1604}
                        sizes="(max-width: 1024px) 100vw, 55vw"
                        className="block h-auto w-full"
                      />
                    </div>
                  </CardFrame>
                </div>

                {/* Focal architectural card */}
                <div className="flex flex-col lg:col-span-5">
                  <div className="mb-3">
                    <p className="font-display text-h3 font-medium text-ink">
                      Focal Capability Card
                    </p>
                    <p className="mt-1 text-sm text-ink/60">
                      Clean typography seated on a calm atmospheric backplate.
                    </p>
                  </div>
                  <CardFrame
                    tone={tone}
                    className="flex flex-1 flex-col justify-between min-h-72"
                  >
                    <div className="flex items-center justify-between">
                      <BrandMark
                        className={`h-7 w-7 ${
                          isDark ? "text-paper" : "text-ink"
                        }`}
                      />
                      <span
                        className={`font-mono text-label uppercase ${
                          isDark ? "text-paper/65" : "text-ink/55"
                        }`}
                      >
                        ROSMOX
                      </span>
                    </div>

                    <div className="mt-12">
                      <h4
                        className={`font-display text-h2 font-medium tracking-tight ${
                          isDark ? "text-paper" : "text-ink"
                        }`}
                      >
                        Applied AI Engineering
                      </h4>
                      <p
                        className={`mt-2.5 max-w-sm text-sm leading-relaxed ${
                          isDark ? "text-paper/75" : "text-ink/70"
                        }`}
                      >
                        Practical AI workflows, evaluation pipelines, and
                        production software designed to fit your operations.
                      </p>
                    </div>
                  </CardFrame>
                </div>
              </div>
            </div>

            {/* 4. Typography Accent Specimen */}
            <div className="space-y-3">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-h3 font-medium text-ink">
                  4. Typography Accents
                </h3>
                <span className="font-mono text-label uppercase text-ink/45">
                  dark &amp; light ink pairing
                </span>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="rounded-lg bg-ink p-6 text-paper sm:p-8">
                  <p className="font-mono text-label uppercase text-paper/45">
                    On Dark Surface
                  </p>
                  <p className="mt-4 font-display text-statement font-medium tracking-tight text-balance">
                    ROSMOX brings{" "}
                    <Text tone="dark">AI and engineering together</Text> to
                    transform the technology you rely on.
                  </p>
                </div>

                <div className="rounded-lg bg-paper-2 p-6 text-ink sm:p-8">
                  <p className="font-mono text-label uppercase text-ink/45">
                    On Light Surface
                  </p>
                  <p className="mt-4 font-display text-statement font-medium tracking-tight text-balance">
                    ROSMOX brings{" "}
                    <Text tone="light">AI and engineering together</Text> to
                    transform the technology you rely on.
                  </p>
                </div>
              </div>
            </div>
          </m.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
