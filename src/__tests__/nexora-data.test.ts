import { describe, expect, it } from "vitest";
import {
  ACCENT_PALETTES,
  CONTENT_STYLES,
  DEFAULT_PREFERENCES,
  DEMO_ANALYTICS_BENCHMARK,
  EXPERIENCE_PRESETS,
  FONT_SCALE_MAP,
  generatePersonalizedRecommendations,
} from "@/lib/nexora-data";

describe("nexora-data personalization engine", () => {
  it("defines valid default preferences and presets", () => {
    expect(DEFAULT_PREFERENCES.theme).toBe("dark");
    expect(DEFAULT_PREFERENCES.interests.length).toBeGreaterThan(0);
    expect(EXPERIENCE_PRESETS.length).toBe(4);
    expect(Object.keys(ACCENT_PALETTES)).toEqual([
      "electric",
      "violet",
      "cyan",
      "emerald",
    ]);
    expect(Object.keys(FONT_SCALE_MAP)).toEqual(["sm", "md", "lg", "xl"]);
    expect(CONTENT_STYLES.length).toBe(4);
  });

  it("ranks accessibility recommendations higher when user prioritizes accessible workflows", () => {
    const recs = generatePersonalizedRecommendations({
      ...DEFAULT_PREFERENCES,
      interests: ["Accessibility Tech"],
      goals: ["Accessible Workflows"],
      highContrast: true,
    });

    expect(recs.length).toBe(6);
    expect(recs[0].id).toBe("rec-wcag-audit");
    expect(recs[0].matchScore).toBeLessThanOrEqual(99);
    expect(recs[0].matchScore).toBeGreaterThanOrEqual(90);
  });

  it("ranks recommendations in descending matchScore order", () => {
    const recs = generatePersonalizedRecommendations({
      ...DEFAULT_PREFERENCES,
      interests: ["Data Intelligence"],
      goals: ["Real-Time Insights"],
    });
    for (let i = 1; i < recs.length; i++) {
      expect(recs[i - 1].matchScore).toBeGreaterThanOrEqual(recs[i].matchScore);
    }
  });

  it("contains realistic 7-day benchmark analytics dataset", () => {
    expect(DEMO_ANALYTICS_BENCHMARK.dailyActivity).toHaveLength(7);
    expect(DEMO_ANALYTICS_BENCHMARK.featureUsage.length).toBeGreaterThanOrEqual(5);
    expect(DEMO_ANALYTICS_BENCHMARK.preferenceDistribution).toHaveLength(3);
  });
});
