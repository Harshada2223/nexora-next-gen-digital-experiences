import { NextRequest, NextResponse } from "next/server";
import {
  getStoredPreferences,
  saveStoredPreferences,
} from "@/lib/server-store";
import { validatePreferencesPayload } from "@/lib/validation";

/**
 * GET /api/preferences — Loads persisted adaptive preferences for a session.
 */
export async function GET(request: NextRequest) {
  const sessionId =
    request.nextUrl.searchParams.get("sessionId") || "demo-session";
  const result = await getStoredPreferences(sessionId);
  return NextResponse.json(result);
}

/**
 * POST /api/preferences — Validates and persists adaptive user preferences.
 */
export async function POST(request: NextRequest) {
  try {
    const raw = await request.json();
    const parsed = validatePreferencesPayload(raw);
    if (!parsed.ok) {
      return NextResponse.json({ error: parsed.error }, { status: 400 });
    }

    const result = await saveStoredPreferences(parsed.data);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "Failed to save preferences" },
      { status: 500 }
    );
  }
}
