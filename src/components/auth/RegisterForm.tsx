"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { GoogleSignInButton } from "@/components/auth/GoogleSignInButton";
import { useAuth } from "@/components/providers/AuthProvider";

export function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { register, loginWithGoogle, user, hydrated } = useAuth();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rePassword, setRePassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const next = searchParams.get("next") || "/dashboard/setup";

  useEffect(() => {
    if (hydrated && user) router.replace(next);
  }, [hydrated, user, router, next]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (password !== rePassword) {
      setError("Passwords do not match.");
      return;
    }

    setBusy(true);
    const result = await register(fullName, email, password);
    setBusy(false);
    if (!result.ok) {
      setError(result.error ?? "Registration failed.");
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
      <h1>Create your account</h1>
      <p className="auth-lede">Register to unlock the full dashboard demo.</p>

      <GoogleSignInButton onClick={onGoogle} disabled={busy} label="Sign up with Google" />

      <p className="auth-divider">or</p>

      <form onSubmit={onSubmit}>
        {error ? <p className="auth-error" role="alert">{error}</p> : null}

        <div className="auth-field">
          <label htmlFor="reg-name">Full name</label>
          <input
            id="reg-name"
            type="text"
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Alex Rivera"
            required
            minLength={2}
          />
        </div>

        <div className="auth-field">
          <label htmlFor="reg-email">Email</label>
          <input
            id="reg-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            required
          />
        </div>

        <div className="auth-field">
          <label htmlFor="reg-password">Password</label>
          <input
            id="reg-password"
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 6 characters"
            required
            minLength={6}
          />
        </div>

        <div className="auth-field">
          <label htmlFor="reg-repassword">Repeat password</label>
          <input
            id="reg-repassword"
            type="password"
            autoComplete="new-password"
            value={rePassword}
            onChange={(e) => setRePassword(e.target.value)}
            placeholder="Same password again"
            required
            minLength={6}
          />
        </div>

        <button type="submit" className="btn btn-primary auth-submit" disabled={busy}>
          {busy ? "Creating account…" : "Create account"}
        </button>
      </form>

      <p className="auth-footer-link">
        Already have an account? <Link href={`/login${next !== "/dashboard/setup" ? `?next=${encodeURIComponent(next)}` : ""}`}>Log in</Link>
      </p>

      <p className="auth-demo-note">
        Frontend demo: accounts and passwords are saved only in this browser. Google sign-in is simulated with one
        click — no real OAuth yet.
      </p>
    </>
  );
}