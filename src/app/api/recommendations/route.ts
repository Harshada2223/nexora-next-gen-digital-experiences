import { NextRequest, NextResponse } from "next/server";
import {
  DEFAULT_PREFERENCES,
  generatePersonalizedRecommendations,
} from "@/lib/nexora-data";
import { getStoredPreferences } from "@/lib/server-store";
import type { UserPreferences } from "@/types/nexora";

export async function GET(request: NextRequest) {
  const sessionId =
    request.nextUrl.searchParams.get("sessionId") || "demo-session";
  const { preferences } = await getStoredPreferences(sessionId);
  const recommendations = generatePersonalizedRecommendations(preferences);
  return NextResponse.json({ recommendations });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<UserPreferences>;
    const merged: UserPreferences = {
      ...DEFAULT_PREFERENCES,
      ...body,
    };
    const recommendations = generatePersonalizedRecommendations(merged);
    return NextResponse.json({ recommendations });
  } catch {
    return NextResponse.json(
      { error: "Unable to compute recommendations" },
      { status: 400 }
    );
  }
}
