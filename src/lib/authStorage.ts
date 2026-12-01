import type { AuthUser, StoredUser } from "@/types/auth";

const USERS_KEY = "ll_auth_users_v1";
const SESSION_KEY = "ll_auth_session_v1";

function readUsers(): StoredUser[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as StoredUser[];
  } catch {
    return [];
  }
}

function writeUsers(users: StoredUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

/** Stable string for `useSyncExternalStore` — must not parse to a new object each call. */
export function readSessionSnapshot(): string {
  if (typeof window === "undefined") return "";
  return localStorage.getItem(SESSION_KEY) ?? "";
}

export function readSession(): AuthUser | null {
  const raw = readSessionSnapshot();
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export function writeSession(user: AuthUser | null) {
  if (user) localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  else localStorage.removeItem(SESSION_KEY);
}

export function findUserByEmail(email: string): StoredUser | undefined {
  return readUsers().find((u) => u.email.toLowerCase() === email.toLowerCase());
}

export function registerUser(input: {
  email: string;
  fullName: string;
  password: string;
  provider?: StoredUser["provider"];
}): { ok: true } | { ok: false; error: string } {
  const email = input.email.trim().toLowerCase();
  if (!email.includes("@")) return { ok: false, error: "Enter a valid email address." };
  if (input.fullName.trim().length < 2) return { ok: false, error: "Full name must be at least 2 characters." };
  if (input.password.length < 6) return { ok: false, error: "Password must be at least 6 characters." };
  if (findUserByEmail(email)) return { ok: false, error: "An account with this email already exists." };

  const users = readUsers();
  users.push({
    email,
    fullName: input.fullName.trim(),
    password: input.password,
    provider: input.provider ?? "email",
  });
  writeUsers(users);
  return { ok: true };
}

export function validateLogin(email: string, password: string): { ok: true; user: StoredUser } | { ok: false; error: string } {
  const user = findUserByEmail(email);
  if (!user) return { ok: false, error: "No account found for this email." };
  if (user.password !== password) return { ok: false, error: "Incorrect password." };
  return { ok: true, user };
}

export function toAuthUser(user: StoredUser): AuthUser {
  return { email: user.email, fullName: user.fullName, provider: user.provider };
}