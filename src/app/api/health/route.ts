/* Purushottam Vastralaya & Dresses — Health Check API Route
   Technical Architecture §6.1: GET /api/health — deployment health/liveness.
   No secrets; minimal response.
*/

import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const checks: Record<string, boolean | string> = {
    status: "ok",
    timestamp: new Date().toISOString(),
  };

  /* Database connectivity check */
  try {
    await db.$queryRaw`SELECT 1`;
    checks.database = "connected";
  } catch {
    checks.database = "disconnected";
    checks.status = "degraded";
  }

  const statusCode = checks.status === "ok" ? 200 : 503;
  return NextResponse.json(checks, { status: statusCode });
}
