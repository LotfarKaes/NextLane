import { notFound, redirect } from "next/navigation";
import { DashboardModuleView } from "@/components/dashboard/DashboardModuleView";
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
  if (module === "loops") redirect("/dashboard/plan");
  if (!isDashboardRoute(module)) notFound();
  return <DashboardModuleView module={module} />;
}