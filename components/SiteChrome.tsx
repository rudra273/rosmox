"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Logo from "@/components/ui/Logo";

export default function SiteChrome({ children }: { children: ReactNode }) {
  const isFeedback = usePathname() === "/feedback";

  if (isFeedback) {
    return (
      <div
        className="flex min-h-svh flex-col scheme-light"
        style={{ background: 'var(--color-paper) url("/backgrounds/sculpted-x.webp") 80% center / cover no-repeat' }}
      >
        <header className="border-b border-ink/10">
          <div className="container-page">
            <div className="mx-auto flex h-14 max-w-5xl items-center">
              <Link href="/" aria-label="ROSMOX home" className="rounded-sm py-2">
                <Logo tone="light" className="h-3.5 sm:h-4" />
              </Link>
            </div>
          </div>
        </header>
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">{children}</main>
      <Footer />
    </>
  );
}
