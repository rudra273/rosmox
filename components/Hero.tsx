"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type TouchEvent,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";

import AiFlowVisual from "@/components/AiFlowVisual";
import { IconArrowRight, IconPause, IconPlay } from "@/components/icons";
import {
  HERO_SLIDE_DURATION_MS,
  HERO_SLIDES,
  type HeroSlide,
  type HeroStage,
  type HeroSurface,
} from "@/lib/hero";
import { cssDelay, DURATION, EASE_OUT } from "@/lib/motion";

/* ──────────────────────────────────────────────────────────
   Hero — four-slide editorial showcase across four calibrated
   Apple HIG neutral surfaces & distinct layouts:
     01 Enterprise AI      · Matte obsidian · Full-width editorial type
     02 Breaksmith         · Pure white     · Product UI showcase
     03 Business Solutions · Soft mist      · Editorial image showcase
     04 Applied AI         · Deep graphite  · Live coded AI flow (video-ready)

   · Zero eyebrows, zero blur orbs, zero particle fillers.
   · Slide 01 paints immediately with CSS first-paint reveals so
     LCP never waits for Framer Motion hydration.
   · Switching slides updates `data-theme` on `<section id="hero">`;
     Navbar observes that attribute and syncs dark/light cleanly.
   ────────────────────────────────────────────────────────── */

const SURFACE_BG: Record<HeroSurface, string> = {
  obsidian: "bg-ink text-paper-2",
  white: "bg-paper text-ink",
  mist: "bg-paper-2 text-ink",
  graphite: "bg-graphite text-paper-2",
};

const SWIPE_THRESHOLD = 48; // px

