import "@/styles/auth.css";
import { AuthBrandPanel } from "@/components/auth/AuthBrandPanel";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="auth-page">
      <AuthBrandPanel />
      <div className="auth-panel-form-wrap" style={{ position: "relative" }}>
        <div className="auth-topbar" style={{ maxWidth: 440, margin: "0 auto", padding: "20px 24px 0", width: "100%" }}>
          <span />
          <ThemeToggle />
        </div>
        <main className="auth-panel-form">{children}</main>
      </div>
    </div>
  );
}