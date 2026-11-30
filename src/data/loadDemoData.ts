import demoJson from "@/data/demo.json";
import type { DemoData, ExampleId } from "@/types/demo";

export const EXAMPLE_IDS: readonly ExampleId[] = [
  "fokus",
  "glow",
  "pixel",
  "laxicon",
  "svenskaflow",
] as const;

function isExampleId(value: string): value is ExampleId {
  return (EXAMPLE_IDS as readonly string[]).includes(value);
}

/** Single import path for the simulated product dataset (replaces legacy `data.json` / `NEXTLANE_DATA`). */
export function getDemoData(): DemoData {
  return demoJson as unknown as DemoData;
}

export function getExampleById(id: ExampleId) {
  return getDemoData().examples.find((e) => e.id === id);
}

export function parseExampleId(raw: string | null | undefined): ExampleId | null {
  if (!raw) return null;
  return isExampleId(raw) ? raw : null;
}

export function getAnalyzingMessages(): string[] {
  return getDemoData().analyzingMessages;
}