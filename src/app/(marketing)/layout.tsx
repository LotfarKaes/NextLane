import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { MarketingJsonLd } from "@/components/marketing/JsonLd";
import { rootPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = rootPageMetadata();

/**
 * Landing pages: shared header + footer (Step 3).
 * Dashboard routes live outside this group (Step 8).
 */
export default function MarketingLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <MarketingJsonLd />
      <SiteHeader />
      <div className="flex flex-1 flex-col">{children}</div>
      <SiteFooter />
    </>
  );
}