"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { isDashboardRoute } from "@/config/dashboard";

/** `/dashboard` → `/dashboard/setup`, or legacy hash `#/audit` → `/dashboard/audit`. */
export function DashboardIndexRedirect() {
  const router = useRouter();

  useEffect(() => {
    const hash = window.location.hash.replace(/^#\/?/, "");
    if (hash && isDashboardRoute(hash)) {
      router.replace(`/dashboard/${hash}`);
      return;
    }
    router.replace("/dashboard/setup");
  }, [router]);

  return (
    <div className="screen-head">
      <p className="lede">Opening dashboard…</p>
    </div>
  );
}