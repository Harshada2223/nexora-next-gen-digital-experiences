import { getSupabaseClient } from "@/lib/supabase";
import { DEFAULT_PREFERENCES } from "@/lib/nexora-data";
import type { SessionEvent, UserPreferences } from "@/types/nexora";

// Process-level fallback store used when Supabase environment variables are not configured.
const globalStore = globalThis as unknown as {
  __nexoraPrefs?: Map<string, UserPreferences>;
  __nexoraEvents?: Map<string, SessionEvent[]>;
};

if (!globalStore.__nexoraPrefs) {
  globalStore.__nexoraPrefs = new Map<string, UserPreferences>();
}
if (!globalStore.__nexoraEvents) {
  globalStore.__nexoraEvents = new Map<string, SessionEvent[]>();
}

const memoryPrefs = globalStore.__nexoraPrefs;
const memoryEvents = globalStore.__nexoraEvents;

export async function getStoredPreferences(
  sessionId: string
): Promise<{ preferences: UserPreferences; source: "supabase" | "demo-store" }> {
  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("nexora_profiles")
        .select("*")
        .eq("session_id", sessionId)
        .maybeSingle();

      if (!error && data) {
        return {
          source: "supabase",
          preferences: {
            sessionId: data.session_id,
            name: data.name,
            role: data.role,
            interests: data.interests ?? DEFAULT_PREFERENCES.interests,
            goals: data.goals ?? DEFAULT_PREFERENCES.goals,
            contentStyle: data.content_style,
            theme: data.theme,
            accentColor: data.accent_color,
            fontSize: data.font_size,
            highContrast: data.high_contrast,
            reducedMotion: data.reduced_motion,
            layoutMode: data.layout_mode,
            focusIndicators: data.focus_indicators,
            dyslexiaSpacing: data.dyslexia_spacing,
            screenReaderHints: data.screen_reader_hints,
            onboardingCompleted: data.onboarding_completed,
            updatedAt: data.updated_at,
          },
        };
      }
    } catch {
      // Fall back safely to demo store if Supabase table isn't initialized yet
    }
  }

  const existing = memoryPrefs.get(sessionId);
  if (existing) {
    return { preferences: existing, source: "demo-store" };
  }
  return {
    preferences: { ...DEFAULT_PREFERENCES, sessionId },
    source: "demo-store",
  };
}

export async function saveStoredPreferences(
  prefs: UserPreferences
): Promise<{ preferences: UserPreferences; source: "supabase" | "demo-store" }> {
  const next: UserPreferences = {
    ...prefs,
    updatedAt: new Date().toISOString(),
  };

  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      const { error } = await supabase.from("nexora_profiles").upsert(
        {
          session_id: next.sessionId,
          name: next.name,
          role: next.role,
          interests: next.interests,
          goals: next.goals,
          content_style: next.contentStyle,
          theme: next.theme,
          accent_color: next.accentColor,
          font_size: next.fontSize,
          high_contrast: next.highContrast,
          reduced_motion: next.reducedMotion,
          layout_mode: next.layoutMode,
          focus_indicators: next.focusIndicators,
          dyslexia_spacing: next.dyslexiaSpacing,
          screen_reader_hints: next.screenReaderHints,
          onboarding_completed: next.onboardingCompleted,
          updated_at: next.updatedAt,
        },
        { onConflict: "session_id" }
      );
      if (!error) {
        memoryPrefs.set(next.sessionId, next);
        return { preferences: next, source: "supabase" };
      }
    } catch {
      // Fall back to demo store
    }
  }

  memoryPrefs.set(next.sessionId, next);
  return { preferences: next, source: "demo-store" };
}

export async function recordSessionEvent(
  sessionId: string,
  event: SessionEvent
): Promise<void> {
  const list = memoryEvents.get(sessionId) ?? [];
  memoryEvents.set(sessionId, [event, ...list].slice(0, 100));

  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      await supabase.from("nexora_events").insert({
        session_id: sessionId,
        event_type: event.type,
        label: event.label,
        detail: event.detail,
        route: event.route,
        created_at: event.timestamp,
      });
    } catch {
      // Ignore optional Supabase write error in fallback mode
    }
  }
}

export async function getSessionEvents(
  sessionId: string
): Promise<SessionEvent[]> {
  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("nexora_events")
        .select("*")
        .eq("session_id", sessionId)
        .order("created_at", { ascending: false })
        .limit(50);

      if (!error && data && data.length > 0) {
        return data.map((row) => ({
          id: row.id,
          type: row.event_type,
          label: row.label,
          detail: row.detail ?? "",
          route: row.route ?? "/",
          timestamp: row.created_at,
        }));
      }
    } catch {
      // Fall back to memory store
    }
  }
  return memoryEvents.get(sessionId) ?? [];
}
