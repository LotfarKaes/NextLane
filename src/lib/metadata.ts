import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

/** Absolute URL for Open Graph assets (metadataBase is set on root layout). */
export function absoluteUrl(path = ""): string {
  const base = siteConfig.url.replace(/\/$/, "");
  const p = path.startsWith("/") ? path : `/${path}`;
  return path ? `${base}${p}` : base;
}

export function rootPageMetadata(): Metadata {
  return {
    title: "Know exactly where to find your first customers",
    description: siteConfig.longDescription,
    keywords: [...siteConfig.keywords],
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      url: absoluteUrl("/"),
      siteName: siteConfig.name,
      title: `${siteConfig.name} — ${siteConfig.tagline}`,
      description: siteConfig.longDescription,
    },
    twitter: {
      card: "summary_large_image",
      title: `${siteConfig.name} — ${siteConfig.tagline}`,
      description: siteConfig.longDescription,
    },
  };
}

export function dashboardMetadata(title: string, description?: string): Metadata {
  return {
    title,
    description: description ?? siteConfig.description,
    robots: { index: false, follow: true },
  };
}