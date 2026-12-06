import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { GET as getHealth } from "@/app/api/health/route";
import {
  GET as getPreferences,
  POST as postPreferences,
} from "@/app/api/preferences/route";
import {
  GET as getRecommendations,
  POST as postRecommendations,
} from "@/app/api/recommendations/route";
import { POST as postAssistant } from "@/app/api/assistant/route";
import {
  GET as getAnalytics,
  POST as postAnalytics,
} from "@/app/api/analytics/route";

function jsonRequest(url: string, method: string, body?: unknown): NextRequest {
  return new NextRequest(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
}

describe("Next.js API route handlers", () => {
  it("GET /api/health returns platform metadata", async () => {
    const res = await getHealth();
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.status).toBe("ok");
    expect(data.platform).toBe("NEXORA");
  });

  it("GET & POST /api/preferences validates and stores session profiles", async () => {
    const badRes = await postPreferences(
      jsonRequest("http://localhost/api/preferences", "POST", { name: "NoId" })
    );
    expect(badRes.status).toBe(400);

    const sessionId = "api_test_sess";
    const postRes = await postPreferences(
      jsonRequest("http://localhost/api/preferences", "POST", {
        sessionId,
        name: "Aarav",
        theme: "light",
        layoutMode: "simplified",
        onboardingCompleted: true,
      })
    );
    expect(postRes.status).toBe(200);
    const saved = await postRes.json();
    expect(saved.preferences.name).toBe("Aarav");

    const getRes = await getPreferences(
      new NextRequest(`http://localhost/api/preferences?sessionId=${sessionId}`)
    );
    expect(getRes.status).toBe(200);
    const fetched = await getRes.json();
    expect(fetched.preferences.layoutMode).toBe("simplified");
  });

  it("GET & POST /api/recommendations computes tailored items", async () => {
    const getRes = await getRecommendations(
      new NextRequest("http://localhost/api/recommendations?sessionId=api_test_sess")
    );
    expect(getRes.status).toBe(200);
    const getData = await getRes.json();
    expect(getData.recommendations.length).toBe(6);

    const postRes = await postRecommendations(
      jsonRequest("http://localhost/api/recommendations", "POST", {
        interests: ["AI & Automation"],
        goals: ["Boost Productivity"],
      })
    );
    expect(postRes.status).toBe(200);
    const postData = await postRes.json();
    expect(postData.recommendations[0].matchScore).toBeGreaterThan(80);
  });

  it("POST /api/assistant handles contextual intents and validates empty prompts", async () => {
    const badRes = await postAssistant(
      jsonRequest("http://localhost/api/assistant", "POST", { message: "" })
    );
    expect(badRes.status).toBe(400);

    const queries = [
      "How does accessibility work?",
      "Open studio layout options",
      "What do you recommend for me?",
      "Show me analytics data",
      "How does NEXORA work?",
    ];

    for (const message of queries) {
      const res = await postAssistant(
        jsonRequest("http://localhost/api/assistant", "POST", {
          message,
          preferences: { name: "Maya", role: "Designer" },
        })
      );
      expect(res.status).toBe(200);
      const data = await res.json();
      expect(data.reply).toBeTruthy();
      expect(Array.isArray(data.actions)).toBe(true);
      expect(data.actions.length).toBeGreaterThan(0);
    }
  });

  it("GET & POST /api/analytics records live events alongside benchmark data", async () => {
    const badRes = await postAnalytics(
      jsonRequest("http://localhost/api/analytics", "POST", {})
    );
    expect(badRes.status).toBe(400);

    const sessionId = "api_analytics_sess";
    const postRes = await postAnalytics(
      jsonRequest("http://localhost/api/analytics", "POST", {
        sessionId,
        event: {
          type: "accessibility_toggle",
          label: "Enabled High Contrast",
          detail: "Activated via unit test",
          route: "/accessibility",
        },
      })
    );
    expect(postRes.status).toBe(200);

    const getRes = await getAnalytics(
      new NextRequest(`http://localhost/api/analytics?sessionId=${sessionId}`)
    );
    expect(getRes.status).toBe(200);
    const data = await getRes.json();
    expect(data.benchmark.dailyActivity).toHaveLength(7);
    expect(data.liveEvents[0].label).toBe("Enabled High Contrast");
  });
});
