"use client";

/**
 * Temporary Step 2 control — replaced by real theme toggle in Step 3.
 */
export function ThemePreviewToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="rounded-md border border-border bg-card px-3 py-1.5 text-sm font-medium text-fg-secondary shadow-sm transition hover:border-accent hover:text-accent-text"
    >
      Toggle light / dark (preview)
    </button>
  );
}