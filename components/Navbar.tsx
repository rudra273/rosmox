"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";

import {
  IconArrowRight,
  IconArrowUpRight,
  IconChevronDown,
  IconMoon,
  IconSun,
} from "@/components/icons";
import { useLenis } from "@/components/SmoothScroll";
import { useAppearance } from "@/components/ThemeProvider";
import Logo from "@/components/ui/Logo";
import { DURATION, EASE_OUT, SPRING } from "@/lib/motion";
import { PRODUCTS } from "@/lib/products";
import { SERVICES } from "@/lib/services";
import { NAV_CTA, NAV_LINKS, PRIMARY_CTA, SITE } from "@/lib/site";
import { INDUSTRY_PLAYBOOKS, SOLUTIONS } from "@/lib/solutions";

/* ──────────────────────────────────────────────────────────
   Navbar — sticky full-width bar anchored to the top edge:
     logo (left) · primary links (centre, desktop) · CTA / menu (right)

   · Theme-aware: reads data-theme of the section behind the bar
     and switches cleanly between dark and light surfaces.
   · Always sticky at the top of the viewport; opens taller (h-18 / 72px)
     at the top of the page and squeezes smoothly to h-16 (64px) on scroll
     using GPU translateY transforms only (no height reflow).
   · Scrollspy: active section/route gets a bottom hairline indicator.
   · Services, Products, and Solutions open compact floating popover
     windows beneath the bar (click, hover with close delay, or keyboard)
     that adapt to the active dark/light theme without dimming the page.
   ────────────────────────────────────────────────────────── */

type Theme = "dark" | "light";
type MenuKey = "services" | "products" | "solutions";

const MENU_TRIGGERS: { key: MenuKey; label: string }[] = [
  { key: "services", label: "Services" },
  { key: "products", label: "Products" },
  { key: "solutions", label: "Solutions" },
];

const CLOSE_DELAY = 160; // ms — hover-intent grace period
const SCROLL_THRESHOLD = 24; // px before the bar condenses
const SQUEEZE = 8; // px — 72px (h-18) at top → 64px (h-16) scrolled
const SQUEEZE_TRANSITION = { duration: DURATION.slow, ease: EASE_OUT } as const;

/* Active page appearance (set synchronously on <html class="dark" data-appearance>) */
function pageAppearance(): Theme {
  const root = document.documentElement;
  if (root.dataset.appearance === "light") return "light";
  if (root.dataset.appearance === "dark") return "dark";
  return root.classList.contains("dark") ? "dark" : "light";
}

/* Theme of the surface at (x, y), skipping header chrome */
function themeAt(x: number, y: number): Theme {
  for (const el of document.elementsFromPoint(x, y)) {
    if (el.closest("[data-site-header]")) continue;
    const t = el.closest<HTMLElement>("[data-theme]")?.dataset.theme;
    if (t === "light" || t === "dark") return t;
    if (t === "auto") return pageAppearance();
  }
  return pageAppearance();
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
      setTheme(themeAt(x, 28));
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
                  : pathname.startsWith("/case-studies")
                    ? "case-studies"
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
    const rootMo = new MutationObserver(schedule);
    rootMo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-appearance"],
    });
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      mo.disconnect();
      rootMo.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  return { theme, active, scrolled };
}

