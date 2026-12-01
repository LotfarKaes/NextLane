import Link from "next/link";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { FooterYear } from "@/components/layout/FooterYear";

export function AuthBrandPanel() {
  return (
    <aside className="auth-panel-brand">
      <Link href="/" className="no-underline hover:no-underline">
        <BrandLogo />
      </Link>
      <div>
        <h2>Know where your first customers live.</h2>
        <p>
          Sign in to open your channel map, 30-day plan, and outreach lists. Demo data stays in your browser until
          you connect a real backend.
        </p>
      </div>
      <p style={{ fontSize: "0.8rem", color: "var(--muted)" }}>
        © <FooterYear /> NextLane
      </p>
    </aside>
  );
}