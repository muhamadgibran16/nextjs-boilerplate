import { connection, NextResponse } from "next/server";

import type { HealthStatus } from "@/types";

export async function GET() {
  // Opt out of prerendering so the timestamp is fresh per request.
  await connection();
  return NextResponse.json<HealthStatus>({ status: "ok", timestamp: new Date().toISOString() });
}
