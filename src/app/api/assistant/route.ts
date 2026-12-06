import { NextRequest, NextResponse } from "next/server";
import {
  DEFAULT_PREFERENCES,
  generatePersonalizedRecommendations,
} from "@/lib/nexora-data";
import { validateAssistantPayload } from "@/lib/validation";
import type { AssistantAction, UserPreferences } from "@/types/nexora";

function buildContextualDemoReply(
  rawMessage: string,
  prefs: UserPreferences
): { reply: string; actions: AssistantAction[] } {
  const q = rawMessage.toLowerCase();
  const recs = generatePersonalizedRecommendations(prefs);
  const topRec = recs[0];

  if (
    q.includes("contrast") ||
    q.includes("accessib") ||
    q.includes("wcag") ||
    q.includes("font") ||
    q.includes("motion") ||
    q.includes("read")
  ) {
    return {
      reply: `Hi ${prefs.name}, NEXORA's Accessibility Core is built directly into the DOM token layer rather than bolted on as an overlay. You currently have font scale "${prefs.fontSize.toUpperCase()}", high contrast ${prefs.highContrast ? "enabled" : "off"}, and reduced motion ${prefs.reducedMotion ? "active" : "off"}. You can toggle Accessibility Max below or inspect keyboard focus rings in the Accessibility Center.`,
      actions: [
        {
          label: prefs.highContrast
            ? "Disable High Contrast"
            : "Enable High Contrast",
          presetPatch: { highContrast: !prefs.highContrast },
        },
        {
          label: "Set Large Readable Font",
          presetPatch: { fontSize: "lg", dyslexiaSpacing: true },
        },
        { label: "Open Accessibility Center", route: "/accessibility" },
      ],
    };
  }

  if (
    q.includes("studio") ||
    q.includes("layout") ||
    q.includes("theme") ||
    q.includes("light") ||
    q.includes("dark") ||
    q.includes("compact") ||
    q.includes("simplif")
  ) {
    return {
      reply: `Your interface is currently running in ${prefs.theme.toUpperCase()} theme with a "${prefs.layoutMode}" layout architecture and ${prefs.accentColor} neural accents. The Adaptive Experience Studio lets you morph between Card-Based, Compact, and Simplified modes in real time while inspecting the live CSS design tokens.`,
      actions: [
        {
          label:
            prefs.theme === "dark"
              ? "Switch to Light Mode"
              : "Switch to Dark Mode",
          presetPatch: { theme: prefs.theme === "dark" ? "light" : "dark" },
        },
        {
          label: "Try Compact Layout",
          presetPatch: { layoutMode: "compact" },
        },
        {
          label: "Try Simplified Layout",
          presetPatch: { layoutMode: "simplified" },
        },
        { label: "Open Adaptive Studio", route: "/studio" },
      ],
    };
  }

  if (
    q.includes("recommend") ||
    q.includes("suggest") ||
    q.includes("interest") ||
    q.includes("goal") ||
    q.includes("for me") ||
    q.includes("next")
  ) {
    return {
      reply: `Based on your ${prefs.role} profile, interests (${prefs.interests.slice(0, 3).join(", ")}), and "${prefs.contentStyle}" content style, my top recommendation is "${topRec.title}" (${topRec.matchScore}% match). ${topRec.summary}`,
      actions: [
        { label: topRec.actionLabel, route: topRec.actionRoute },
        { label: "View All on Dashboard", route: "/dashboard" },
        { label: "Refine Onboarding DNA", route: "/onboarding" },
      ],
    };
  }

  if (
    q.includes("analytic") ||
    q.includes("data") ||
    q.includes("metric") ||
    q.includes("chart") ||
    q.includes("stat")
  ) {
    return {
      reply: `NEXORA separates simulated benchmark telemetry from real interaction events captured in your active session. Head to the Analytics page to compare live events (your clicks, theme switches, and queries) against platform-wide adaptive engagement charts.`,
      actions: [
        { label: "Open Analytics Hub", route: "/analytics" },
        { label: "View Smart Dashboard", route: "/dashboard" },
      ],
    };
  }

  if (
    q.includes("how") ||
    q.includes("work") ||
    q.includes("architect") ||
    q.includes("problem") ||
    q.includes("hackathon") ||
    q.includes("what is nexora")
  ) {
    return {
      reply: `Traditional apps force every person into one rigid UI. NEXORA solves this with a 4-stage Adaptive Loop: (1) Capture user goals & ergonomics in Onboarding, (2) Synthesize personalized recommendations & content density, (3) Morph global CSS tokens & layout architecture in real time via the Studio, and (4) Continuously measure engagement in Analytics.`,
      actions: [
        { label: "Start Personalized Onboarding", route: "/onboarding" },
        { label: "Launch Adaptive Studio", route: "/studio" },
        { label: "Explore Smart Dashboard", route: "/dashboard" },
      ],
    };
  }

  return {
    reply: `I'm NEXA, your contextual experience copilot. Right now your workspace is tuned for ${prefs.name} (${prefs.role}) in ${prefs.theme} mode with "${prefs.layoutMode}" layout density. Ask me to explain any NEXORA module, recommend workflows for your interests (${prefs.interests.slice(0, 2).join(" & ")}), or adapt your interface immediately using the quick actions below.`,
    actions: [
      { label: "Open Adaptive Studio", route: "/studio" },
      { label: "Go to Smart Dashboard", route: "/dashboard" },
      {
        label: "Apply Executive Focus",
        presetPatch: { layoutMode: "compact", contentStyle: "concise" },
      },
      { label: "Open Accessibility Center", route: "/accessibility" },
    ],
  };
}

