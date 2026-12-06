import type {
  AccentColor,
  ContentStyle,
  ExperiencePreset,
  FontSize,
  RecommendationItem,
  SessionEvent,
  UserPreferences,
} from "@/types/nexora";

export const DEFAULT_PREFERENCES: UserPreferences = {
  sessionId: "demo-session",
  name: "Innovator",
  role: "Product Architect",
  interests: ["AI & Automation", "Adaptive UI", "Accessibility Tech"],
  goals: ["Boost Productivity", "Accessible Workflows"],
  contentStyle: "visual",
  theme: "dark",
  accentColor: "electric",
  fontSize: "md",
  highContrast: false,
  reducedMotion: false,
  layoutMode: "card",
  focusIndicators: "standard",
  dyslexiaSpacing: false,
  screenReaderHints: true,
  onboardingCompleted: false,
  updatedAt: new Date().toISOString(),
};

export const INTEREST_OPTIONS = [
  {
    id: "AI & Automation",
    description: "Contextual copilots, workflow orchestration, and predictive UI",
  },
  {
    id: "Adaptive UI",
    description: "Interfaces that morph density, layout, and tone automatically",
  },
  {
    id: "Accessibility Tech",
    description: "WCAG-first typography, high-contrast modes, and keyboard mastery",
  },
  {
    id: "Data Intelligence",
    description: "Real-time behavioral telemetry and clear visual insights",
  },
  {
    id: "Developer Tools",
    description: "Modular architectures, design tokens, and API-first systems",
  },
  {
    id: "Creative Systems",
    description: "Generative design workspaces and spatial storytelling",
  },
];

export const GOAL_OPTIONS = [
  "Boost Productivity",
  "Accessible Workflows",
  "Real-Time Insights",
  "Personalized Learning",
  "Low-Cognitive-Load UI",
  "Rapid Prototyping",
];

export const CONTENT_STYLES: {
  id: ContentStyle;
  label: string;
  description: string;
  sample: string;
}[] = [
  {
    id: "concise",
    label: "Concise & Executive",
    description: "High-signal bullets, KPIs first, minimal prose.",
    sample: "3 actions ready • +38% focus efficiency",
  },
  {
    id: "visual",
    label: "Visual & Spatial",
    description: "Rich cards, charts, color-coded telemetry, and interactive previews.",
    sample: "Live charts + visual modular bento cards",
  },
  {
    id: "deep-dive",
    label: "Deep-Dive Analytical",
    description: "Detailed technical context, tokens, and architectural rationale.",
    sample: "Includes system rationale, tokens, and metrics",
  },
  {
    id: "guided",
    label: "Guided & Supportive",
    description: "Step-by-step clarity, gentle prompts, and contextual NEXA tips.",
    sample: "Step 1 of 4 • NEXA walks alongside you",
  },
];

export const ACCENT_PALETTES: Record<
  AccentColor,
  {
    label: string;
    accentRgb: string;
    secondaryRgb: string;
    cyanRgb: string;
    hex: string;
  }
> = {
  electric: {
    label: "Electric Blue",
    accentRgb: "59 130 246",
    secondaryRgb: "139 92 246",
    cyanRgb: "34 211 238",
    hex: "#3B82F6",
  },
  violet: {
    label: "Neural Violet",
    accentRgb: "139 92 246",
    secondaryRgb: "59 130 246",
    cyanRgb: "192 132 252",
    hex: "#8B5CF6",
  },
  cyan: {
    label: "Hyper Cyan",
    accentRgb: "6 182 212",
    secondaryRgb: "59 130 246",
    cyanRgb: "34 211 238",
    hex: "#06B6D4",
  },
  emerald: {
    label: "Quantum Mint",
    accentRgb: "16 185 129",
    secondaryRgb: "6 182 212",
    cyanRgb: "52 211 153",
    hex: "#10B981",
  },
};

export const FONT_SCALE_MAP: Record<FontSize, { label: string; px: string; scale: string }> = {
  sm: { label: "Compact (14px)", px: "14px", scale: "0.92" },
  md: { label: "Standard (16px)", px: "16px", scale: "1" },
  lg: { label: "Comfortable (18px)", px: "18px", scale: "1.12" },
  xl: { label: "Accessible XL (20px)", px: "20px", scale: "1.24" },
};

