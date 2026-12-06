import { NextRequest, NextResponse } from "next/server";
import {
  getStoredPreferences,
  saveStoredPreferences,
} from "@/lib/server-store";
import type { UserPreferences } from "@/types/nexora";

export async function GET(request: NextRequest) {
  const sessionId =
    request.nextUrl.searchParams.get("sessionId") || "demo-session";
  const result = await getStoredPreferences(sessionId);
  return NextResponse.json(result);
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as UserPreferences;
    if (!body || typeof body !== "object" || !body.sessionId) {
      return NextResponse.json(
        { error: "Invalid preferences payload" },
        { status: 400 }
      );
    }

    const result = await saveStoredPreferences(body);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "Failed to save preferences" },
      { status: 500 }
    );
  }
}
