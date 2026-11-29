"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";

import { IconArrowUpRight, IconChevronDown } from "@/components/icons";
import { useLenis } from "@/components/SmoothScroll";
import Logo from "@/components/ui/Logo";
import { DURATION, EASE_OUT, SPRING } from "@/lib/motion";
import { SERVICES } from "@/lib/services";
import { NAV_CTA, NAV_LINKS, PRIMARY_CTA, SITE } from "@/lib/site";

/* ──────────────────────────────────────────────────────────
   Navbar — sticky full-width bar anchored to the top edge:
     logo (left) · primary links (centre, desktop) · CTA / menu (right)

   · Theme-aware: reads data-theme of the section behind the bar
     and switches cleanly between dark and light surfaces.
   · Always sticky at the top of the viewport; opens taller (h-18 / 72px)
     at the top of the page and squeezes smoothly to h-16 (64px) on scroll
     using GPU translateY transforms only (no height reflow).
   · Scrollspy: active section/route gets a bottom hairline indicator.
   · Services opens a full-width panel directly beneath the bar
     (click, hover with close delay, or keyboard).
   ────────────────────────────────────────────────────────── */

type Theme = "dark" | "light";

const CLOSE_DELAY = 160; // ms — hover-intent grace period
const SCROLL_THRESHOLD = 24; // px before the bar condenses
const SQUEEZE = 8; // px — 72px (h-18) at top → 64px (h-16) scrolled
const SQUEEZE_TRANSITION = { duration: DURATION.slow, ease: EASE_OUT } as const;

/* Theme of the surface at (x, y), skipping header chrome */
function themeAt(x: number, y: number): Theme {
  for (const el of document.elementsFromPoint(x, y)) {
    if (el.closest("[data-site-header]")) continue;
    const t = el.closest<HTMLElement>("[data-theme]")?.dataset.theme;
    if (t === "light" || t === "dark") return t;
  }
  return "dark";
}

/* id of the topmost <section> at (x, y) */
function sectionAt(x: number, y: number): string | null {
  for (const el of document.elementsFromPoint(x, y)) {
    if (el.closest("[data-site-header]")) continue;
    const s = el.closest<HTMLElement>("section[id]");
    if (s) return s.id;
  }
  return null;
}

