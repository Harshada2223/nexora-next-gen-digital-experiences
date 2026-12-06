"use client";

import React from "react";
import {
  Check,
  Code2,
  Eye,
  LayoutGrid,
  Moon,
  RotateCcw,
  Sliders,
  Sparkles,
  Sun,
} from "lucide-react";
import { useNexora } from "@/context/NexoraContext";
import {
  ACCENT_PALETTES,
  CONTENT_STYLES,
  EXPERIENCE_PRESETS,
  FONT_SCALE_MAP,
} from "@/lib/nexora-data";
import { cn } from "@/lib/utils";
import type { AccentColor, FontSize, LayoutMode } from "@/types/nexora";

export default function StudioPage() {
  const { preferences, updatePreferences, resetPreferences, logEvent } =
    useNexora();

  const activePalette = ACCENT_PALETTES[preferences.accentColor];

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-nexora-accent/40 bg-nexora-accent/10 px-3 py-1 text-xs font-semibold text-nexora-cyan">
            <Sliders className="h-3.5 w-3.5" />
            <span>Signature Feature • Real-Time Morphing</span>
          </span>
          <h1 className="mt-2 font-display text-3xl font-bold text-nexora-text sm:text-4xl">
            Adaptive Experience Studio
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-nexora-muted">
            Every adjustment below mutates NEXORA&apos;s live DOM tokens,
            layout density, typography, and accessibility behavior across the
            entire platform immediately.
          </p>
        </div>

        <button
          type="button"
          onClick={resetPreferences}
          className="inline-flex items-center gap-2 self-start rounded-xl border border-nexora-border/60 bg-nexora-surface px-4 py-2 text-xs font-semibold text-nexora-text transition hover:border-nexora-cyan"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset to Defaults</span>
        </button>
      </div>

      {/* One-Click Experience Presets */}
      <section aria-label="One-click Experience Presets">
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-nexora-muted">
          Instant Experience Presets
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {EXPERIENCE_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => {
                updatePreferences(preset.patch, `Applied preset: ${preset.name}`);
                logEvent(
                  "studio_preset",
                  `Studio Preset: ${preset.name}`,
                  preset.tagline,
                  "/studio"
                );
              }}
              className="nexora-glass group rounded-2xl p-4 text-left transition hover:border-nexora-cyan/70"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-sm font-bold text-nexora-text group-hover:text-nexora-cyan">
                  {preset.name}
                </span>
                <span className="rounded-full bg-nexora-accent/15 px-2 py-0.5 text-[10px] font-semibold text-nexora-cyan">
                  {preset.badge}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-nexora-muted">
                {preset.tagline}
              </p>
            </button>
          ))}
        </div>
      </section>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Controls Column */}
        <section
          aria-label="Adaptive Controls"
          className="nexora-glass space-y-6 rounded-3xl p-6 lg:col-span-5"
        >
          {/* Theme */}
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-nexora-muted">
              1. Surface Theme
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() =>
                  updatePreferences({ theme: "dark" }, "Switched to Dark Mode")
                }
                className={cn(
                  "inline-flex items-center justify-center gap-2 rounded-xl border py-2.5 text-sm font-semibold transition",
                  preferences.theme === "dark"
                    ? "border-nexora-cyan bg-nexora-accent text-white"
                    : "border-nexora-border/60 bg-nexora-bg/60 text-nexora-text"
                )}
              >
                <Moon className="h-4 w-4" />
                <span>Dark Futuristic</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  updatePreferences({ theme: "light" }, "Switched to Light Mode")
                }
                className={cn(
                  "inline-flex items-center justify-center gap-2 rounded-xl border py-2.5 text-sm font-semibold transition",
                  preferences.theme === "light"
                    ? "border-nexora-cyan bg-nexora-accent text-white"
                    : "border-nexora-border/60 bg-nexora-bg/60 text-nexora-text"
                )}
              >
                <Sun className="h-4 w-4" />
                <span>Light Minimal</span>
              </button>
            </div>
          </div>

          {/* Accent Palette */}
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-nexora-muted">
              2. Neural Accent Palette
            </p>
            <div className="grid grid-cols-2 gap-2">
              {(Object.keys(ACCENT_PALETTES) as AccentColor[]).map((key) => {
                const pal = ACCENT_PALETTES[key];
                const active = preferences.accentColor === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() =>
                      updatePreferences(
                        { accentColor: key },
                        `Changed accent to ${pal.label}`
                      )
                    }
                    className={cn(
                      "flex items-center justify-between rounded-xl border px-3 py-2 text-xs font-semibold transition",
                      active
                        ? "border-nexora-cyan bg-nexora-accent/15 text-nexora-text"
                        : "border-nexora-border/50 bg-nexora-bg/50 text-nexora-muted"
                    )}
                  >
                    <span className="inline-flex items-center gap-2">
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: pal.hex }}
                      />
                      {pal.label}
                    </span>
                    {active && <Check className="h-3.5 w-3.5 text-nexora-cyan" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Layout Architecture */}
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-nexora-muted">
              3. Layout Architecture
            </p>
            <div className="grid grid-cols-3 gap-2">
              {(["card", "compact", "simplified"] as LayoutMode[]).map(
                (mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() =>
                      updatePreferences(
                        { layoutMode: mode },
                        `Changed layout to ${mode}`
                      )
                    }
                    className={cn(
                      "rounded-xl border px-3 py-2.5 text-xs font-semibold capitalize transition",
                      preferences.layoutMode === mode
                        ? "border-nexora-cyan bg-nexora-accent text-white"
                        : "border-nexora-border/50 bg-nexora-bg/50 text-nexora-muted"
                    )}
                  >
                    {mode}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Font Size */}
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-nexora-muted">
              4. Global Typography Scale
            </p>
            <div className="grid grid-cols-2 gap-2">
              {(Object.keys(FONT_SCALE_MAP) as FontSize[]).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() =>
                    updatePreferences(
                      { fontSize: sz },
                      `Set font scale to ${FONT_SCALE_MAP[sz].label}`
                    )
                  }
                  className={cn(
                    "rounded-xl border px-3 py-2 text-xs font-semibold transition",
                    preferences.fontSize === sz
                      ? "border-nexora-cyan bg-nexora-accent text-white"
                      : "border-nexora-border/50 bg-nexora-bg/50 text-nexora-muted"
                  )}
                >
                  {FONT_SCALE_MAP[sz].label}
                </button>
              ))}
            </div>
          </div>

          {/* Content Style & Toggles */}
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-nexora-muted">
              5. Content Tone &amp; Accessibility Overlays
            </p>
            <div className="mb-3 grid grid-cols-2 gap-2">
              {CONTENT_STYLES.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() =>
                    updatePreferences(
                      { contentStyle: st.id },
                      `Set content style to ${st.id}`
                    )
                  }
                  className={cn(
                    "rounded-xl border px-3 py-2 text-left text-xs font-medium transition",
                    preferences.contentStyle === st.id
                      ? "border-nexora-cyan bg-nexora-accent/15 text-nexora-text"
                      : "border-nexora-border/50 bg-nexora-bg/50 text-nexora-muted"
                  )}
                >
                  {st.label}
                </button>
              ))}
            </div>

            <div className="space-y-2">
              {[
                {
                  label: "High-Contrast Mode",
                  checked: preferences.highContrast,
                  toggle: () =>
                    updatePreferences(
                      { highContrast: !preferences.highContrast },
                      `Toggled High Contrast`
                    ),
                },
                {
                  label: "Reduced Motion",
                  checked: preferences.reducedMotion,
                  toggle: () =>
                    updatePreferences(
                      { reducedMotion: !preferences.reducedMotion },
                      `Toggled Reduced Motion`
                    ),
                },
                {
                  label: "Dyslexia-Friendly Spacing",
                  checked: preferences.dyslexiaSpacing,
                  toggle: () =>
                    updatePreferences(
                      { dyslexiaSpacing: !preferences.dyslexiaSpacing },
                      `Toggled Readability Spacing`
                    ),
                },
              ].map((sw) => (
                <button
                  key={sw.label}
                  type="button"
                  role="switch"
                  aria-checked={sw.checked}
                  onClick={sw.toggle}
                  className="flex w-full items-center justify-between rounded-xl border border-nexora-border/50 bg-nexora-bg/50 px-3.5 py-2.5 text-xs font-medium text-nexora-text"
                >
                  <span>{sw.label}</span>
                  <span
                    className={cn(
                      "rounded-md px-2 py-0.5 font-mono text-[11px] font-bold",
                      sw.checked
                        ? "bg-nexora-cyan text-slate-950"
                        : "bg-nexora-elevated text-nexora-muted"
                    )}
                  >
                    {sw.checked ? "ON" : "OFF"}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Live Adaptive Preview + Token Inspector */}
        <section
          aria-label="Live Interactive Morph Canvas"
          className="space-y-6 lg:col-span-7"
        >
          <div className="nexora-glass nexora-card-pad rounded-3xl p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Eye className="h-4 w-4 text-nexora-cyan" />
                <h2 className="font-display text-lg font-bold text-nexora-text">
                  Live Workspace Preview
                </h2>
              </div>
              <span className="rounded-full bg-nexora-accent/15 px-3 py-1 font-mono text-[11px] text-nexora-cyan">
                {preferences.layoutMode.toUpperCase()} •{" "}
                {preferences.theme.toUpperCase()} •{" "}
                {preferences.fontSize.toUpperCase()}
              </span>
            </div>

            {/* Adaptive Cards reacting in real time */}
            <div
              className={cn(
                "grid gap-4",
                preferences.layoutMode === "compact"
                  ? "sm:grid-cols-3 gap-2.5"
                  : preferences.layoutMode === "simplified"
                    ? "grid-cols-1 gap-4"
                    : "sm:grid-cols-2 gap-4"
              )}
            >
              {[
                {
                  title: "Adaptive Content Hierarchy",
                  metric: "98.4%",
                  desc:
                    preferences.contentStyle === "concise"
                      ? "High-signal metric view active."
                      : "Automatically rearranges card spacing, typography scale, and visual chrome based on your live ergonomics.",
                },
                {
                  title: "Cognitive Load Reduction",
                  metric: preferences.layoutMode === "simplified" ? "Minimal" : "Balanced",
                  desc:
                    preferences.layoutMode === "simplified"
                      ? "Secondary ambient layers hidden for uninterrupted focus."
                      : "Ambient grids and gradient glass cards active for spatial clarity.",
                },
                {
                  title: "Accessibility Readiness",
                  metric: preferences.highContrast ? "AAA+" : "AA",
                  desc: `Font ${FONT_SCALE_MAP[preferences.fontSize].px}, Focus ${preferences.focusIndicators}, Motion ${preferences.reducedMotion ? "Reduced" : "Full"}.`,
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="nexora-card-pad rounded-2xl border border-nexora-border/60 bg-nexora-bg/75 p-4"
                >
                  <div className="flex items-center justify-between">
                    <LayoutGrid className="h-4 w-4 text-nexora-cyan" />
                    <span className="font-mono text-xs font-bold text-nexora-cyan">
                      {card.metric}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-sm font-semibold text-nexora-text">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-nexora-muted">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Live CSS Token Inspector */}
          <div className="nexora-glass rounded-3xl p-6">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Code2 className="h-4 w-4 text-nexora-cyan" />
                <h2 className="font-display text-base font-bold text-nexora-text">
                  Live Adaptive CSS Token Output
                </h2>
              </div>
              <Sparkles className="h-4 w-4 text-nexora-secondary" />
            </div>
            <pre className="overflow-x-auto rounded-2xl border border-nexora-border/50 bg-nexora-bg/90 p-4 font-mono text-xs leading-relaxed text-nexora-cyan">
{`:root[data-theme="${preferences.theme}"][data-layout="${preferences.layoutMode}"] {
  --nexora-accent: ${activePalette.accentRgb}; /* ${activePalette.label} */
  --nexora-font-size: ${FONT_SCALE_MAP[preferences.fontSize].px};
  --nexora-contrast: ${preferences.highContrast ? "high" : "standard"};
  --nexora-motion: ${preferences.reducedMotion ? "reduced" : "full"};
  --nexora-focus: ${preferences.focusIndicators};
  --nexora-dyslexia-spacing: ${preferences.dyslexiaSpacing ? "on" : "off"};
}`}
            </pre>
          </div>
        </section>
      </div>
    </div>
  );
}
