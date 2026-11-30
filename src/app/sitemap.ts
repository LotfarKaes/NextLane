import type { MetadataRoute } from "next";
import { DASHBOARD_ROUTES } from "@/config/dashboard";
import { absoluteUrl } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const dashboardEntries: MetadataRoute.Sitemap = DASHBOARD_ROUTES.map((id) => ({
    url: absoluteUrl(`/dashboard/${id}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: id === "setup" ? 0.7 : 0.5,
  }));

  return [
    {
      url: absoluteUrl("/"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: absoluteUrl("/dashboard"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...dashboardEntries,
  ];
}