export default function Hero() {
  const reduceMotion = useReducedMotion() ?? false;

  const [activeIndex, setActiveIndex] = useState(0);
  const [hasSwitched, setHasSwitched] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focusedWithin, setFocusedWithin] = useState(false);
  const [inView, setInView] = useState(true);
  const [docHidden, setDocHidden] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const elapsedRef = useRef(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const slide = HERO_SLIDES[activeIndex];
  const isDark = slide.theme === "dark";
  const isFullWidth = slide.stage.kind === "editorial";
  const isRunning =
    !reduceMotion &&
    !userPaused &&
    !hovered &&
    !focusedWithin &&
    inView &&
    !docHidden;

  const goToSlide = useCallback((nextIndex: number) => {
    const normalized =
      ((nextIndex % HERO_SLIDES.length) + HERO_SLIDES.length) %
      HERO_SLIDES.length;
    elapsedRef.current = 0;
    if (progressRef.current) {
      progressRef.current.style.transform = "scaleX(0)";
    }
    setHasSwitched(true);
    setActiveIndex(normalized);
  }, []);

  /* Pause auto-advance when scrolled out of viewport */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* Pause auto-advance when browser tab is hidden */
  useEffect(() => {
    const onVisibility = () => setDocHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  /* GPU-composited progress bar & auto-advance loop */
  useEffect(() => {
    if (!isRunning) return;
    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(now - last, 100);
      last = now;
      elapsedRef.current += dt;

      const ratio = Math.min(1, elapsedRef.current / HERO_SLIDE_DURATION_MS);
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }

      if (elapsedRef.current >= HERO_SLIDE_DURATION_MS) {
        elapsedRef.current = 0;
        if (progressRef.current) {
          progressRef.current.style.transform = "scaleX(0)";
        }
        setHasSwitched(true);
        setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
        return;
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isRunning, activeIndex]);

  /* Keyboard navigation for the WAI-ARIA tablist */
  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    let target: number | null = null;
    if (e.key === "ArrowRight") target = (i + 1) % HERO_SLIDES.length;
    else if (e.key === "ArrowLeft")
      target = (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;
    else if (e.key === "Home") target = 0;
    else if (e.key === "End") target = HERO_SLIDES.length - 1;

    if (target !== null) {
      e.preventDefault();
      goToSlide(target);
      tabRefs.current[target]?.focus();
    }
  };

  /* Touch swipe support on mobile */
  const onTouchStart = (e: TouchEvent<HTMLElement>) => {
    const t = e.touches[0];
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: TouchEvent<HTMLElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy) * 1.2) {
      goToSlide(dx < 0 ? activeIndex + 1 : activeIndex - 1);
    }
  };

  const leadColor = isDark ? "text-white/65" : "text-ink/65";
  const hairline = isDark ? "border-white/10" : "border-ink/10";
  const primaryBtn = isDark
    ? "bg-white text-ink hover:bg-white/90"
    : "bg-ink text-white hover:bg-ink/90";
  const secondaryLink = isDark
    ? "text-primary hover:text-accent"
    : "text-primary-ink hover:text-ink";
  const accentText = isDark ? "text-primary" : "text-primary-ink";
  const accentBar = isDark ? "bg-primary" : "bg-primary-ink";

  return (
    <section
      ref={sectionRef}
      id="hero"
      data-theme={slide.theme}
      data-cta-off
      aria-roledescription="carousel"
      aria-label="ROSMOX highlights"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocusedWithin(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setFocusedWithin(false);
        }
      }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className={`relative flex min-h-svh flex-col justify-between transition-colors duration-500 ease-out ${SURFACE_BG[slide.surface]}`}
    >
      {/* ── Main stage ── */}
      <div className="container-page flex flex-1 items-center pt-28 pb-10 lg:pt-32 lg:pb-12">
        <div
          id="hero-slide-panel"
          role="tabpanel"
          aria-labelledby={`hero-tab-${slide.id}`}
          className="w-full"
        >
          <AnimatePresence initial={false} mode="wait">
            <m.div
              key={slide.id}
              initial={
                hasSwitched
                  ? { opacity: 0, y: reduceMotion ? 0 : 12 }
                  : false
              }
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
              transition={{ duration: DURATION.slow, ease: EASE_OUT }}
              className={
                isFullWidth
                  ? "max-w-3xl"
                  : "grid w-full items-center gap-10 lg:grid-cols-12 lg:gap-12"
              }
            >
              {/* Copy column */}
              <div className={isFullWidth ? "" : "lg:col-span-6"}>
                <h1
                  className={`font-display font-semibold tracking-tight ${
                    isFullWidth ? "text-hero" : "text-display"
                  }`}
                >
                  {slide.headline.map((line, i) =>
                    !hasSwitched ? (
                      <span key={line} className="line-mask">
                        <span className="line" style={cssDelay(60 + i * 80)}>
                          {line}
                        </span>
                      </span>
                    ) : (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ),
                  )}
                </h1>

                <p
                  className={`${
                    !hasSwitched ? "reveal-rise " : ""
                  }mt-6 text-lead ${
                    isFullWidth ? "max-w-2xl" : "max-w-xl"
                  } ${leadColor}`}
                  style={!hasSwitched ? cssDelay(220) : undefined}
                >
                  {slide.lead}
                </p>

                <div
                  className={`${
                    !hasSwitched ? "reveal-rise " : ""
                  }mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 lg:mt-10`}
                  style={!hasSwitched ? cssDelay(320) : undefined}
                >
                  <Link
                    href={slide.primaryCta.href}
                    className={`group/cta inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-sm px-6 text-sm font-semibold transition-colors duration-200 ${primaryBtn}`}
                  >
                    {slide.primaryCta.label}
                    <IconArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-0.5" />
                  </Link>

                  <Link
                    href={slide.secondaryCta.href}
                    className={`group/sec link-underline inline-flex items-center gap-1.5 py-1 text-sm font-medium transition-colors duration-200 ${secondaryLink}`}
                  >
                    {slide.secondaryCta.label}
                    <IconArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/sec:translate-x-0.5" />
                  </Link>
                </div>
              </div>

              {/* Optional visual / media stage (Slides 02, 03, 04) */}
              {!isFullWidth && (
                <div className="lg:col-span-6">
                  <SlideStage
                    slide={slide}
                    stage={slide.stage}
                    active={inView && !docHidden && !reduceMotion}
                  />
                </div>
              )}
            </m.div>
          </AnimatePresence>
        </div>
      </div>

      {/* ── Bottom 4-tab chapter rail ── */}
      <div className="container-page pb-6 lg:pb-8">
        <div
          className={`flex flex-col gap-4 border-t pt-4 sm:flex-row sm:items-stretch sm:justify-between sm:gap-6 sm:pt-0 ${hairline}`}
        >
          <div
            role="tablist"
            aria-label="Hero chapters"
            className="grid flex-1 grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-4 sm:gap-6"
          >
            {HERO_SLIDES.map((item, i) => {
              const isActive = i === activeIndex;
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  id={`hero-tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="hero-slide-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => goToSlide(i)}
                  onKeyDown={(e) => handleTabKeyDown(e, i)}
                  className={`group relative flex flex-col items-start gap-1 py-3 text-left transition-colors duration-200 sm:pt-4 sm:pb-2 ${
                    isActive
                      ? isDark
                        ? "text-paper-2"
                        : "text-ink"
                      : isDark
                        ? "text-white/45 hover:text-white/80"
                        : "text-ink/45 hover:text-ink/80"
                  }`}
                >
                  {/* Active progress hairline */}
                  <span
                    aria-hidden
                    className={`pointer-events-none absolute inset-x-0 top-0 h-0.5 overflow-hidden ${
                      isDark ? "bg-white/10" : "bg-ink/10"
                    } ${isActive ? "opacity-100" : "opacity-0"}`}
                  >
                    {isActive && (
                      <span
                        ref={progressRef}
                        className={`block h-full w-full origin-left ${accentBar}`}
                        style={{
                          transform: reduceMotion ? "scaleX(1)" : "scaleX(0)",
                        }}
                      />
                    )}
                  </span>

                  <span
                    className={`font-mono text-xs tracking-wider transition-colors duration-200 ${
                      isActive
                        ? accentText
                        : isDark
                          ? "text-white/35 group-hover:text-white/60"
                          : "text-ink/35 group-hover:text-ink/60"
                    }`}
                  >
                    {item.index}
                  </span>
                  <span className="text-sm font-medium">{item.tab}</span>
                </button>
              );
            })}
          </div>

          {/* Play / pause control */}
          <div className="flex items-center justify-end sm:pt-3">
            <button
              type="button"
              onClick={() => setUserPaused((p) => !p)}
              aria-label={userPaused ? "Play slides" : "Pause slides"}
              aria-pressed={userPaused}
              className={`flex h-9 w-9 items-center justify-center rounded-sm border transition-colors duration-200 ${
                isDark
                  ? "border-white/15 text-white/70 hover:border-white/30 hover:text-white"
                  : "border-ink/15 text-ink/70 hover:border-ink/30 hover:text-ink"
              }`}
            >
              {userPaused || reduceMotion ? (
                <IconPlay className="h-3.5 w-3.5" />
              ) : (
                <IconPause className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Slide-specific visual stage ──────────────────────────── */

function SlideStage({
  slide,
  stage,
  active,
}: {
  slide: HeroSlide;
  stage: HeroStage;
  active: boolean;
}) {
  const isDark = slide.theme === "dark";

  if (stage.kind === "ai-flow") {
    return <AiFlowVisual active={active} />;
  }

  if (stage.kind === "video") {
    return <VideoStage stage={stage} isDark={isDark} active={active} />;
  }

  if (stage.kind === "image") {
    const frameBg =
      slide.surface === "mist"
        ? "border-ink/10 bg-paper"
        : isDark
          ? "border-white/10 bg-surface"
          : "border-ink/10 bg-paper-2";

    return (
      <figure className={`overflow-hidden rounded-md border p-2.5 md:p-3 ${frameBg}`}>
        <div
          className={`relative aspect-video overflow-hidden rounded-sm border ${
            isDark ? "border-white/10 bg-ink" : "border-ink/10 bg-paper"
          }`}
        >
          <Image
            src={stage.src}
            alt={stage.alt}
            width={stage.width}
            height={stage.height}
            sizes="(min-width: 1024px) 46vw, 92vw"
            className="h-full w-full object-cover object-top"
          />
        </div>
        <figcaption
          className={`mt-2.5 flex items-center justify-between px-1 text-xs ${
            isDark ? "text-white/55" : "text-ink/55"
          }`}
        >
          <span>{stage.caption}</span>
          <span className="font-mono">{slide.index}</span>
        </figcaption>
      </figure>
    );
  }

  return null;
}

/* Future-ready muted video stage (auto-pauses off-slide / reduced motion) */
function VideoStage({
  stage,
  isDark,
  active,
}: {
  stage: Extract<HeroStage, { kind: "video" }>;
  isDark: boolean;
  active: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (active) {
      void v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [active]);

  return (
    <figure
      className={`overflow-hidden rounded-md border p-2.5 md:p-3 ${
        isDark
          ? "border-white/10 bg-graphite-elevated"
          : "border-ink/10 bg-paper-2"
      }`}
    >
      <div className="relative aspect-video overflow-hidden rounded-sm border border-white/10 bg-ink">
        <video
          ref={videoRef}
          src={stage.src}
          poster={stage.poster}
          aria-label={stage.alt}
          muted
          loop
          playsInline
          preload="metadata"
          className="h-full w-full object-cover"
        />
      </div>
      {stage.caption && (
        <figcaption
          className={`mt-2.5 px-1 text-xs ${
            isDark ? "text-white/55" : "text-ink/55"
          }`}
        >
          {stage.caption}
        </figcaption>
      )}
    </figure>
  );
}
