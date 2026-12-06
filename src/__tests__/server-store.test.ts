import { describe, expect, it } from "vitest";
import { DEFAULT_PREFERENCES } from "@/lib/nexora-data";
import {
  getSessionEvents,
  getStoredPreferences,
  recordSessionEvent,
  saveStoredPreferences,
} from "@/lib/server-store";

describe("server-store demo fallback persistence", () => {
  it("returns defaults for unknown sessions and persists updates", async () => {
    const sessionId = `unit_sess_${Date.now()}`;
    const initial = await getStoredPreferences(sessionId);
    expect(initial.source).toBe("demo-store");
    expect(initial.preferences.sessionId).toBe(sessionId);

    const saved = await saveStoredPreferences({
      ...DEFAULT_PREFERENCES,
      sessionId,
      name: "Jordan",
      layoutMode: "compact",
      onboardingCompleted: true,
    });
    expect(saved.preferences.name).toBe("Jordan");

    const reloaded = await getStoredPreferences(sessionId);
    expect(reloaded.preferences.name).toBe("Jordan");
    expect(reloaded.preferences.layoutMode).toBe("compact");
    expect(reloaded.preferences.onboardingCompleted).toBe(true);
  });

  it("records and retrieves live session events in newest-first order", async () => {
    const sessionId = `unit_evt_${Date.now()}`;
    await recordSessionEvent(sessionId, {
      id: "evt_1",
      type: "page_view",
      label: "First Event",
      detail: "Opened landing page",
      route: "/",
      timestamp: new Date().toISOString(),
    });
    await recordSessionEvent(sessionId, {
      id: "evt_2",
      type: "studio_preset",
      label: "Second Event",
      detail: "Applied Accessibility Max",
      route: "/studio",
      timestamp: new Date().toISOString(),
    });

    const events = await getSessionEvents(sessionId);
    expect(events).toHaveLength(2);
    expect(events[0].label).toBe("Second Event");
    expect(events[1].label).toBe("First Event");
  });
});
