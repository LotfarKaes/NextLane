"use client";

import { useSyncExternalStore } from "react";

/** Avoid server/client year mismatch during static prerender. */
export function FooterYear() {
  const year = useSyncExternalStore(
    () => () => {},
    () => String(new Date().getFullYear()),
    () => "\u00A0",
  );

  return <>{year}</>;
}