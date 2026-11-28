import { notFound } from "next/navigation";
import { DashboardModulePlaceholder } from "@/components/dashboard/DashboardModulePlaceholder";
import { isDashboardRoute, SCREEN_TITLES } from "@/config/dashboard";
import type { DashboardRoute } from "@/types/dashboard";

type PageProps = {
  params: Promise<{ module: string }>;
};

export async function generateStaticParams() {
  return Object.keys(SCREEN_TITLES).map((module) => ({ module }));
}

export async function generateMetadata({ params }: PageProps) {
  const { module } = await params;
  if (!isDashboardRoute(module)) return { title: "Dashboard" };
  return { title: SCREEN_TITLES[module as DashboardRoute] };
}

export default async function DashboardModulePage({ params }: PageProps) {
  const { module } = await params;
  if (!isDashboardRoute(module)) notFound();
  return <DashboardModulePlaceholder module={module} />;
}