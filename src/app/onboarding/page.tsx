"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { useNexora } from "@/context/NexoraContext";
import {
  ACCENT_PALETTES,
  CONTENT_STYLES,
  FONT_SCALE_MAP,
  GOAL_OPTIONS,
  INTEREST_OPTIONS,
} from "@/lib/nexora-data";
import { cn } from "@/lib/utils";
import type {
  AccentColor,
  ContentStyle,
  FontSize,
  LayoutMode,
  ThemeMode,
} from "@/types/nexora";

const TOTAL_STEPS = 4;

export default function OnboardingPage() {
  const router = useRouter();
  const { preferences, updatePreferences, logEvent } = useNexora();

  const [step, setStep] = useState(1);
  const [name, setName] = useState(preferences.name);
  const [role, setRole] = useState(preferences.role);
  const [interests, setInterests] = useState<string[]>(preferences.interests);
  const [goals, setGoals] = useState<string[]>(preferences.goals);
  const [contentStyle, setContentStyle] = useState<ContentStyle>(
    preferences.contentStyle
  );
  const [theme, setTheme] = useState<ThemeMode>(preferences.theme);
  const [accentColor, setAccentColor] = useState<AccentColor>(
    preferences.accentColor
  );
  const [fontSize, setFontSize] = useState<FontSize>(preferences.fontSize);
  const [highContrast, setHighContrast] = useState(preferences.highContrast);
  const [reducedMotion, setReducedMotion] = useState(preferences.reducedMotion);
  const [layoutMode, setLayoutMode] = useState<LayoutMode>(
    preferences.layoutMode
  );
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function toggleItem(list: string[], value: string, setter: (v: string[]) => void) {
    if (list.includes(value)) {
      setter(list.filter((item) => item !== value));
    } else {
      setter([...list, value]);
    }
    setError("");
  }

  function validateStep(current: number): boolean {
    if (current === 1) {
      if (!name.trim()) {
        setError("Please enter your name or display alias to personalize NEXORA.");
        return false;
      }
      if (goals.length === 0) {
        setError("Select at least one digital experience goal.");
        return false;
      }
    }
    if (current === 2 && interests.length === 0) {
      setError("Select at least one area of interest for AI recommendations.");
      return false;
    }
    setError("");
    return true;
  }

  function handleNext() {
    if (!validateStep(step)) return;
    if (step < TOTAL_STEPS) {
      setStep((s) => s + 1);
    }
  }

  function handleComplete() {
    if (!validateStep(step)) return;
    setSaving(true);

    updatePreferences(
      {
        name: name.trim(),
        role: role.trim() || "Digital Innovator",
        interests,
        goals,
        contentStyle,
        theme,
        accentColor,
        fontSize,
        highContrast,
        reducedMotion,
        layoutMode,
        onboardingCompleted: true,
      },
      `Completed personalized onboarding for ${name.trim()}`
    );

    logEvent(
      "onboarding_complete",
      "Onboarding DNA Saved",
      `${interests.length} interests, ${goals.length} goals, ${layoutMode} layout.`,
      "/onboarding"
    );

    setTimeout(() => {
      router.push("/dashboard");
    }, 300);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-nexora-accent/40 bg-nexora-accent/10 px-3 py-1 text-xs font-semibold text-nexora-cyan">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Personalized Onboarding</span>
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold text-nexora-text sm:text-4xl">
            Craft Your Adaptive Experience DNA
          </h1>
          <p className="mt-1 text-sm text-nexora-muted">
            Every choice immediately tunes your Smart Dashboard, NEXA assistant,
            and global UI ergonomics.
          </p>
        </div>

        <div className="text-right">
          <p className="font-mono text-xs text-nexora-cyan">
            Step {step} of {TOTAL_STEPS}
          </p>
          <div className="mt-1.5 h-2 w-44 overflow-hidden rounded-full bg-nexora-elevated">
            <div
              className="h-full rounded-full bg-gradient-to-r from-nexora-accent to-nexora-cyan transition-all"
              style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Main Wizard Card */}
        <div className="nexora-glass rounded-3xl p-6 sm:p-8 lg:col-span-8">
          {error && (
            <div
              role="alert"
              className="mb-5 rounded-xl border border-rose-500/50 bg-rose-500/10 px-4 py-3 text-sm text-rose-300"
            >
              {error}
            </div>
          )}

          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-xl font-semibold text-nexora-text">
                  1. Identity &amp; Digital Experience Goals
                </h2>
                <p className="mt-1 text-sm text-nexora-muted">
                  Tell NEXORA who you are and what outcomes matter most.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="onboard-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-nexora-muted"
                  >
                    Your Name *
                  </label>
                  <input
                    id="onboard-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setError("");
                    }}
                    placeholder="e.g., Aarav, Maya, Jordan"
                    className="w-full rounded-xl border border-nexora-border/60 bg-nexora-bg/70 px-4 py-2.5 text-sm text-nexora-text focus:border-nexora-cyan focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="onboard-role"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-nexora-muted"
                  >
                    Primary Role
                  </label>
                  <input
                    id="onboard-role"
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="e.g., Product Designer, Student, Founder"
                    className="w-full rounded-xl border border-nexora-border/60 bg-nexora-bg/70 px-4 py-2.5 text-sm text-nexora-text focus:border-nexora-cyan focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-nexora-muted">
                  Select Your Goals *
                </p>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {GOAL_OPTIONS.map((goal) => {
                    const active = goals.includes(goal);
                    return (
                      <button
                        key={goal}
                        type="button"
                        onClick={() => toggleItem(goals, goal, setGoals)}
                        className={cn(
                          "flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-medium transition",
                          active
                            ? "border-nexora-cyan bg-nexora-accent/15 text-nexora-text"
                            : "border-nexora-border/50 bg-nexora-bg/50 text-nexora-muted hover:text-nexora-text"
                        )}
                      >
                        <span>{goal}</span>
                        {active && <Check className="h-4 w-4 text-nexora-cyan" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-xl font-semibold text-nexora-text">
                  2. Core Interests &amp; Focus Domains
                </h2>
                <p className="mt-1 text-sm text-nexora-muted">
                  Used by NEXA and the Smart Dashboard to rank relevant workflows.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {INTEREST_OPTIONS.map((item) => {
                  const active = interests.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleItem(interests, item.id, setInterests)}
                      className={cn(
                        "rounded-2xl border p-4 text-left transition",
                        active
                          ? "border-nexora-cyan bg-nexora-accent/15"
                          : "border-nexora-border/50 bg-nexora-bg/50 hover:border-nexora-accent/40"
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display text-sm font-semibold text-nexora-text">
                          {item.id}
                        </span>
                        {active && (
                          <CheckCircle2 className="h-4 w-4 text-nexora-cyan" />
                        )}
                      </div>
                      <p className="mt-1.5 text-xs text-nexora-muted">
                        {item.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-xl font-semibold text-nexora-text">
                  3. Content Style &amp; Visual Theme
                </h2>
                <p className="mt-1 text-sm text-nexora-muted">
                  Choose how NEXORA presents information and which visual surface
                  feels best.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {CONTENT_STYLES.map((style) => (
                  <button
                    key={style.id}
                    type="button"
                    onClick={() => setContentStyle(style.id)}
                    className={cn(
                      "rounded-2xl border p-4 text-left transition",
                      contentStyle === style.id
                        ? "border-nexora-cyan bg-nexora-accent/15"
                        : "border-nexora-border/50 bg-nexora-bg/50 hover:border-nexora-accent/40"
                    )}
                  >
                    <p className="font-display text-sm font-semibold text-nexora-text">
                      {style.label}
                    </p>
                    <p className="mt-1 text-xs text-nexora-muted">
                      {style.description}
                    </p>
                    <p className="mt-2 font-mono text-[11px] text-nexora-cyan">
                      {style.sample}
                    </p>
                  </button>
                ))}
              </div>

              <div className="grid gap-4 pt-2 sm:grid-cols-2">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-nexora-muted">
                    Preferred Theme
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {(["dark", "light"] as ThemeMode[]).map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => {
                          setTheme(t);
                          updatePreferences({ theme: t });
                        }}
                        className={cn(
                          "rounded-xl border px-4 py-2.5 text-sm font-medium capitalize transition",
                          theme === t
                            ? "border-nexora-cyan bg-nexora-accent text-white"
                            : "border-nexora-border/50 bg-nexora-bg/50 text-nexora-text"
                        )}
                      >
                        {t} Mode
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-nexora-muted">
                    Accent Aura
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {(Object.keys(ACCENT_PALETTES) as AccentColor[]).map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => {
                          setAccentColor(c);
                          updatePreferences({ accentColor: c });
                        }}
                        className={cn(
                          "inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition",
                          accentColor === c
                            ? "border-nexora-cyan bg-nexora-accent/15 text-nexora-text"
                            : "border-nexora-border/50 bg-nexora-bg/50 text-nexora-muted"
                        )}
                      >
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: ACCENT_PALETTES[c].hex }}
                        />
                        <span>{ACCENT_PALETTES[c].label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-xl font-semibold text-nexora-text">
                  4. Accessibility &amp; Layout Ergonomics
                </h2>
                <p className="mt-1 text-sm text-nexora-muted">
                  Fine-tune readability, contrast, motion, and structural density.
                </p>
              </div>

              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-nexora-muted">
                  Layout Density
                </p>
                <div className="grid gap-2 sm:grid-cols-3">
                  {(["card", "compact", "simplified"] as LayoutMode[]).map(
                    (mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => {
                          setLayoutMode(mode);
                          updatePreferences({ layoutMode: mode });
                        }}
                        className={cn(
                          "rounded-xl border px-4 py-3 text-left text-sm font-medium capitalize transition",
                          layoutMode === mode
                            ? "border-nexora-cyan bg-nexora-accent/15 text-nexora-text"
                            : "border-nexora-border/50 bg-nexora-bg/50 text-nexora-muted"
                        )}
                      >
                        {mode}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-nexora-muted">
                  Typography Scale
                </p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {(Object.keys(FONT_SCALE_MAP) as FontSize[]).map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => {
                        setFontSize(size);
                        updatePreferences({ fontSize: size });
                      }}
                      className={cn(
                        "rounded-xl border px-3 py-2.5 text-xs font-medium transition",
                        fontSize === size
                          ? "border-nexora-cyan bg-nexora-accent text-white"
                          : "border-nexora-border/50 bg-nexora-bg/50 text-nexora-text"
                      )}
                    >
                      {FONT_SCALE_MAP[size].label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  role="switch"
                  aria-checked={highContrast}
                  onClick={() => {
                    const next = !highContrast;
                    setHighContrast(next);
                    updatePreferences({ highContrast: next });
                  }}
                  className={cn(
                    "flex items-center justify-between rounded-2xl border p-4 text-left transition",
                    highContrast
                      ? "border-nexora-cyan bg-nexora-accent/15"
                      : "border-nexora-border/50 bg-nexora-bg/50"
                  )}
                >
                  <div>
                    <p className="text-sm font-semibold text-nexora-text">
                      High-Contrast Mode
                    </p>
                    <p className="text-xs text-nexora-muted">
                      Crisp borders &amp; maximum legibility
                    </p>
                  </div>
                  <span className="font-mono text-xs font-bold text-nexora-cyan">
                    {highContrast ? "ON" : "OFF"}
                  </span>
                </button>

                <button
                  type="button"
                  role="switch"
                  aria-checked={reducedMotion}
                  onClick={() => {
                    const next = !reducedMotion;
                    setReducedMotion(next);
                    updatePreferences({ reducedMotion: next });
                  }}
                  className={cn(
                    "flex items-center justify-between rounded-2xl border p-4 text-left transition",
                    reducedMotion
                      ? "border-nexora-cyan bg-nexora-accent/15"
                      : "border-nexora-border/50 bg-nexora-bg/50"
                  )}
                >
                  <div>
                    <p className="text-sm font-semibold text-nexora-text">
                      Reduced Motion
                    </p>
                    <p className="text-xs text-nexora-muted">
                      Minimizes transitions &amp; animations
                    </p>
                  </div>
                  <span className="font-mono text-xs font-bold text-nexora-cyan">
                    {reducedMotion ? "ON" : "OFF"}
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* Footer Navigation */}
          <div className="mt-8 flex items-center justify-between border-t border-nexora-border/40 pt-6">
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              disabled={step === 1}
              className="inline-flex items-center gap-2 rounded-xl border border-nexora-border/60 px-4 py-2.5 text-sm font-medium text-nexora-text transition hover:bg-nexora-elevated disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Previous</span>
            </button>

            {step < TOTAL_STEPS ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-nexora-accent to-nexora-secondary px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-nexora-accent/25"
              >
                <span>Continue</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleComplete}
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-nexora-accent to-nexora-cyan px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-nexora-accent/30"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>
                  {saving ? "Personalizing..." : "Launch Smart Dashboard"}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Live DNA Summary Sidebar */}
        <aside className="nexora-glass h-fit rounded-3xl p-6 lg:col-span-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-nexora-cyan">
            Live Preference DNA
          </p>
          <h3 className="mt-1 font-display text-lg font-bold text-nexora-text">
            {name.trim() || "Explorer"}
          </h3>
          <p className="text-xs text-nexora-muted">
            {role.trim() || "Digital Innovator"}
          </p>

          <div className="mt-5 space-y-4 text-xs">
            <div>
              <p className="mb-1.5 font-semibold text-nexora-muted">Goals</p>
              <div className="flex flex-wrap gap-1.5">
                {goals.map((g) => (
                  <span
                    key={g}
                    className="rounded-lg bg-nexora-elevated px-2.5 py-1 text-nexora-text"
                  >
                    {g}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-1.5 font-semibold text-nexora-muted">
                Interests
              </p>
              <div className="flex flex-wrap gap-1.5">
                {interests.map((i) => (
                  <span
                    key={i}
                    className="rounded-lg border border-nexora-accent/40 bg-nexora-accent/10 px-2.5 py-1 text-nexora-cyan"
                  >
                    {i}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 border-t border-nexora-border/40 pt-4">
              <div className="rounded-xl bg-nexora-bg/60 p-2.5">
                <p className="text-[10px] uppercase text-nexora-muted">Style</p>
                <p className="font-semibold capitalize text-nexora-text">
                  {contentStyle}
                </p>
              </div>
              <div className="rounded-xl bg-nexora-bg/60 p-2.5">
                <p className="text-[10px] uppercase text-nexora-muted">
                  Layout
                </p>
                <p className="font-semibold capitalize text-nexora-text">
                  {layoutMode}
                </p>
              </div>
              <div className="rounded-xl bg-nexora-bg/60 p-2.5">
                <p className="text-[10px] uppercase text-nexora-muted">Theme</p>
                <p className="font-semibold capitalize text-nexora-text">
                  {theme}
                </p>
              </div>
              <div className="rounded-xl bg-nexora-bg/60 p-2.5">
                <p className="text-[10px] uppercase text-nexora-muted">Font</p>
                <p className="font-semibold uppercase text-nexora-text">
                  {fontSize}
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
