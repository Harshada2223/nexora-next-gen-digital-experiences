import { DEFAULT_PREFERENCES } from "@/lib/nexora-data";
import type {
  AccentColor,
  ContentStyle,
  FocusIndicatorMode,
  FontSize,
  LayoutMode,
  SessionEvent,
  SessionEventType,
  ThemeMode,
  UserPreferences,
} from "@/types/nexora";

const VALID_THEMES: ThemeMode[] = ["dark", "light"];
const VALID_ACCENTS: AccentColor[] = ["electric", "violet", "cyan", "emerald"];
const VALID_FONTS: FontSize[] = ["sm", "md", "lg", "xl"];
const VALID_LAYOUTS: LayoutMode[] = ["card", "compact", "simplified"];
const VALID_STYLES: ContentStyle[] = ["concise", "visual", "deep-dive", "guided"];
const VALID_FOCUS: FocusIndicatorMode[] = ["standard", "enhanced"];
const VALID_EVENT_TYPES: SessionEventType[] = [
  "page_view",
  "preference_change",
  "assistant_query",
  "recommendation_action",
  "studio_preset",
  "onboarding_complete",
  "accessibility_toggle",
];

/**
 * Validates and sanitizes an incoming UserPreferences payload.
 * Returns either a normalized UserPreferences object or an error message.
 */
export function validatePreferencesPayload(
  raw: unknown
): { ok: true; data: UserPreferences } | { ok: false; error: string } {
  if (!raw || typeof raw !== "object") {
    return { ok: false, error: "Invalid preferences payload" };
  }

  const body = raw as Record<string, unknown>;
  if (typeof body.sessionId !== "string" || body.sessionId.trim().length === 0) {
    return { ok: false, error: "sessionId is required" };
  }

  const theme = VALID_THEMES.includes(body.theme as ThemeMode)
    ? (body.theme as ThemeMode)
    : DEFAULT_PREFERENCES.theme;
  const accentColor = VALID_ACCENTS.includes(body.accentColor as AccentColor)
    ? (body.accentColor as AccentColor)
    : DEFAULT_PREFERENCES.accentColor;
  const fontSize = VALID_FONTS.includes(body.fontSize as FontSize)
    ? (body.fontSize as FontSize)
    : DEFAULT_PREFERENCES.fontSize;
  const layoutMode = VALID_LAYOUTS.includes(body.layoutMode as LayoutMode)
    ? (body.layoutMode as LayoutMode)
    : DEFAULT_PREFERENCES.layoutMode;
  const contentStyle = VALID_STYLES.includes(body.contentStyle as ContentStyle)
    ? (body.contentStyle as ContentStyle)
    : DEFAULT_PREFERENCES.contentStyle;
  const focusIndicators = VALID_FOCUS.includes(
    body.focusIndicators as FocusIndicatorMode
  )
    ? (body.focusIndicators as FocusIndicatorMode)
    : DEFAULT_PREFERENCES.focusIndicators;

  const interests = Array.isArray(body.interests)
    ? body.interests
        .filter((i): i is string => typeof i === "string" && i.trim().length > 0)
        .slice(0, 12)
    : DEFAULT_PREFERENCES.interests;

  const goals = Array.isArray(body.goals)
    ? body.goals
        .filter((g): g is string => typeof g === "string" && g.trim().length > 0)
        .slice(0, 12)
    : DEFAULT_PREFERENCES.goals;

  return {
    ok: true,
    data: {
      sessionId: body.sessionId.trim().slice(0, 80),
      name:
        typeof body.name === "string" && body.name.trim()
          ? body.name.trim().slice(0, 60)
          : DEFAULT_PREFERENCES.name,
      role:
        typeof body.role === "string" && body.role.trim()
          ? body.role.trim().slice(0, 80)
          : DEFAULT_PREFERENCES.role,
      interests: interests.length > 0 ? interests : DEFAULT_PREFERENCES.interests,
      goals: goals.length > 0 ? goals : DEFAULT_PREFERENCES.goals,
      contentStyle,
      theme,
      accentColor,
      fontSize,
      highContrast: Boolean(body.highContrast),
      reducedMotion: Boolean(body.reducedMotion),
      layoutMode,
      focusIndicators,
      dyslexiaSpacing: Boolean(body.dyslexiaSpacing),
      screenReaderHints:
        body.screenReaderHints === undefined
          ? DEFAULT_PREFERENCES.screenReaderHints
          : Boolean(body.screenReaderHints),
      onboardingCompleted: Boolean(body.onboardingCompleted),
      updatedAt: new Date().toISOString(),
    },
  };
}

/**
 * Validates an incoming NEXA assistant request payload.
 */
export function validateAssistantPayload(
  raw: unknown
):
  | { ok: true; message: string; preferences: Partial<UserPreferences> }
  | { ok: false; error: string } {
  if (!raw || typeof raw !== "object") {
    return { ok: false, error: "Invalid request body" };
  }
  const body = raw as Record<string, unknown>;
  if (typeof body.message !== "string" || body.message.trim().length === 0) {
    return { ok: false, error: "Message is required" };
  }
  if (body.message.trim().length > 2000) {
    return { ok: false, error: "Message exceeds 2000 character limit" };
  }

  const preferences =
    body.preferences && typeof body.preferences === "object"
      ? (body.preferences as Partial<UserPreferences>)
      : {};

  return {
    ok: true,
    message: body.message.trim(),
    preferences,
  };
}

/**
 * Validates an incoming analytics telemetry event payload.
 */
export function validateAnalyticsPayload(
  raw: unknown
):
  | { ok: true; sessionId: string; event: SessionEvent }
  | { ok: false; error: string } {
  if (!raw || typeof raw !== "object") {
    return { ok: false, error: "Invalid analytics payload" };
  }
  const body = raw as Record<string, unknown>;
  if (!body.event || typeof body.event !== "object") {
    return { ok: false, error: "Missing analytics event payload" };
  }

  const ev = body.event as Record<string, unknown>;
  if (typeof ev.label !== "string" || ev.label.trim().length === 0) {
    return { ok: false, error: "Event label is required" };
  }

  const sessionId =
    typeof body.sessionId === "string" && body.sessionId.trim()
      ? body.sessionId.trim().slice(0, 80)
      : "demo-session";

  const type = VALID_EVENT_TYPES.includes(ev.type as SessionEventType)
    ? (ev.type as SessionEventType)
    : "page_view";

  return {
    ok: true,
    sessionId,
    event: {
      id: typeof ev.id === "string" && ev.id ? ev.id : `evt_${Date.now()}`,
      type,
      label: ev.label.trim().slice(0, 120),
      detail: typeof ev.detail === "string" ? ev.detail.slice(0, 300) : "",
      route: typeof ev.route === "string" && ev.route ? ev.route : "/",
      timestamp:
        typeof ev.timestamp === "string" && ev.timestamp
          ? ev.timestamp
          : new Date().toISOString(),
    },
  };
}
