import { NextRequest, NextResponse } from "next/server";
import { DEMO_ANALYTICS_BENCHMARK } from "@/lib/nexora-data";
import { getSessionEvents, recordSessionEvent } from "@/lib/server-store";
import type { SessionEvent } from "@/types/nexora";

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

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      sessionId?: string;
      event?: SessionEvent;
    };
    if (!body?.event || !body.event.label) {
      return NextResponse.json(
        { error: "Missing analytics event payload" },
        { status: 400 }
      );
    }

    const sessionId = body.sessionId || "demo-session";
    await recordSessionEvent(sessionId, body.event);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to record analytics event" },
      { status: 500 }
    );
  }
}
