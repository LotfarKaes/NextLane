"use client";

import { useEffect, useState } from "react";

/** Year renders after mount so static prerender stays valid. */
export function FooterYear() {
  const [year, setYear] = useState<string>("");

  useEffect(() => {
    setYear(String(new Date().getFullYear()));
  }, []);

  return <>{year || "\u00A0"}</>;
}