export const EXPERIENCE_PRESETS: ExperiencePreset[] = [
  {
    id: "executive-focus",
    name: "Executive Focus",
    tagline: "Compact high-density workspace with concise signal-first hierarchy.",
    badge: "Productivity",
    patch: {
      theme: "dark",
      accentColor: "electric",
      layoutMode: "compact",
      fontSize: "sm",
      highContrast: false,
      reducedMotion: false,
      contentStyle: "concise",
    },
  },
  {
    id: "accessibility-max",
    name: "Accessibility Max",
    tagline: "High-contrast surfaces, XL typography, enhanced focus rings, and zero motion.",
    badge: "WCAG AAA+",
    patch: {
      theme: "dark",
      accentColor: "cyan",
      layoutMode: "simplified",
      fontSize: "xl",
      highContrast: true,
      reducedMotion: true,
      focusIndicators: "enhanced",
      dyslexiaSpacing: true,
      screenReaderHints: true,
    },
  },
  {
    id: "visual-creator",
    name: "Visual Studio",
    tagline: "Rich card-based spatial layout with violet neural gradients and full motion.",
    badge: "Creative",
    patch: {
      theme: "dark",
      accentColor: "violet",
      layoutMode: "card",
      fontSize: "md",
      highContrast: false,
      reducedMotion: false,
      contentStyle: "visual",
    },
  },
  {
    id: "daylight-clarity",
    name: "Daylight Clarity",
    tagline: "Apple-inspired luminous light surface with crisp contrast and balanced spacing.",
    badge: "Light Mode",
    patch: {
      theme: "light",
      accentColor: "electric",
      layoutMode: "card",
      fontSize: "md",
      highContrast: false,
      reducedMotion: false,
      dyslexiaSpacing: false,
    },
  },
];

export const INITIAL_STARTER_EVENTS: SessionEvent[] = [
  {
    id: "evt_init_1",
    type: "page_view",
    label: "Adaptive Engine Initialized",
    detail: "NEXORA loaded your neural interface profile and synced CSS tokens.",
    route: "/",
    timestamp: new Date(Date.now() - 1000 * 60 * 12).toISOString(),
  },
];

const RECOMMENDATION_CATALOG: RecommendationItem[] = [
  {
    id: "rec-studio-morph",
    title: "Real-Time Interface Morphing in Studio",
    summary:
      "Test compact, card-based, and simplified layouts simultaneously while inspecting live design tokens.",
    category: "Adaptive UI",
    matchScore: 98,
    estimatedMinutes: 3,
    tags: ["Adaptive UI", "Design Tokens", "Studio"],
    actionLabel: "Open Adaptive Studio",
    actionRoute: "/studio",
  },
  {
    id: "rec-wcag-audit",
    title: "Activate Enhanced Accessibility Ergonomics",
    summary:
      "Boost contrast, enlarge base typography, and test keyboard focus rings in the Accessibility Center.",
    category: "Accessibility Tech",
    matchScore: 96,
    estimatedMinutes: 2,
    tags: ["Accessibility Tech", "WCAG", "Keyboard Nav"],
    actionLabel: "Open Accessibility Center",
    actionRoute: "/accessibility",
    presetPatch: {
      focusIndicators: "enhanced",
      fontSize: "lg",
    },
  },
  {
    id: "rec-nexa-copilot",
    title: "Run Contextual Strategy Session with NEXA",
    summary:
      "Ask NEXA to tailor your workspace layout, explain architecture choices, or suggest next actions.",
    category: "AI & Automation",
    matchScore: 97,
    estimatedMinutes: 4,
    tags: ["AI & Automation", "NEXA", "Copilot"],
    actionLabel: "Chat with NEXA",
    actionRoute: "/assistant",
  },
  {
    id: "rec-telemetry-split",
    title: "Compare Live Session vs. Benchmark Analytics",
    summary:
      "Inspect real events captured from your clicks alongside platform-wide adaptive engagement metrics.",
    category: "Data Intelligence",
    matchScore: 94,
    estimatedMinutes: 3,
    tags: ["Data Intelligence", "Recharts", "Telemetry"],
    actionLabel: "View Analytics",
    actionRoute: "/analytics",
  },
  {
    id: "rec-compact-preset",
    title: "Switch to Executive Focus Density",
    summary:
      "Apply a compact high-signal layout engineered for rapid scanning and minimal visual distraction.",
    category: "Developer Tools",
    matchScore: 92,
    estimatedMinutes: 1,
    tags: ["Productivity", "Compact", "Developer Tools"],
    actionLabel: "Apply Compact Mode",
    actionRoute: "/studio",
    presetPatch: {
      layoutMode: "compact",
      contentStyle: "concise",
    },
  },
  {
    id: "rec-creative-canvas",
    title: "Explore Violet Spatial Theme & Guided Flow",
    summary:
      "Experience NEXORA's luminous violet accent system paired with card-based visual storytelling.",
    category: "Creative Systems",
    matchScore: 91,
    estimatedMinutes: 2,
    tags: ["Creative Systems", "Themes", "Visual"],
    actionLabel: "Apply Visual Violet",
    actionRoute: "/studio",
    presetPatch: {
      accentColor: "violet",
      layoutMode: "card",
      theme: "dark",
    },
  },
];

