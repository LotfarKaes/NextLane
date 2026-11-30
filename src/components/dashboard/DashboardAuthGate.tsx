"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useAuth } from "@/components/providers/AuthProvider";

export function DashboardAuthGate({ children }: { children: ReactNode }) {
  const { user, hydrated } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (!hydrated) return;
    if (user) return;
    const qs = searchParams.toString();
    const next = `${pathname}${qs ? `?${qs}` : ""}`;
    router.replace(`/login?next=${encodeURIComponent(next)}`);
  }, [hydrated, user, router, pathname, searchParams]);

  if (!hydrated) {
    return (
      <div className="auth-gate-loading" role="status" aria-live="polite">
        <div className="auth-gate-spinner" />
        <span>Loading…</span>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="auth-gate-loading" role="status" aria-live="polite">
        <div className="auth-gate-spinner" />
        <span>Redirecting to log in…</span>
      </div>
    );
  }

  return children;
}