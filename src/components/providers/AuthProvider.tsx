"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  findUserByEmail,
  readSession,
  registerUser,
  toAuthUser,
  validateLogin,
  writeSession,
} from "@/lib/authStorage";
import type { AuthUser } from "@/types/auth";

type AuthContextValue = {
  user: AuthUser | null;
  hydrated: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  register: (
    fullName: string,
    email: string,
    password: string,
  ) => Promise<{ ok: boolean; error?: string }>;
  loginWithGoogle: () => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setUser(readSession());
    setHydrated(true);
  }, []);

  const persist = useCallback((next: AuthUser | null) => {
    writeSession(next);
    setUser(next);
  }, []);

  const login = useCallback(
    async (email: string, password: string) => {
      const result = validateLogin(email, password);
      if (!result.ok) return { ok: false, error: result.error };
      persist(toAuthUser(result.user));
      return { ok: true };
    },
    [persist],
  );

  const register = useCallback(
    async (fullName: string, email: string, password: string) => {
      const created = registerUser({ email, fullName, password, provider: "email" });
      if (!created.ok) return { ok: false, error: created.error };
      const stored = validateLogin(email, password);
      if (stored.ok) persist(toAuthUser(stored.user));
      return { ok: true };
    },
    [persist],
  );

  const loginWithGoogle = useCallback(async () => {
    const demoEmail = "you@gmail.com";
    const demoName = "Google User";
    const existing = findUserByEmail(demoEmail);
    if (existing) {
      persist(toAuthUser(existing));
      return { ok: true };
    }
    const created = registerUser({
      email: demoEmail,
      fullName: demoName,
      password: "__google_demo__",
      provider: "google",
    });
    if (!created.ok) return { ok: false, error: created.error };
    persist({ email: demoEmail, fullName: demoName, provider: "google" });
    return { ok: true };
  }, [persist]);

  const logout = useCallback(() => {
    persist(null);
  }, [persist]);

  const value = useMemo(
    () => ({ user, hydrated, login, register, loginWithGoogle, logout }),
    [user, hydrated, login, register, loginWithGoogle, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}