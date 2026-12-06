"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { MotionConfig } from "framer-motion";
import {
  ACCENT_PALETTES,
  DEFAULT_PREFERENCES,
  FONT_SCALE_MAP,
  INITIAL_STARTER_EVENTS,
} from "@/lib/nexora-data";
import { generateId } from "@/lib/utils";
import type {
  SessionEvent,
  SessionEventType,
  UserPreferences,
} from "@/types/nexora";

const PREFS_STORAGE_KEY = "nexora_user_preferences_v1";
const EVENTS_STORAGE_KEY = "nexora_session_events_v1";
const SESSION_ID_KEY = "nexora_session_id_v1";

interface NexoraContextValue {
  preferences: UserPreferences;
  events: SessionEvent[];
  hydrated: boolean;
  announcement: string;
  persistenceMode: "supabase" | "demo-store";
  updatePreferences: (
    patch: Partial<UserPreferences>,
    reasonLabel?: string
  ) => void;
  resetPreferences: () => void;
  logEvent: (
    type: SessionEventType,
    label: string,
    detail: string,
    route?: string
  ) => void;
  clearEvents: () => void;
  announce: (message: string) => void;
}

const NexoraContext = createContext<NexoraContextValue | null>(null);

function applyDomTokens(prefs: UserPreferences) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const palette = ACCENT_PALETTES[prefs.accentColor] ?? ACCENT_PALETTES.electric;
  const fontScale = FONT_SCALE_MAP[prefs.fontSize] ?? FONT_SCALE_MAP.md;

  root.classList.toggle("dark", prefs.theme === "dark");
  root.classList.toggle("light", prefs.theme === "light");
  root.dataset.theme = prefs.theme;
  root.dataset.layout = prefs.layoutMode;
  root.dataset.contrast = prefs.highContrast ? "high" : "standard";
  root.dataset.motion = prefs.reducedMotion ? "reduced" : "full";
  root.dataset.focus = prefs.focusIndicators;
  root.dataset.dyslexia = prefs.dyslexiaSpacing ? "on" : "off";

  root.style.setProperty("--nexora-accent", palette.accentRgb);
  root.style.setProperty("--nexora-secondary", palette.secondaryRgb);
  root.style.setProperty("--nexora-cyan", palette.cyanRgb);
  root.style.setProperty("--nexora-font-size", fontScale.px);
  root.style.setProperty("--nexora-font-scale", fontScale.scale);

  if (prefs.theme === "dark") {
    if (prefs.highContrast) {
      root.style.setProperty("--nexora-bg", "0 0 0");
      root.style.setProperty("--nexora-surface", "10 12 18");
      root.style.setProperty("--nexora-elevated", "20 24 34");
      root.style.setProperty("--nexora-border", "148 163 184");
      root.style.setProperty("--nexora-text", "255 255 255");
      root.style.setProperty("--nexora-muted", "226 232 240");
    } else {
      root.style.setProperty("--nexora-bg", "5 8 22");
      root.style.setProperty("--nexora-surface", "11 16 33");
      root.style.setProperty("--nexora-elevated", "17 24 49");
      root.style.setProperty("--nexora-border", "51 65 85");
      root.style.setProperty("--nexora-text", "241 245 249");
      root.style.setProperty("--nexora-muted", "148 163 184");
    }
  } else {
    if (prefs.highContrast) {
      root.style.setProperty("--nexora-bg", "255 255 255");
      root.style.setProperty("--nexora-surface", "248 250 252");
      root.style.setProperty("--nexora-elevated", "241 245 249");
      root.style.setProperty("--nexora-border", "30 41 59");
      root.style.setProperty("--nexora-text", "2 6 23");
      root.style.setProperty("--nexora-muted", "51 65 85");
    } else {
      root.style.setProperty("--nexora-bg", "246 248 252");
      root.style.setProperty("--nexora-surface", "255 255 255");
      root.style.setProperty("--nexora-elevated", "238 242 250");
      root.style.setProperty("--nexora-border", "203 213 225");
      root.style.setProperty("--nexora-text", "15 23 42");
      root.style.setProperty("--nexora-muted", "71 85 105");
    }
  }
}

