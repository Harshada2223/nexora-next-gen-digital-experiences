import { NextRequest, NextResponse } from "next/server";
import { DEMO_ANALYTICS_BENCHMARK } from "@/lib/nexora-data";
import { getSessionEvents, recordSessionEvent } from "@/lib/server-store";
import { validateAnalyticsPayload } from "@/lib/validation";

/**
 * GET /api/analytics — Returns simulated benchmark metrics alongside live session events.
 */
export async function GET(request: NextRequest) {
  const sessionId =
    request.nextUrl.searchParams.get("sessionId") || "demo-session";
  const liveEvents = await getSessionEvents(sessionId);

  return NextResponse.json({
    benchmark: DEMO_ANALYTICS_BENCHMARK,
    liveEvents,
    note: "Benchmark metrics represent simulated platform telemetry; liveEvents reflect real actions in this session.",
  });
}

/**
 * POST /api/analytics — Validates and stores a real user interaction event.
 */
export async function POST(request: NextRequest) {
  try {
    const raw = await request.json();
    const parsed = validateAnalyticsPayload(raw);
    if (!parsed.ok) {
      return NextResponse.json({ error: parsed.error }, { status: 400 });
    }

    await recordSessionEvent(parsed.sessionId, parsed.event);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to record analytics event" },
      { status: 500 }
    );
  }
}
