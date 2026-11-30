import { Suspense } from "react";
import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Log in",
  robots: { index: false },
};

export default function LoginPage() {
  return (
    <Suspense fallback={<p className="auth-lede">Loading…</p>}>
      <LoginForm />
    </Suspense>
  );
}