async function tryGeminiReply(
  message: string,
  prefs: UserPreferences
): Promise<string | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const systemContext = `You are NEXA, the concise, helpful AI assistant inside NEXORA ("One Platform. Infinite Personalized Experiences."). User profile: name=${prefs.name}, role=${prefs.role}, interests=${prefs.interests.join(", ")}, goals=${prefs.goals.join(", ")}, theme=${prefs.theme}, layout=${prefs.layoutMode}, fontSize=${prefs.fontSize}, highContrast=${prefs.highContrast}. Answer clearly in 2-4 sentences and guide them to relevant NEXORA pages (/onboarding, /dashboard, /studio, /accessibility, /analytics).`;

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [{ text: `${systemContext}\n\nUser question: ${message}` }],
          },
        ],
      }),
    }
  );

  if (!response.ok) return null;
  const data = await response.json();
  return data?.candidates?.[0]?.content?.parts?.[0]?.text ?? null;
}

async function tryOpenAIReply(
  message: string,
  prefs: UserPreferences
): Promise<string | null> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `You are NEXA, the concise AI copilot inside NEXORA. User: ${prefs.name} (${prefs.role}), interests: ${prefs.interests.join(", ")}, active layout: ${prefs.layoutMode}, theme: ${prefs.theme}. Keep replies practical and under 90 words.`,
        },
        { role: "user", content: message },
      ],
    }),
  });

  if (!response.ok) return null;
  const data = await response.json();
  return data?.choices?.[0]?.message?.content ?? null;
}

/**
 * POST /api/assistant — Routes NEXA queries to configured LLM APIs or Demo Intelligence.
 */
export async function POST(request: NextRequest) {
  try {
    const raw = await request.json();
    const parsed = validateAssistantPayload(raw);
    if (!parsed.ok) {
      return NextResponse.json({ error: parsed.error }, { status: 400 });
    }

    const message = parsed.message;
    const prefs: UserPreferences = {
      ...DEFAULT_PREFERENCES,
      ...parsed.preferences,
    };

    const demo = buildContextualDemoReply(message, prefs);

    try {
      const liveText =
        (await tryGeminiReply(message, prefs)) ||
        (await tryOpenAIReply(message, prefs));
      if (liveText) {
        return NextResponse.json({
          reply: liveText,
          mode: "live-ai",
          actions: demo.actions,
        });
      }
    } catch {
      // Fallback safely to demo intelligence engine
    }

    return NextResponse.json({
      reply: demo.reply,
      mode: "demo",
      actions: demo.actions,
    });
  } catch {
    return NextResponse.json(
      { error: "NEXA could not process this request" },
      { status: 500 }
    );
  }
}
