import { NextResponse } from "next/server";
import { isSupabaseConfigured } from "@/lib/supabase";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    platform: "NEXORA",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
    integrations: {
      supabase: isSupabaseConfigured() ? "configured" : "demo-fallback",
      aiProvider: process.env.GEMINI_API_KEY
        ? "gemini"
        : process.env.OPENAI_API_KEY
          ? "openai"
          : "demo-contextual-engine",
    },
  });
}