function useSurface(pathname: string) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [active, setActive] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const x = window.innerWidth / 2;
      setScrolled(window.scrollY > SCROLL_THRESHOLD);
      setTheme(themeAt(x, 32));
      setActive(
        pathname === "/"
          ? sectionAt(x, window.innerHeight * 0.45)
          : pathname.startsWith("/contact")
            ? "contact"
            : pathname.startsWith("/products")
              ? "products"
              : pathname.startsWith("/services")
                ? "services"
                : pathname.startsWith("/solutions")
                  ? "solutions"
                  : pathname.startsWith("/blog")
                    ? "blog"
                    : pathname.startsWith("/about")
                      ? "about"
                      : null,
      );
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const mo = new MutationObserver(schedule);
    mo.observe(document.body, {
      subtree: true,
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      mo.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  return { theme, active, scrolled };
}

export default function Navbar() {
  const pathname = usePathname();
  const { theme, active, scrolled } = useSurface(pathname);

  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const servicesBtn = useRef<HTMLButtonElement>(null);
  const mobileBtn = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | null>(null);

  /* ── services menu: hover intent + keyboard + outside click ── */
  const cancelClose = useCallback(() => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = null;
  }, []);

  const scheduleClose = useCallback(() => {
    cancelClose();
    closeTimer.current = window.setTimeout(
      () => setServicesOpen(false),
      CLOSE_DELAY,
    );
  }, [cancelClose]);

  useEffect(() => {
    if (!servicesOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        servicesBtn.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [servicesOpen]);

  useEffect(() => () => cancelClose(), [cancelClose]);

  /* ── close menus on route change; reset mobile accordion when closed ── */
  const [prevPath, setPrevPath] = useState(pathname);
  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setMobileOpen(false);
    setServicesOpen(false);
  }
  if (!mobileOpen && mobileServices) setMobileServices(false);

  /* ── mobile drawer: lock scroll, Escape, close if resized to desktop ── */
  const lenis = useLenis();
  useEffect(() => {
    if (!mobileOpen) return;
    lenis?.stop();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        mobileBtn.current?.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onDesktop = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileOpen(false);
    };

    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onDesktop);
    return () => {
      lenis?.start();
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onDesktop);
    };
  }, [mobileOpen, lenis]);

  const isDark = theme === "dark";
  const barSurface = isDark
    ? servicesOpen || mobileOpen
      ? "border-white/10 bg-ink/95"
      : scrolled
        ? "border-white/10 bg-ink/90"
        : "border-white/10 bg-ink/70"
    : servicesOpen || mobileOpen
      ? "border-ink/10 bg-paper/95"
      : scrolled
        ? "border-ink/10 bg-paper/90"
        : "border-ink/10 bg-paper/80";

  const panelSurface = isDark
    ? "border-white/10 bg-ink/95 text-white"
    : "border-ink/10 bg-paper/95 text-ink";

  const divider = isDark ? "border-white/10" : "border-ink/10";
  const mutedText = isDark
    ? "text-white/60 hover:text-white"
    : "text-ink/60 hover:text-ink";

  const navItemClass = (isActive: boolean) =>
    [
      "relative flex h-16 items-center gap-1 whitespace-nowrap px-3.5 text-sm font-medium transition-colors duration-200",
      isDark
        ? isActive
          ? "text-white"
          : "text-white/65 hover:text-white"
        : isActive
          ? "text-ink"
          : "text-ink/65 hover:text-ink",
    ].join(" ");

  const activeBar = (
    <m.span
      initial={false}
      animate={{ y: scrolled ? 0 : SQUEEZE / 2 }}
      transition={SQUEEZE_TRANSITION}
      aria-hidden
      className="pointer-events-none absolute inset-x-3.5 bottom-0 h-0.5"
    >
      <m.span
        layoutId="nav-active"
        transition={SPRING}
        className={`block h-full w-full ${isDark ? "bg-white" : "bg-ink"}`}
      />
    </m.span>
  );

  return (
    <>
      <header
        ref={headerRef}
        data-site-header
        className="pointer-events-none fixed inset-x-0 top-0 z-50"
      >
        <m.div
          initial={false}
          animate={{ y: scrolled ? -SQUEEZE : 0 }}
          transition={SQUEEZE_TRANSITION}
          className={`pointer-events-auto relative flex h-18 w-full items-center transition-colors duration-300 ${
            isDark ? "text-white" : "text-ink"
          }`}
        >
          {/* Surface + bottom hairline kept as a sibling of the Services panel so backdrop-blur never nests */}
          <div
            aria-hidden
            className={`pointer-events-none absolute inset-0 -z-10 border-b backdrop-blur-md transition-colors duration-300 ${barSurface}`}
          />

          <m.div
            initial={false}
            animate={{ y: scrolled ? SQUEEZE / 2 : 0 }}
            transition={SQUEEZE_TRANSITION}
            className="container-page flex h-16 items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr]"
          >
          {/* ── Logo ── */}
          <Link
            href="/"
            aria-label={`${SITE.name} home`}
            onClick={() => {
              setMobileOpen(false);
              setServicesOpen(false);
            }}
            className="inline-flex items-center justify-self-start rounded-sm py-1"
          >
            <Logo tone={theme} className="h-5" />
          </Link>

          {/* ── Primary navigation (desktop) ── */}
          <nav
            aria-label="Primary"
            className="hidden justify-self-center lg:block"
          >
            <ul className="flex h-16 items-center gap-1">
              <li
                onMouseEnter={() => {
                  cancelClose();
                  setServicesOpen(true);
                }}
                onMouseLeave={scheduleClose}
              >
                <button
                  ref={servicesBtn}
                  type="button"
                  aria-expanded={servicesOpen}
                  aria-controls="nav-services-menu"
                  onClick={() => setServicesOpen((v) => !v)}
                  className={navItemClass(active === "services" || servicesOpen)}
                >
                  Services
                  <IconChevronDown
                    className={`h-3.5 w-3.5 opacity-60 transition-transform duration-200 ${
                      servicesOpen ? "rotate-180" : ""
                    }`}
                  />
                  {(active === "services" || servicesOpen) && activeBar}
                </button>
              </li>

              {NAV_LINKS.map((link) => {
                const id = link.href.split("#")[1] ?? link.href.slice(1);
                const isActive = !servicesOpen && active === id;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onMouseEnter={() => {
                        cancelClose();
                        setServicesOpen(false);
                      }}
                      onFocus={() => setServicesOpen(false)}
                      aria-current={isActive ? "true" : undefined}
                      className={navItemClass(isActive)}
                    >
                      {link.label}
                      {isActive && activeBar}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* ── Right action (desktop) ── */}
          <div className="hidden justify-self-end lg:flex lg:items-center">
            <Link
              href={NAV_CTA.href}
              aria-current={active === "contact" ? "true" : undefined}
              onClick={() => setServicesOpen(false)}
              className={`group/cta inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-sm px-4 text-sm font-medium transition-colors duration-200 ${
                isDark
                  ? "bg-white text-ink hover:bg-white/90"
                  : "bg-ink text-white hover:bg-ink/90"
              }`}
            >
              {NAV_CTA.label}
              <IconArrowUpRight className="h-3.5 w-3.5 opacity-70 transition-transform duration-200 group-hover/cta:-translate-y-px group-hover/cta:translate-x-px" />
            </Link>
          </div>

          {/* ── Mobile menu toggle ── */}
          <button
            ref={mobileBtn}
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            className="-mr-2 flex h-10 w-10 items-center justify-center rounded-sm lg:hidden"
          >
            <span className="relative block h-3 w-5">
              <m.span
                className="absolute left-0 top-1/2 h-0.5 w-5 rounded-full bg-current"
                initial={false}
                animate={mobileOpen ? { y: 0, rotate: 45 } : { y: -3.5, rotate: 0 }}
                transition={{ duration: DURATION.base, ease: EASE_OUT }}
              />
              <m.span
                className="absolute left-0 top-1/2 h-0.5 w-5 rounded-full bg-current"
                initial={false}
                animate={mobileOpen ? { y: 0, rotate: -45 } : { y: 3.5, rotate: 0 }}
                transition={{ duration: DURATION.base, ease: EASE_OUT }}
              />
            </span>
          </button>
          </m.div>

          {/* ── Full-width Services panel (desktop) ── */}
          <AnimatePresence>
            {servicesOpen && (
              <m.div
                id="nav-services-menu"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: DURATION.base, ease: EASE_OUT }}
                onMouseEnter={cancelClose}
                onMouseLeave={scheduleClose}
                className={`absolute inset-x-0 top-full hidden border-b backdrop-blur-md lg:block ${panelSurface}`}
              >
                <div className="container-page grid grid-cols-4 gap-8 py-8">
                  {SERVICES.map((service) => (
                    <div key={service.slug} className="flex flex-col">
                      <Link
                        href={service.href}
                        onClick={() => setServicesOpen(false)}
                        className={`group/svc flex items-center justify-between gap-2 border-b pb-3 text-sm font-semibold transition-colors duration-200 ${divider}`}
                      >
                        <span>{service.title}</span>
                        <IconArrowUpRight
                          aria-hidden
                          className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover/svc:-translate-y-px group-hover/svc:translate-x-px ${
                            isDark ? "text-glow" : "text-primary-ink"
                          }`}
                        />
                      </Link>

                      <ul className="mt-3 flex flex-col gap-2">
                        {service.deliverables.map((d) => (
                          <li key={d.title}>
                            <Link
                              href={service.href}
                              onClick={() => setServicesOpen(false)}
                              className={`block text-sm transition-colors duration-200 ${mutedText}`}
                            >
                              {d.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </m.div>
      </header>

      {/* ── Desktop Services backdrop scrim ── */}
      <AnimatePresence>
        {servicesOpen && (
          <m.div
            data-site-header
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DURATION.base, ease: EASE_OUT }}
            onClick={() => setServicesOpen(false)}
            className="fixed inset-0 top-16 z-40 hidden bg-ink/40 lg:block"
          />
        )}
      </AnimatePresence>

      {/* ── Mobile full-screen drawer below sticky bar ── */}
      <AnimatePresence>
        {mobileOpen && (
          <m.div
            data-site-header
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: DURATION.base, ease: EASE_OUT }}
            className={`fixed inset-x-0 bottom-0 z-40 overflow-y-auto lg:hidden ${
              scrolled ? "top-16" : "top-18"
            } ${isDark ? "bg-ink text-white" : "bg-paper text-ink"}`}
          >
            <nav
              id="mobile-menu"
              aria-label="Mobile"
              data-lenis-prevent
              className="container-page flex min-h-full flex-col py-6"
            >
              {/* Services accordion */}
              <button
                type="button"
                onClick={() => setMobileServices((v) => !v)}
                aria-expanded={mobileServices}
                aria-controls="mobile-services"
                className={`flex w-full items-center justify-between border-b py-4 text-base font-medium ${divider}`}
              >
                Services
                <IconChevronDown
                  className={`h-4 w-4 opacity-60 transition-transform duration-200 ${
                    mobileServices ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                id="mobile-services"
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                  mobileServices ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden" inert={!mobileServices}>
                  <ul className={`flex flex-col gap-1 border-b py-3 ${divider}`}>
                    {SERVICES.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={s.href}
                          onClick={() => setMobileOpen(false)}
                          className={`block py-1.5 text-sm transition-colors duration-200 ${mutedText}`}
                        >
                          {s.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block border-b py-4 text-base font-medium ${divider}`}
                >
                  {link.label}
                </Link>
              ))}

              <div className="mt-auto flex flex-col gap-3 pt-8 pb-4">
                <Link
                  href={PRIMARY_CTA.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex h-11 items-center justify-center rounded-sm bg-primary text-sm font-semibold text-ink transition-opacity duration-200 hover:opacity-90"
                >
                  {PRIMARY_CTA.label}
                </Link>
                <a
                  href={`mailto:${SITE.email}`}
                  className={`link-underline mx-auto text-sm ${mutedText}`}
                >
                  {SITE.email}
                </a>
              </div>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