export default function Navbar() {
  const pathname = usePathname();
  const { theme, active, scrolled } = useSurface(pathname);
  const { appearance, toggleAppearance } = useAppearance();

  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<MenuKey | null>(null);

  const headerRef = useRef<HTMLElement>(null);
  const triggerRefs = useRef<Record<MenuKey, HTMLButtonElement | null>>({
    services: null,
    products: null,
    solutions: null,
  });
  const mobileBtn = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | null>(null);

  /* ── desktop dropdown menus: hover intent + keyboard + outside click ── */
  const cancelClose = useCallback(() => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = null;
  }, []);

  const scheduleClose = useCallback(() => {
    cancelClose();
    closeTimer.current = window.setTimeout(
      () => setOpenMenu(null),
      CLOSE_DELAY,
    );
  }, [cancelClose]);

  const closeMenu = useCallback(() => {
    cancelClose();
    setOpenMenu(null);
  }, [cancelClose]);

  useEffect(() => {
    if (!openMenu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        const trigger = triggerRefs.current[openMenu];
        setOpenMenu(null);
        trigger?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [openMenu]);

  useEffect(() => () => cancelClose(), [cancelClose]);

  /* ── close menus on route change; reset mobile accordion when closed ── */
  const [prevPath, setPrevPath] = useState(pathname);
  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setMobileOpen(false);
    setOpenMenu(null);
  }
  if (!mobileOpen && mobileSection !== null) setMobileSection(null);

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
  const isTransparent = !scrolled && !mobileOpen;

  const barSurface = isTransparent
    ? "border-transparent bg-transparent"
    : isDark
      ? mobileOpen
        ? "border-white/10 bg-ink/95 backdrop-blur-md"
        : "border-white/10 bg-ink/90 backdrop-blur-md"
      : mobileOpen
        ? "border-ink/10 bg-paper/95 backdrop-blur-md"
        : "border-ink/10 bg-paper/90 backdrop-blur-md";

  const popoverSurface = isDark
    ? "border-white/12 bg-surface/95 text-white shadow-2xl shadow-black/50"
    : "border-ink/10 bg-paper/95 text-ink shadow-xl shadow-ink/10";

  const tileHover = isDark ? "hover:bg-white/[0.06]" : "hover:bg-paper-2";
  const divider = isDark ? "border-white/10" : "border-ink/10";
  const accentText = isDark ? "text-glow" : "text-primary-ink";
  const mutedText = isDark
    ? "text-white/60 hover:text-white"
    : "text-ink/60 hover:text-ink";
  const subtleText = isDark ? "text-white/50" : "text-ink/50";
  const itemTitleText = isDark
    ? "text-white/90 group-hover/item:text-white"
    : "text-ink/90 group-hover/item:text-ink";
  const subtleHoverText = isDark
    ? "text-white/55 group-hover/item:text-white/80"
    : "text-ink/55 group-hover/item:text-ink/80";

  const navItemClass = (isActive: boolean) =>
    [
      "relative flex h-16 items-center gap-1 whitespace-nowrap px-3.5 text-sm font-medium transition-colors duration-200",
      isDark
        ? isActive
          ? "text-white"
          : isTransparent
            ? "text-white/80 hover:text-white"
            : "text-white/65 hover:text-white"
        : isActive
          ? "text-ink"
          : isTransparent
            ? "text-ink/80 hover:text-ink"
            : "text-ink/65 hover:text-ink",
    ].join(" ");

  const isMenuActive = (key: MenuKey) =>
    openMenu === key || (openMenu === null && active === key);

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

  const toggleMobileSection = (key: MenuKey) => {
    setMobileSection((prev) => (prev === key ? null : key));
  };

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
          className={`pointer-events-auto relative flex h-14 w-full items-center transition-colors duration-300 lg:h-18 ${
            isDark ? "text-white" : "text-ink"
          }`}
        >
          {/* Surface + bottom hairline kept as a sibling of the dropdown panel so backdrop-blur never nests */}
          <div
            aria-hidden
            className={`pointer-events-none absolute inset-0 -z-10 border-b transition-colors duration-300 ${barSurface}`}
          />

          <m.div
            initial={false}
            animate={{ y: scrolled ? SQUEEZE / 2 : 0 }}
            transition={SQUEEZE_TRANSITION}
            className="container-page flex h-12 items-center justify-between lg:grid lg:h-16 lg:grid-cols-[1fr_auto_1fr]"
          >
            {/* ── Logo ── */}
            <Link
              href="/"
              aria-label={`${SITE.name} home`}
              onClick={() => {
                setMobileOpen(false);
                closeMenu();
              }}
              className="inline-flex items-center justify-self-start rounded-sm py-1"
            >
              <Logo tone={theme} className="h-3.5 sm:h-4 lg:h-5" />
            </Link>

            {/* ── Primary navigation (desktop) ── */}
            <nav
              aria-label="Primary"
              className="hidden justify-self-center lg:block"
            >
              <ul className="flex h-16 items-center gap-1">
                {MENU_TRIGGERS.map(({ key, label }) => {
                  const isOpen = openMenu === key;
                  const isActive = isMenuActive(key);
                  return (
                    <li
                      key={key}
                      onMouseEnter={() => {
                        cancelClose();
                        setOpenMenu(key);
                      }}
                      onMouseLeave={scheduleClose}
                    >
                      <button
                        ref={(el) => {
                          triggerRefs.current[key] = el;
                        }}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`nav-${key}-menu`}
                        onClick={() =>
                          setOpenMenu((prev) => (prev === key ? null : key))
                        }
                        className={navItemClass(isActive)}
                      >
                        {label}
                        <IconChevronDown
                          className={`h-3.5 w-3.5 opacity-60 transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                        {isActive && activeBar}
                      </button>
                    </li>
                  );
                })}

                {NAV_LINKS.map((link) => {
                  const id = link.href.split("#")[1] ?? link.href.slice(1);
                  const isActive = openMenu === null && active === id;
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onMouseEnter={closeMenu}
                        onFocus={closeMenu}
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
            <div className="hidden justify-self-end lg:flex lg:items-center lg:gap-2">
              <button
                type="button"
                onClick={toggleAppearance}
                aria-label={
                  appearance === "dark"
                    ? "Switch to light mode"
                    : "Switch to dark mode"
                }
                title={appearance === "dark" ? "Light mode" : "Dark mode"}
                className={`inline-flex h-9 w-9 items-center justify-center rounded-sm transition-colors duration-200 ${
                  isDark
                    ? "text-white/80 hover:bg-white/10 hover:text-white"
                    : "text-ink/80 hover:bg-ink/[0.06] hover:text-ink"
                }`}
              >
                <IconSun className="hidden h-4 w-4 dark:block" />
                <IconMoon className="h-4 w-4 dark:hidden" />
              </button>

              <Link
                href={NAV_CTA.href}
                aria-current={active === "contact" ? "true" : undefined}
                onMouseEnter={closeMenu}
                onFocus={closeMenu}
                onClick={closeMenu}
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

            {/* ── Mobile actions: theme toggle + menu toggle ── */}
            <div className="-mr-2 flex items-center gap-0.5 lg:hidden">
              <button
                type="button"
                onClick={toggleAppearance}
                aria-label={
                  appearance === "dark"
                    ? "Switch to light mode"
                    : "Switch to dark mode"
                }
                className={`flex h-10 w-10 touch-manipulation items-center justify-center rounded-sm transition-colors duration-200 active:scale-95 ${
                  isDark
                    ? "text-white/85 active:bg-white/10"
                    : "text-ink/85 active:bg-ink/[0.06]"
                }`}
              >
                <IconSun className="hidden h-[18px] w-[18px] dark:block" />
                <IconMoon className="h-[18px] w-[18px] dark:hidden" />
              </button>

              <button
                ref={mobileBtn}
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                className="flex h-10 w-10 items-center justify-center rounded-sm"
              >
                <span className="relative block h-3 w-5">
                  <m.span
                    className="absolute left-0 top-1/2 h-0.5 w-5 rounded-full bg-current"
                    initial={false}
                    animate={
                      mobileOpen ? { y: 0, rotate: 45 } : { y: -3.5, rotate: 0 }
                    }
                    transition={{ duration: DURATION.base, ease: EASE_OUT }}
                  />
                  <m.span
                    className="absolute left-0 top-1/2 h-0.5 w-5 rounded-full bg-current"
                    initial={false}
                    animate={
                      mobileOpen ? { y: 0, rotate: -45 } : { y: 3.5, rotate: 0 }
                    }
                    transition={{ duration: DURATION.base, ease: EASE_OUT }}
                  />
                </span>
              </button>
            </div>
          </m.div>

          {/* ── Compact floating popover windows (desktop) ── */}
          <AnimatePresence>
            {openMenu && (
              <m.div
                key="nav-popover"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: DURATION.fast, ease: EASE_OUT }}
                className="pointer-events-none absolute inset-x-0 top-full hidden justify-center px-6 lg:flex"
              >
                <div
                  onMouseEnter={cancelClose}
                  onMouseLeave={scheduleClose}
                  className={`pointer-events-auto w-full pt-2 ${
                    openMenu === "products" ? "max-w-xl" : "max-w-2xl"
                  }`}
                >
                  <div
                    id={`nav-${openMenu}-menu`}
                    className={`overflow-hidden rounded-lg border backdrop-blur-xl transition-colors duration-300 ${popoverSurface}`}
                  >
                    <m.div
                      key={openMenu}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: DURATION.fast, ease: EASE_OUT }}
                    >
                      {openMenu === "services" && (
                        <div className="grid grid-cols-2 gap-2 p-4">
                          {SERVICES.map((service) => (
                            <div
                              key={service.slug}
                              className="flex flex-col rounded-md p-3"
                            >
                              <Link
                                href={service.href}
                                onClick={closeMenu}
                                className={`group/svc flex items-center justify-between gap-2 border-b pb-2.5 text-sm font-semibold transition-colors duration-200 ${divider}`}
                              >
                                <span>{service.title}</span>
                                <IconArrowUpRight
                                  aria-hidden
                                  className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover/svc:-translate-y-px group-hover/svc:translate-x-px ${accentText}`}
                                />
                              </Link>

                              <ul className="mt-2.5 flex flex-col gap-1">
                                {service.deliverables.map((d) => (
                                  <li key={d.title}>
                                    <Link
                                      href={service.href}
                                      onClick={closeMenu}
                                      className={`-mx-2 block rounded-sm px-2 py-1 text-sm leading-snug transition-colors duration-150 ${mutedText} ${tileHover}`}
                                    >
                                      {d.title}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      )}

                      {openMenu === "products" && (
                        <div className="grid grid-cols-2 gap-1.5 p-3">
                          {PRODUCTS.map((product) => (
                            <Link
                              key={product.slug}
                              href={`/products/${product.slug}`}
                              onClick={closeMenu}
                              className={`group/item flex flex-col rounded-md p-4 transition-colors duration-150 ${tileHover}`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span
                                  className={`text-sm font-semibold transition-colors duration-200 ${itemTitleText}`}
                                >
                                  {product.name}
                                </span>
                                <IconArrowUpRight
                                  aria-hidden
                                  className={`h-3.5 w-3.5 shrink-0 opacity-75 transition-transform duration-200 group-hover/item:-translate-y-px group-hover/item:translate-x-px group-hover/item:opacity-100 ${accentText}`}
                                />
                              </div>
                              <p
                                className={`mt-1.5 text-sm leading-snug transition-colors duration-200 ${subtleHoverText}`}
                              >
                                {product.tagline}
                              </p>
                            </Link>
                          ))}
                        </div>
                      )}

                      {openMenu === "solutions" && (
                        <div className="grid grid-cols-12 gap-4 p-4">
                          {/* Left: Industries we serve */}
                          <div className="col-span-7 flex flex-col">
                            <Link
                              href="/solutions#by-industry"
                              onClick={closeMenu}
                              className={`group/hdr mx-2.5 flex items-center justify-between gap-2 border-b pb-2.5 text-sm font-semibold transition-colors duration-200 ${divider}`}
                            >
                              <span>Industries</span>
                              <IconArrowUpRight
                                aria-hidden
                                className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover/hdr:-translate-y-px group-hover/hdr:translate-x-px ${accentText}`}
                              />
                            </Link>

                            <ul className="mt-2 flex flex-col gap-0.5">
                              {INDUSTRY_PLAYBOOKS.map((item) => (
                                <li key={item.slug}>
                                  <Link
                                    href={`/solutions#${item.slug}`}
                                    onClick={closeMenu}
                                    className={`group/item block rounded-md px-2.5 py-2 transition-colors duration-150 ${tileHover}`}
                                  >
                                    <span
                                      className={`block text-sm font-medium leading-snug transition-colors duration-200 ${itemTitleText}`}
                                    >
                                      {item.industry}
                                    </span>
                                    <span
                                      className={`mt-0.5 block text-xs leading-snug transition-colors duration-200 ${subtleHoverText}`}
                                    >
                                      {item.navSummary}
                                    </span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Right: Core Business Solutions + overview link */}
                          <div
                            className={`col-span-5 flex flex-col border-l pl-4 ${divider}`}
                          >
                            <Link
                              href="/solutions"
                              onClick={closeMenu}
                              className={`group/hdr mx-2.5 flex items-center justify-between gap-2 border-b pb-2.5 text-sm font-semibold transition-colors duration-200 ${divider}`}
                            >
                              <span>Business Solutions</span>
                              <IconArrowUpRight
                                aria-hidden
                                className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover/hdr:-translate-y-px group-hover/hdr:translate-x-px ${accentText}`}
                              />
                            </Link>

                            <ul className="mt-2 flex flex-col gap-0.5">
                              {SOLUTIONS.map((solution) => (
                                <li key={solution.slug}>
                                  <Link
                                    href={`/solutions#${solution.slug}`}
                                    onClick={closeMenu}
                                    className={`block rounded-md px-2.5 py-2 text-sm leading-snug transition-colors duration-150 ${mutedText} ${tileHover}`}
                                  >
                                    {solution.title}
                                  </Link>
                                </li>
                              ))}
                            </ul>

                            <Link
                              href="/solutions"
                              onClick={closeMenu}
                              className={`group/all mt-auto inline-flex items-center gap-1.5 px-2.5 pt-3 pb-1 text-sm font-medium transition-colors duration-200 ${accentText}`}
                            >
                              <span>Explore all solutions</span>
                              <IconArrowRight
                                aria-hidden
                                className="h-3.5 w-3.5 transition-transform duration-200 group-hover/all:translate-x-0.5"
                              />
                            </Link>
                          </div>
                        </div>
                      )}
                    </m.div>
                  </div>
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </m.div>
      </header>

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
              scrolled ? "top-12" : "top-14"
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
                onClick={() => toggleMobileSection("services")}
                aria-expanded={mobileSection === "services"}
                aria-controls="mobile-services"
                className={`flex w-full items-center justify-between border-b py-4 text-base font-medium ${divider}`}
              >
                Services
                <IconChevronDown
                  className={`h-4 w-4 opacity-60 transition-transform duration-200 ${
                    mobileSection === "services" ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                id="mobile-services"
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                  mobileSection === "services"
                    ? "grid-rows-[1fr]"
                    : "grid-rows-[0fr]"
                }`}
              >
                <div
                  className="overflow-hidden"
                  inert={mobileSection !== "services"}
                >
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

              {/* Products accordion */}
              <button
                type="button"
                onClick={() => toggleMobileSection("products")}
                aria-expanded={mobileSection === "products"}
                aria-controls="mobile-products"
                className={`flex w-full items-center justify-between border-b py-4 text-base font-medium ${divider}`}
              >
                Products
                <IconChevronDown
                  className={`h-4 w-4 opacity-60 transition-transform duration-200 ${
                    mobileSection === "products" ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                id="mobile-products"
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                  mobileSection === "products"
                    ? "grid-rows-[1fr]"
                    : "grid-rows-[0fr]"
                }`}
              >
                <div
                  className="overflow-hidden"
                  inert={mobileSection !== "products"}
                >
                  <ul className={`flex flex-col gap-2 border-b py-3 ${divider}`}>
                    {PRODUCTS.map((product) => (
                      <li key={product.slug}>
                        <Link
                          href={`/products/${product.slug}`}
                          onClick={() => setMobileOpen(false)}
                          className="group/item block py-1"
                        >
                          <span className="block text-sm font-medium">
                            {product.name}
                          </span>
                          <span
                            className={`mt-0.5 block text-xs leading-relaxed ${subtleText}`}
                          >
                            {product.tagline}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Solutions accordion */}
              <button
                type="button"
                onClick={() => toggleMobileSection("solutions")}
                aria-expanded={mobileSection === "solutions"}
                aria-controls="mobile-solutions"
                className={`flex w-full items-center justify-between border-b py-4 text-base font-medium ${divider}`}
              >
                Solutions
                <IconChevronDown
                  className={`h-4 w-4 opacity-60 transition-transform duration-200 ${
                    mobileSection === "solutions" ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                id="mobile-solutions"
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                  mobileSection === "solutions"
                    ? "grid-rows-[1fr]"
                    : "grid-rows-[0fr]"
                }`}
              >
                <div
                  className="overflow-hidden"
                  inert={mobileSection !== "solutions"}
                >
                  <div className={`border-b py-3 ${divider}`}>
                    <p className={`py-1 text-xs font-semibold ${subtleText}`}>
                      Industries
                    </p>
                    <ul className="mt-1 flex flex-col gap-1">
                      {INDUSTRY_PLAYBOOKS.map((item) => (
                        <li key={item.slug}>
                          <Link
                            href={`/solutions#${item.slug}`}
                            onClick={() => setMobileOpen(false)}
                            className={`block py-1.5 text-sm transition-colors duration-200 ${mutedText}`}
                          >
                            {item.industry}
                          </Link>
                        </li>
                      ))}
                    </ul>

                    <p
                      className={`mt-4 py-1 text-xs font-semibold ${subtleText}`}
                    >
                      Business Solutions
                    </p>
                    <ul className="mt-1 flex flex-col gap-1">
                      {SOLUTIONS.map((solution) => (
                        <li key={solution.slug}>
                          <Link
                            href={`/solutions#${solution.slug}`}
                            onClick={() => setMobileOpen(false)}
                            className={`block py-1.5 text-sm transition-colors duration-200 ${mutedText}`}
                          >
                            {solution.title}
                          </Link>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href="/solutions"
                      onClick={() => setMobileOpen(false)}
                      className={`mt-3 inline-flex items-center gap-1.5 py-1.5 text-sm font-medium ${accentText}`}
                    >
                      <span>Explore all solutions</span>
                      <IconArrowRight aria-hidden className="h-3.5 w-3.5" />
                    </Link>
                  </div>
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
                  className={`flex h-11 items-center justify-center rounded-sm text-sm font-semibold transition-colors duration-200 ${
                    isDark
                      ? "bg-white text-ink hover:bg-white/90"
                      : "bg-ink text-white hover:bg-ink/90"
                  }`}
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
