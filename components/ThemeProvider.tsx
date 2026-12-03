"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { APPEARANCE_STORAGE_KEY, type Appearance } from "@/lib/theme";

/* ──────────────────────────────────────────────────────────
   ThemeProvider — Light / Dark page appearance state.

   · Reads `html[data-appearance]` initialized synchronously
     before first paint by `APPEARANCE_INIT_SCRIPT` in
     `app/layout.tsx` (zero FOUC).
   · Follows system `prefers-color-scheme` until the user
     explicitly toggles, then persists in `localStorage`.
   · Visual surfaces use Tailwind's `dark:` variant driven by
     `[data-appearance="dark"]`, so server components (Hero)
     paint the right theme on first paint with zero hydration
     delay.
   ────────────────────────────────────────────────────────── */

export type { Appearance };

interface ThemeContextValue {
  appearance: Appearance;
  setAppearance: (next: Appearance) => void;
  toggleAppearance: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  appearance: "dark",
  setAppearance: () => {},
  toggleAppearance: () => {},
});

function applyAppearance(next: Appearance) {
  const root = document.documentElement;
  root.classList.toggle("dark", next === "dark");
  root.dataset.appearance = next;
  root.style.colorScheme = next;
}

function readDomAppearance(): Appearance {
  if (typeof document === "undefined") return "dark";
  const root = document.documentElement;
  if (root.dataset.appearance === "light") return "light";
  if (root.dataset.appearance === "dark") return "dark";
  return root.classList.contains("dark") ? "dark" : "light";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [appearance, setAppearanceState] = useState<Appearance>("dark");

  useEffect(() => {
    const syncFromDom = () => {
      const current = readDomAppearance();
      setAppearanceState(current);
    };
    syncFromDom();

    // Follow OS appearance changes when user hasn't stored a manual choice
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onMediaChange = (e: MediaQueryListEvent) => {
      try {
        const stored = window.localStorage.getItem(APPEARANCE_STORAGE_KEY);
        if (stored === "light" || stored === "dark") return;
      } catch {
        // ignore storage restrictions
      }
      const next: Appearance = e.matches ? "dark" : "light";
      applyAppearance(next);
      setAppearanceState(next);
    };

    // Sync across browser tabs
    const onStorage = (e: StorageEvent) => {
      if (e.key !== APPEARANCE_STORAGE_KEY) return;
      if (e.newValue === "light" || e.newValue === "dark") {
        applyAppearance(e.newValue);
        setAppearanceState(e.newValue);
      }
    };

    mq.addEventListener("change", onMediaChange);
    window.addEventListener("storage", onStorage);
    return () => {
      mq.removeEventListener("change", onMediaChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const setAppearance = useCallback((next: Appearance) => {
    applyAppearance(next);
    setAppearanceState(next);
    try {
      window.localStorage.setItem(APPEARANCE_STORAGE_KEY, next);
    } catch {
      // ignore private browsing / quota errors
    }
  }, []);

  const toggleAppearance = useCallback(() => {
    const current = readDomAppearance();
    setAppearance(current === "dark" ? "light" : "dark");
  }, [setAppearance]);

  return (
    <ThemeContext.Provider
      value={{ appearance, setAppearance, toggleAppearance }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useAppearance() {
  return useContext(ThemeContext);
}
