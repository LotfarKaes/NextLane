import { NextResponse } from "next/server";

/**
 * Minimal hook for future backend / uptime checks.
 */
export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "nextlane-web",
    phase: "step-1-foundation",
  });
}