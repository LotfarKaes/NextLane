import { Suspense } from "react";
import type { Metadata } from "next";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Create account",
  robots: { index: false },
};

export default function RegisterPage() {
  return (
    <Suspense fallback={<p className="auth-lede">Loading…</p>}>
      <RegisterForm />
    </Suspense>
  );
}