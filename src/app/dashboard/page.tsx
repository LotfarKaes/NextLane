import Link from "next/link";
import { BrandLogo } from "@/components/layout/BrandLogo";

/**
 * Placeholder until Step 8 (dashboard shell). No marketing header on this route.
 */
export default function DashboardPlaceholderPage() {
  return (
    <main className="flex min-h-full flex-1 flex-col items-center justify-center gap-4 bg-bg px-6 py-20 text-center">
      <BrandLogo />
      <h1 className="text-2xl font-bold text-fg">Dashboard shell coming in Step 8</h1>
      <p className="max-w-md text-fg-secondary">
        This route intentionally has no marketing header or footer.
      </p>
      <Link href="/" className="btn btn-primary no-underline hover:no-underline">
        Back to home
      </Link>
    </main>
  );
}