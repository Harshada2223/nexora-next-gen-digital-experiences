import { describe, expect, it } from "vitest";
import { cn, formatRelativeTime, generateId } from "@/lib/utils";
import {
  validateAnalyticsPayload,
  validateAssistantPayload,
  validatePreferencesPayload,
} from "@/lib/validation";

describe("utils", () => {
  it("merges Tailwind classes with cn()", () => {
    expect(cn("px-2 py-1", "px-4", false && "hidden")).toBe("py-1 px-4");
  });

  it("formats relative timestamps cleanly", () => {
    expect(formatRelativeTime(new Date().toISOString())).toBe("Just now");
    const tenMinAgo = new Date(Date.now() - 10 * 60 * 1000).toISOString();
    expect(formatRelativeTime(tenMinAgo)).toBe("10m ago");
    const twoHoursAgo = new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString();
    expect(formatRelativeTime(twoHoursAgo)).toBe("2h ago");
  });

  it("generates unique prefixed identifiers", () => {
    const a = generateId("nx");
    const b = generateId("nx");
    expect(a.startsWith("nx_")).toBe(true);
    expect(a).not.toBe(b);
  });
});

describe("validation helpers", () => {
  it("rejects missing sessionId in preferences payload", () => {
    const res = validatePreferencesPayload({ name: "Maya" });
    expect(res.ok).toBe(false);
  });

  it("normalizes and sanitizes valid preferences payload", () => {
    const res = validatePreferencesPayload({
      sessionId: "sess_123",
      name: "  Maya  ",
      theme: "light",
      accentColor: "violet",
      fontSize: "lg",
      layoutMode: "compact",
      highContrast: true,
      interests: ["Adaptive UI", ""],
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.data.name).toBe("Maya");
      expect(res.data.theme).toBe("light");
      expect(res.data.layoutMode).toBe("compact");
      expect(res.data.interests).toEqual(["Adaptive UI"]);
    }
  });

  it("falls back safely when enum values are unknown", () => {
    const res = validatePreferencesPayload({
      sessionId: "sess_enum",
      theme: "neon-invalid",
      layoutMode: "unknown-grid",
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.data.theme).toBe("dark");
      expect(res.data.layoutMode).toBe("card");
    }
  });

  it("validates assistant messages and rejects empty or oversized input", () => {
    expect(validateAssistantPayload({ message: "   " }).ok).toBe(false);
    expect(
      validateAssistantPayload({ message: "a".repeat(2001) }).ok
    ).toBe(false);

    const valid = validateAssistantPayload({
      message: "Explain Adaptive Studio",
      preferences: { name: "Alex" },
    });
    expect(valid.ok).toBe(true);
  });

  it("validates analytics events and provides safe defaults", () => {
    expect(validateAnalyticsPayload({}).ok).toBe(false);
    expect(validateAnalyticsPayload({ event: { label: "" } }).ok).toBe(false);

    const valid = validateAnalyticsPayload({
      sessionId: "sess_a",
      event: {
        type: "studio_preset",
        label: "Applied Executive Focus",
        detail: "Compact layout enabled",
        route: "/studio",
      },
    });
    expect(valid.ok).toBe(true);
    if (valid.ok) {
      expect(valid.event.type).toBe("studio_preset");
      expect(valid.event.route).toBe("/studio");
    }
  });
});