export function generatePersonalizedRecommendations(
  prefs: UserPreferences
): RecommendationItem[] {
  return RECOMMENDATION_CATALOG.map((item) => {
    let score = item.matchScore - 8;
    const interestMatches = item.tags.filter((tag) =>
      prefs.interests.includes(tag)
    ).length;
    score += interestMatches * 5;

    if (
      prefs.goals.includes("Accessible Workflows") &&
      item.category === "Accessibility Tech"
    ) {
      score += 6;
    }
    if (
      prefs.goals.includes("Boost Productivity") &&
      (item.category === "AI & Automation" || item.id === "rec-compact-preset")
    ) {
      score += 5;
    }
    if (
      prefs.goals.includes("Real-Time Insights") &&
      item.category === "Data Intelligence"
    ) {
      score += 6;
    }
    if (prefs.highContrast && item.id === "rec-wcag-audit") {
      score += 4;
    }

    return {
      ...item,
      matchScore: Math.min(99, Math.max(76, score)),
    };
  }).sort((a, b) => b.matchScore - a.matchScore);
}

export const DEMO_ANALYTICS_BENCHMARK = {
  dailyActivity: [
    { day: "Mon", sessions: 1420, adaptiveSwitches: 410, nexaQueries: 620 },
    { day: "Tue", sessions: 1680, adaptiveSwitches: 530, nexaQueries: 790 },
    { day: "Wed", sessions: 1940, adaptiveSwitches: 645, nexaQueries: 910 },
    { day: "Thu", sessions: 2210, adaptiveSwitches: 760, nexaQueries: 1080 },
    { day: "Fri", sessions: 2590, adaptiveSwitches: 890, nexaQueries: 1290 },
    { day: "Sat", sessions: 2140, adaptiveSwitches: 720, nexaQueries: 980 },
    { day: "Sun", sessions: 2480, adaptiveSwitches: 840, nexaQueries: 1190 },
  ],
  featureUsage: [
    { feature: "Adaptive Studio", users: 4820, satisfaction: 97 },
    { feature: "NEXA AI", users: 4390, satisfaction: 95 },
    { feature: "Smart Dashboard", users: 5120, satisfaction: 94 },
    { feature: "Accessibility Hub", users: 3180, satisfaction: 99 },
    { feature: "Onboarding DNA", users: 4650, satisfaction: 93 },
  ],
  preferenceDistribution: [
    { name: "Dark Futuristic", value: 64, color: "#3B82F6" },
    { name: "Light Minimal", value: 21, color: "#22D3EE" },
    { name: "High Contrast", value: 15, color: "#8B5CF6" },
  ],
  layoutAdoption: [
    { layout: "Card-Based", share: 48 },
    { layout: "Compact", share: 31 },
    { layout: "Simplified", share: 21 },
  ],
  summaryMetrics: {
    taskCompletionLift: "+42%",
    accessibilityCompliance: "99.4%",
    avgPersonalizationTime: "18s",
    activeAdaptiveProfiles: "14,820",
  },
};