export function NexoraProvider({ children }: { children: React.ReactNode }) {
  const [preferences, setPreferences] =
    useState<UserPreferences>(DEFAULT_PREFERENCES);
  const [events, setEvents] = useState<SessionEvent[]>(INITIAL_STARTER_EVENTS);
  const [hydrated, setHydrated] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const [persistenceMode, setPersistenceMode] = useState<
    "supabase" | "demo-store"
  >("demo-store");

  useEffect(() => {
    let sessionId = DEFAULT_PREFERENCES.sessionId;
    try {
      const existingId = localStorage.getItem(SESSION_ID_KEY);
      if (existingId) {
        sessionId = existingId;
      } else {
        sessionId = generateId("sess");
        localStorage.setItem(SESSION_ID_KEY, sessionId);
      }

      const rawPrefs = localStorage.getItem(PREFS_STORAGE_KEY);
      if (rawPrefs) {
        const parsed = JSON.parse(rawPrefs) as Partial<UserPreferences>;
        const merged = {
          ...DEFAULT_PREFERENCES,
          ...parsed,
          sessionId,
        };
        setPreferences(merged);
        applyDomTokens(merged);
      } else {
        const initPrefs = { ...DEFAULT_PREFERENCES, sessionId };
        setPreferences(initPrefs);
        applyDomTokens(initPrefs);
      }

      const rawEvents = localStorage.getItem(EVENTS_STORAGE_KEY);
      if (rawEvents) {
        const parsedEvents = JSON.parse(rawEvents) as SessionEvent[];
        if (Array.isArray(parsedEvents) && parsedEvents.length > 0) {
          setEvents(parsedEvents);
        }
      }
    } catch {
      applyDomTokens(DEFAULT_PREFERENCES);
    }

    // Check server persistence status cleanly
    fetch(`/api/preferences?sessionId=${encodeURIComponent(sessionId)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.source) {
          setPersistenceMode(data.source);
        }
      })
      .catch(() => {});

    setHydrated(true);
  }, []);

  useEffect(() => {
    applyDomTokens(preferences);
  }, [preferences]);

  const announce = useCallback((message: string) => {
    setAnnouncement("");
    requestAnimationFrame(() => {
      setAnnouncement(message);
    });
  }, []);

  const logEvent = useCallback(
    (
      type: SessionEventType,
      label: string,
      detail: string,
      route?: string
    ) => {
      const currentRoute =
        route ??
        (typeof window !== "undefined" ? window.location.pathname : "/");
      const nextEvent: SessionEvent = {
        id: generateId("evt"),
        type,
        label,
        detail,
        route: currentRoute,
        timestamp: new Date().toISOString(),
      };

      setEvents((prev) => {
        const updated = [nextEvent, ...prev].slice(0, 60);
        try {
          localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(updated));
        } catch {
          // ignore storage quota errors
        }
        return updated;
      });

      fetch("/api/analytics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId: preferences.sessionId,
          event: nextEvent,
        }),
      }).catch(() => {});
    },
    [preferences.sessionId]
  );

  const updatePreferences = useCallback(
    (patch: Partial<UserPreferences>, reasonLabel?: string) => {
      setPreferences((prev) => {
        const next: UserPreferences = {
          ...prev,
          ...patch,
          updatedAt: new Date().toISOString(),
        };
        try {
          localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore storage quota errors
        }
        applyDomTokens(next);

        fetch("/api/preferences", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(next),
        })
          .then((r) => (r.ok ? r.json() : null))
          .then((data) => {
            if (data?.source) setPersistenceMode(data.source);
          })
          .catch(() => {});

        return next;
      });

      if (reasonLabel) {
        logEvent("preference_change", reasonLabel, "Adaptive profile updated.");
        announce(reasonLabel);
      }
    },
    [announce, logEvent]
  );

  const resetPreferences = useCallback(() => {
    setPreferences((prev) => {
      const reset: UserPreferences = {
        ...DEFAULT_PREFERENCES,
        sessionId: prev.sessionId,
        updatedAt: new Date().toISOString(),
      };
      try {
        localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(reset));
      } catch {
        // ignore
      }
      applyDomTokens(reset);
      return reset;
    });
    logEvent(
      "preference_change",
      "Reset to Default Profile",
      "Restored standard dark futuristic configuration."
    );
    announce("Preferences reset to NEXORA defaults.");
  }, [announce, logEvent]);

  const clearEvents = useCallback(() => {
    const base = [
      {
        id: generateId("evt"),
        type: "page_view" as const,
        label: "Session Telemetry Cleared",
        detail: "Fresh live session tracking started.",
        route: "/analytics",
        timestamp: new Date().toISOString(),
      },
    ];
    setEvents(base);
    try {
      localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(base));
    } catch {
      // ignore
    }
    announce("Live session analytics cleared.");
  }, [announce]);

  const value = useMemo<NexoraContextValue>(
    () => ({
      preferences,
      events,
      hydrated,
      announcement,
      persistenceMode,
      updatePreferences,
      resetPreferences,
      logEvent,
      clearEvents,
      announce,
    }),
    [
      preferences,
      events,
      hydrated,
      announcement,
      persistenceMode,
      updatePreferences,
      resetPreferences,
      logEvent,
      clearEvents,
      announce,
    ]
  );

  return (
    <NexoraContext.Provider value={value}>
      <MotionConfig
        reducedMotion={preferences.reducedMotion ? "always" : "user"}
      >
        {children}
        {preferences.screenReaderHints && (
          <div
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="sr-only"
          >
            {announcement}
          </div>
        )}
      </MotionConfig>
    </NexoraContext.Provider>
  );
}

export function useNexora() {
  const ctx = useContext(NexoraContext);
  if (!ctx) {
    throw new Error("useNexora must be used inside a NexoraProvider");
  }
  return ctx;
}
