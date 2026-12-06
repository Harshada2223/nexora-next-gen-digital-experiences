"use client";

import React, { useState } from "react";
import {
  Accessibility,
  CheckCircle2,
  Eye,
  Keyboard,
  Sparkles,
  Type,
  Volume2,
} from "lucide-react";
import { useNexora } from "@/context/NexoraContext";
import { FONT_SCALE_MAP } from "@/lib/nexora-data";
import { cn } from "@/lib/utils";
import type { FontSize } from "@/types/nexora";

export default function AccessibilityPage() {
  const { preferences, updatePreferences, announce, logEvent } = useNexora();
  const [sampleTriggered, setSampleTriggered] = useState(
    "No keyboard test action triggered yet."
  );

  function toggleSetting(
    key: "highContrast" | "reducedMotion" | "dyslexiaSpacing" | "screenReaderHints",
    label: string
  ) {
    const nextValue = !preferences[key];
    updatePreferences(
      { [key]: nextValue },
      `${nextValue ? "Enabled" : "Disabled"} ${label}`
    );
    logEvent(
      "accessibility_toggle",
      `${label}: ${nextValue ? "ON" : "OFF"}`,
      "Updated via Accessibility Center.",
      "/accessibility"
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-nexora-accent/40 bg-nexora-accent/10 px-3 py-1 text-xs font-semibold text-nexora-cyan">
            <Accessibility className="h-3.5 w-3.5" />
            <span>WCAG-First Architecture</span>
          </span>
          <h1 className="mt-2 font-display text-3xl font-bold text-nexora-text sm:text-4xl">
            Accessibility &amp; Ergonomics Center
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-nexora-muted">
            Adjust typography scale, high-contrast surfaces, reduced motion,
            keyboard focus outlines, readability spacing, and screen-reader live
            announcements.
          </p>
        </div>

        <div className="rounded-2xl border border-nexora-cyan/50 bg-nexora-elevated/90 px-4 py-2.5 text-xs text-nexora-text">
          <p className="font-semibold text-nexora-cyan">Active Ergonomics Profile</p>
          <p className="font-mono text-[11px] text-nexora-text">
            {FONT_SCALE_MAP[preferences.fontSize].px} •{" "}
            {preferences.highContrast ? "High Contrast" : "Standard"} •{" "}
            {preferences.focusIndicators} focus
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Font Resizing & Readability */}
        <section className="nexora-glass space-y-5 rounded-3xl p-6 lg:col-span-6">
          <div className="flex items-center gap-2.5">
            <Type className="h-5 w-5 text-nexora-cyan" />
            <h2 className="font-display text-lg font-bold text-nexora-text">
              Font Resizing &amp; Readability
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {(Object.keys(FONT_SCALE_MAP) as FontSize[]).map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => {
                  updatePreferences(
                    { fontSize: sz },
                    `Set font size to ${FONT_SCALE_MAP[sz].label}`
                  );
                  logEvent(
                    "accessibility_toggle",
                    `Font Scale ${sz.toUpperCase()}`,
                    FONT_SCALE_MAP[sz].px,
                    "/accessibility"
                  );
                }}
                className={cn(
                  "rounded-xl border px-3 py-2.5 text-xs font-semibold transition",
                  preferences.fontSize === sz
                    ? "border-nexora-cyan bg-nexora-accent text-white"
                    : "border-nexora-border/60 bg-nexora-bg/60 text-nexora-text"
                )}
              >
                {FONT_SCALE_MAP[sz].label}
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-nexora-border/60 bg-nexora-bg/70 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-nexora-cyan">
              Live Typography Sample
            </p>
            <p className="mt-2 text-base leading-relaxed text-nexora-text">
              NEXORA adapts letter spacing, line height, and root font scale
              across every route so long-form guidance and dashboard metrics
              remain effortless to scan.
            </p>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              role="switch"
              aria-checked={preferences.dyslexiaSpacing}
              onClick={() =>
                toggleSetting("dyslexiaSpacing", "Readability Spacing")
              }
              className="flex w-full items-center justify-between rounded-2xl border border-nexora-border/60 bg-nexora-bg/60 p-4 text-left"
            >
              <div>
                <p className="text-sm font-semibold text-nexora-text">
                  Dyslexia-Friendly Letter &amp; Line Spacing
                </p>
                <p className="text-xs text-nexora-muted">
                  Increases character tracking and line height across body copy
                </p>
              </div>
              <span className="font-mono text-xs font-bold text-nexora-cyan">
                {preferences.dyslexiaSpacing ? "ON" : "OFF"}
              </span>
            </button>
          </div>
        </section>

        {/* Contrast, Motion & Screen Reader */}
        <section className="nexora-glass space-y-4 rounded-3xl p-6 lg:col-span-6">
          <div className="flex items-center gap-2.5">
            <Eye className="h-5 w-5 text-nexora-cyan" />
            <h2 className="font-display text-lg font-bold text-nexora-text">
              Visual Contrast, Motion &amp; ARIA Feedback
            </h2>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={preferences.highContrast}
            onClick={() => toggleSetting("highContrast", "High-Contrast Mode")}
            className={cn(
              "flex w-full items-center justify-between rounded-2xl border p-4 text-left transition",
              preferences.highContrast
                ? "border-nexora-cyan bg-nexora-accent/15"
                : "border-nexora-border/60 bg-nexora-bg/60"
            )}
          >
            <div>
              <p className="text-sm font-semibold text-nexora-text">
                High-Contrast Mode
              </p>
              <p className="text-xs text-nexora-muted">
                Eliminates translucent blur and enforces sharp high-contrast borders
              </p>
            </div>
            <span className="font-mono text-xs font-bold text-nexora-cyan">
              {preferences.highContrast ? "ACTIVE" : "OFF"}
            </span>
          </button>

          <button
            type="button"
            role="switch"
            aria-checked={preferences.reducedMotion}
            onClick={() => toggleSetting("reducedMotion", "Reduced Motion")}
            className={cn(
              "flex w-full items-center justify-between rounded-2xl border p-4 text-left transition",
              preferences.reducedMotion
                ? "border-nexora-cyan bg-nexora-accent/15"
                : "border-nexora-border/60 bg-nexora-bg/60"
            )}
          >
            <div>
              <p className="text-sm font-semibold text-nexora-text">
                Reduced Motion Preference
              </p>
              <p className="text-xs text-nexora-muted">
                Suppresses decorative transitions and sets Framer Motion to reduced
              </p>
            </div>
            <span className="font-mono text-xs font-bold text-nexora-cyan">
              {preferences.reducedMotion ? "ACTIVE" : "OFF"}
            </span>
          </button>

          <button
            type="button"
            role="switch"
            aria-checked={preferences.screenReaderHints}
            onClick={() =>
              toggleSetting("screenReaderHints", "Screen Reader Announcements")
            }
            className={cn(
              "flex w-full items-center justify-between rounded-2xl border p-4 text-left transition",
              preferences.screenReaderHints
                ? "border-nexora-cyan bg-nexora-accent/15"
                : "border-nexora-border/60 bg-nexora-bg/60"
            )}
          >
            <div>
              <p className="text-sm font-semibold text-nexora-text">
                Screen-Reader Live Region Hints
              </p>
              <p className="text-xs text-nexora-muted">
                Announces layout and accessibility changes via aria-live=&ldquo;polite&rdquo;
              </p>
            </div>
            <span className="font-mono text-xs font-bold text-nexora-cyan">
              {preferences.screenReaderHints ? "ACTIVE" : "OFF"}
            </span>
          </button>

          <div className="rounded-2xl border border-nexora-border/50 bg-nexora-bg/70 p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-nexora-text">
                <Volume2 className="h-4 w-4 text-nexora-cyan" />
                <span>Test ARIA Live Announcer</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  const msg = `NEXORA status check: ${preferences.theme} mode, ${preferences.layoutMode} layout, font ${preferences.fontSize.toUpperCase()}.`;
                  announce(msg);
                  setSampleTriggered(msg);
                }}
                className="rounded-xl bg-nexora-accent px-3 py-1.5 text-xs font-semibold text-white"
              >
                Trigger Announcement
              </button>
            </div>
            <p className="mt-2 font-mono text-[11px] text-nexora-muted">
              Last announcement: {sampleTriggered}
            </p>
          </div>
        </section>
      </div>

      {/* Keyboard Navigation & Focus Indicator Playground */}
      <section className="nexora-glass rounded-3xl p-6 sm:p-8">
        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <Keyboard className="h-5 w-5 text-nexora-cyan" />
            <div>
              <h2 className="font-display text-lg font-bold text-nexora-text">
                Keyboard Navigation &amp; Focus Indicator Playground
              </h2>
              <p className="text-xs text-nexora-muted">
                Press <kbd className="rounded border border-nexora-border px-1.5 py-0.5 font-mono text-[11px]">Tab</kbd>{" "}
                across these interactive controls to compare Standard vs Enhanced focus rings.
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            {(["standard", "enhanced"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() =>
                  updatePreferences(
                    { focusIndicators: mode },
                    `Focus indicators set to ${mode}`
                  )
                }
                className={cn(
                  "rounded-xl border px-3.5 py-2 text-xs font-semibold capitalize transition",
                  preferences.focusIndicators === mode
                    ? "border-nexora-cyan bg-nexora-accent text-white"
                    : "border-nexora-border/60 bg-nexora-bg/60 text-nexora-text"
                )}
              >
                {mode} Focus Ring
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-4">
          {[
            "Primary Keyboard Action",
            "Inspect Skip-to-Content",
            "Verify Contrast Outline",
            "Activate Simplified Layout",
          ].map((label, idx) => (
            <button
              key={label}
              type="button"
              onClick={() => {
                setSampleTriggered(`Keyboard activated: ${label}`);
                if (idx === 3) {
                  updatePreferences(
                    { layoutMode: "simplified" },
                    "Activated Simplified Layout from Keyboard Playground"
                  );
                }
              }}
              className="flex items-center justify-between rounded-2xl border border-nexora-border/60 bg-nexora-bg/70 px-4 py-3 text-left text-xs font-semibold text-nexora-text transition hover:border-nexora-cyan"
            >
              <span>{label}</span>
              <CheckCircle2 className="h-4 w-4 text-nexora-cyan" />
            </button>
          ))}
        </div>

        <div className="mt-4 flex items-center gap-2 text-xs text-nexora-cyan">
          <Sparkles className="h-4 w-4" />
          <span>{sampleTriggered}</span>
        </div>
      </section>
    </div>
  );
}
