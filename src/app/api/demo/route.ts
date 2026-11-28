import { NextResponse } from "next/server";
import { getDemoData } from "@/data/loadDemoData";

/**
 * Read-only demo dataset (for dashboard wiring in Steps 8–9).
 * No auth — same as static JSON in the legacy site.
 */
export async function GET() {
  const data = getDemoData();
  return NextResponse.json({
    version: data.version,
    demoNote: data.demoNote,
    exampleIds: data.examples.map((e) => e.id),
    exampleCount: data.examples.length,
  });
}