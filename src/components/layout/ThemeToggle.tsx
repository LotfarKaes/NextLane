"use client";

import { useTheme } from "@/components/providers/ThemeProvider";

function MoonIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

export function ThemeToggle() {
  const { toggleTheme } = useTheme();

  return (
    <button
      type="button"
      data-theme-toggle
      onClick={toggleTheme}
      className="theme-btn inline-flex h-[38px] w-[38px] items-center justify-center rounded-[10px] border border-border bg-card text-fg-secondary transition hover:border-accent hover:text-accent-text"
      aria-label="Toggle dark mode"
    >
      <span className="icon-moon">
        <MoonIcon />
      </span>
      <span className="icon-sun">
        <SunIcon />
      </span>
    </button>
  );
}