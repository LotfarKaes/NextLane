export type AuthProviderId = "email" | "google";

export interface StoredUser {
  email: string;
  fullName: string;
  /** Demo only — stored in localStorage, never sent to a server */
  password: string;
  provider: AuthProviderId;
}

export interface AuthUser {
  email: string;
  fullName: string;
  provider: AuthProviderId;
}