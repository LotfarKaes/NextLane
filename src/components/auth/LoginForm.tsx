"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { GoogleSignInButton } from "@/components/auth/GoogleSignInButton";
import { useAuth } from "@/components/providers/AuthProvider";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, loginWithGoogle, user, hydrated } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const next = searchParams.get("next") || "/dashboard/setup";

  useEffect(() => {
    if (hydrated && user) router.replace(next);
  }, [hydrated, user, router, next]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const result = await login(email, password);
    setBusy(false);
    if (!result.ok) {
      setError(result.error ?? "Login failed.");
      return;
    }
    router.replace(next);
  }

  async function onGoogle() {
    setError("");
    setBusy(true);
    const result = await loginWithGoogle();
    setBusy(false);
    if (!result.ok) {
      setError(result.error ?? "Google sign-in failed.");
      return;
    }
    router.replace(next);
  }

  return (
    <>
      <h1>Welcome back</h1>
      <p className="auth-lede">Log in to continue to your dashboard.</p>

      <GoogleSignInButton onClick={onGoogle} disabled={busy} />

      <p className="auth-divider">or</p>

      <form onSubmit={onSubmit}>
        {error ? <p className="auth-error" role="alert">{error}</p> : null}

        <div className="auth-field">
          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            required
          />
        </div>

        <div className="auth-field">
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
            minLength={6}
          />
        </div>

        <button type="submit" className="btn btn-primary auth-submit" disabled={busy}>
          {busy ? "Signing in…" : "Log in"}
        </button>
      </form>

      <p className="auth-footer-link">
        No account yet? <Link href={`/register${next !== "/dashboard/setup" ? `?next=${encodeURIComponent(next)}` : ""}`}>Create one</Link>
      </p>

      <p className="auth-demo-note">
        Frontend demo: accounts and passwords are saved only in this browser. Google sign-in is simulated with one
        click — no real OAuth yet.
      </p>
    </>
  );
}