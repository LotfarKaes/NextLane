"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { marketingNavLinks } from "@/config/navigation";

function MenuIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden
    >
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      id="siteNav"
      className={`sticky top-0 z-50 border-b transition-[border-color,background] duration-200 ${
        scrolled
          ? "border-border bg-bg/95 backdrop-blur-[10px]"
          : "border-transparent bg-bg/82 backdrop-blur-[10px]"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1120px] items-center gap-7 px-6">
        <BrandLogo />

        <nav
          className="ml-2 hidden items-center gap-[22px] md:flex"
          aria-label="Main"
        >
          {marketingNavLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-fg-secondary no-underline hover:text-fg"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2.5">
          <ThemeToggle />
          <Link href="/dashboard" className="btn btn-primary hidden sm:inline-flex">
            Open Dashboard
          </Link>
          <button
            type="button"
            id="navBurger"
            className="nav-burger inline-flex h-[38px] w-[38px] items-center justify-center rounded-[10px] border border-border bg-card text-fg-secondary md:hidden"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
          >
            <MenuIcon />
          </button>
        </div>
      </div>

      <MobileMenu open={mobileOpen} onNavigate={() => setMobileOpen(false)} />
    </header>
  );
}

function MobileMenu({
  open,
  onNavigate,
}: {
  open: boolean;
  onNavigate: () => void;
}) {
  return (
    <div
      id="mobileMenu"
      className={`border-t border-border bg-bg px-6 py-3 pb-[18px] md:hidden ${open ? "block" : "hidden"}`}
    >
      {marketingNavLinks.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          onClick={onNavigate}
          className="block border-b border-border py-2.5 text-sm font-semibold text-fg-secondary no-underline"
        >
          {item.label}
        </Link>
      ))}
      <Link
        href="/dashboard"
        onClick={onNavigate}
        className="block py-2.5 text-sm font-semibold text-accent-text no-underline"
      >
        Open Dashboard ↗
      </Link>
    </div>
  );
}