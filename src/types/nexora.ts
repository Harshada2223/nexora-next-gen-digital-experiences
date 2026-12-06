export type ThemeMode = "dark" | "light";
export type AccentColor = "electric" | "violet" | "cyan" | "emerald";
export type FontSize = "sm" | "md" | "lg" | "xl";
export type LayoutMode = "card" | "compact" | "simplified";
export type ContentStyle = "concise" | "visual" | "deep-dive" | "guided";
export type FocusIndicatorMode = "standard" | "enhanced";

export interface UserPreferences {
  sessionId: string;
  name: string;
  role: string;
  interests: string[];
  goals: string[];
  contentStyle: ContentStyle;
  theme: ThemeMode;
  accentColor: AccentColor;
  fontSize: FontSize;
  highContrast: boolean;
  reducedMotion: boolean;
  layoutMode: LayoutMode;
  focusIndicators: FocusIndicatorMode;
  dyslexiaSpacing: boolean;
  screenReaderHints: boolean;
  onboardingCompleted: boolean;
  updatedAt: string;
}

export type SessionEventType =
  | "page_view"
  | "preference_change"
  | "assistant_query"
  | "recommendation_action"
  | "studio_preset"
  | "onboarding_complete"
  | "accessibility_toggle";

export interface SessionEvent {
  id: string;
  type: SessionEventType;
  label: string;
  detail: string;
  route: string;
  timestamp: string;
}

export interface RecommendationItem {
  id: string;
  title: string;
  summary: string;
  category: string;
  matchScore: number;
  estimatedMinutes: number;
  tags: string[];
  actionLabel: string;
  actionRoute: string;
  presetPatch?: Partial<UserPreferences>;
}

export interface AssistantAction {
  label: string;
  route?: string;
  presetPatch?: Partial<UserPreferences>;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  mode?: "demo" | "live-ai";
  actions?: AssistantAction[];
}

export interface ExperiencePreset {
  id: string;
  name: string;
  tagline: string;
  badge: string;
  patch: Partial<UserPreferences>;
}
