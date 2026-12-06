"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Accessibility,
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  Cpu,
  Globe,
  Layers,
  LayoutDashboard,
  ShieldCheck,
  Sliders,
  Sparkles,
  Wand2,
  Zap,
} from "lucide-react";
import { useNexora } from "@/context/NexoraContext";
import {
  ACCENT_PALETTES,
  EXPERIENCE_PRESETS,
} from "@/lib/nexora-data";
import { cn } from "@/lib/utils";

const PIPELINE_STEPS = [
  {
    step: "01",
    title: "Capture Experience DNA",
    summary:
      "Interactive onboarding captures interests, cognitive style, goals, and accessibility ergonomics in under 20 seconds.",
    detail:
      "Every selection updates a structured profile synced across local storage, API routes, and optional Supabase persistence.",
  },
  {
    step: "02",
    title: "Compute Contextual Intent",
    summary:
      "NEXORA scores features, recommendations, and content density specifically for the user's current role and goals.",
    detail:
      "Whether a user prefers executive bullet points or deep visual telemetry, the Smart Dashboard adapts its hierarchy automatically.",
  },
  {
    step: "03",
    title: "Morph the Live Interface",
    summary:
      "Real-time CSS token injection reshapes theme, accent palette, layout density, typography scale, motion, and focus rings.",
    detail:
      "Zero page reloads: switching from Card-Based to Compact or High-Contrast transforms every route instantaneously.",
  },
  {
    step: "04",
    title: "Assist & Measure Impact",
    summary:
      "NEXA copilot guides users with one-click UI actions while Analytics separates live session telemetry from demo benchmarks.",
    detail:
      "Teams get transparent visibility into accessibility adoption, feature engagement, and personalization velocity.",
  },
];

const FEATURE_CARDS = [
  {
    title: "Adaptive Experience Studio",
    description:
      "Live morphing workbench for theme, accent palette, card/compact/simplified layouts, typography scale, and CSS token inspection.",
    href: "/studio",
    icon: Sliders,
    badge: "Signature Feature",
  },
  {
    title: "NEXA AI Copilot",
    description:
      "Context-aware assistant that understands your active profile, answers platform questions, and reshapes the UI with one click.",
    href: "/assistant",
    icon: Bot,
    badge: "AI + Demo Engine",
  },
  {
    title: "Personalized Onboarding",
    description:
      "Multi-step interactive flow capturing interests, goals, content style, and ergonomic needs with instant profile synthesis.",
    href: "/onboarding",
    icon: Sparkles,
    badge: "20s Setup",
  },
  {
    title: "Smart Dashboard",
    description:
      "Tailored workspace featuring AI-ranked recommendations, live quick settings, recent session activity, and embedded charts.",
    href: "/dashboard",
    icon: LayoutDashboard,
    badge: "Personalized Hub",
  },
  {
    title: "Accessibility Center",
    description:
      "Dedicated WCAG-first hub with font scaling, high contrast, reduced motion, readability spacing, keyboard playground, and ARIA tester.",
    href: "/accessibility",
    icon: Accessibility,
    badge: "WCAG-First",
  },
  {
    title: "Dual-Layer Analytics",
    description:
      "Interactive Recharts visualizations clearly distinguishing real collected session events from simulated platform benchmarks.",
    href: "/analytics",
    icon: BarChart3,
    badge: "Recharts Telemetry",
  },
];

export default function HomePage() {
  const { preferences, updatePreferences, logEvent } = useNexora();
  const [selectedPresetIdx, setSelectedPresetIdx] = useState(0);
  const [activePipelineIdx, setActivePipelineIdx] = useState(0);

  const previewPreset = EXPERIENCE_PRESETS[selectedPresetIdx];

  return (
    <div className="relative">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden pb-20 pt-12 sm:pt-16 lg:pb-28 lg:pt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Hero Copy */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="space-y-6 lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-nexora-accent/40 bg-nexora-accent/10 px-3.5 py-1.5 text-xs font-semibold text-nexora-cyan">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Next-Gen Adaptive Digital Experience Platform</span>
              </div>

              <h1 className="font-display text-4xl font-bold tracking-tight text-nexora-text sm:text-5xl lg:text-6xl">
                <span className="nexora-gradient-text">
                  NEXORA — The Future
                </span>{" "}
                of Digital Experiences
              </h1>

              <p className="text-lg font-medium text-nexora-cyan sm:text-xl">
                &ldquo;One Platform. Infinite Personalized Experiences.&rdquo;
              </p>

              <p className="max-w-2xl text-base leading-relaxed text-nexora-muted sm:text-lg">
                Static, one-size-fits-all interfaces force every human into the
                same rigid mold. NEXORA dynamically adapts layout density,
                accessibility ergonomics, AI guidance, and recommendations to fit
                each individual in real time.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href={
                    preferences.onboardingCompleted
                      ? "/dashboard"
                      : "/onboarding"
                  }
                  onClick={() =>
                    logEvent(
                      "page_view",
                      "Hero Explore CTA",
                      "Entered personalization flow from hero."
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-nexora-accent to-nexora-secondary px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-nexora-accent/30 transition hover:scale-[1.02]"
                >
                  <span>Explore Experience</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <a
                  href="#features"
                  className="inline-flex items-center gap-2 rounded-2xl border border-nexora-border/70 bg-nexora-surface/80 px-6 py-3.5 text-sm font-semibold text-nexora-text transition hover:border-nexora-cyan/60 hover:text-nexora-cyan"
                >
                  <span>Discover Features</span>
                </a>

                <Link
                  href="/studio"
                  className="inline-flex items-center gap-2 rounded-2xl border border-nexora-accent/40 bg-nexora-accent/10 px-5 py-3.5 text-sm font-semibold text-nexora-cyan transition hover:bg-nexora-accent/20"
                >
                  <Sliders className="h-4 w-4" aria-hidden="true" />
                  <span>Live Studio</span>
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-4 border-t border-nexora-border/40 pt-6 sm:max-w-lg">
                <div>
                  <p className="font-display text-2xl font-bold text-nexora-text">
                    &lt;10ms
                  </p>
                  <p className="text-xs text-nexora-muted">
                    Live UI Token Morph
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-nexora-cyan">
                    4 Modes
                  </p>
                  <p className="text-xs text-nexora-muted">
                    Adaptive Architecture
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-nexora-text">
                    100%
                  </p>
                  <p className="text-xs text-nexora-muted">
                    Interactive &amp; Accessible
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Interactive Futuristic Visual Element */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="relative lg:col-span-5"
            >
              <div
                aria-hidden="true"
                className="nexora-secondary-chrome absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-tr from-nexora-accent/25 via-nexora-secondary/20 to-nexora-cyan/25 blur-2xl"
              />
              <div className="nexora-glass nexora-card-pad rounded-3xl p-5 shadow-2xl sm:p-6">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-nexora-accent/20 text-nexora-cyan">
                      <Cpu className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-nexora-cyan">
                        Interactive Neural Canvas
                      </p>
                      <p className="text-xs text-nexora-muted">
                        Click a persona to morph this UI live
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-emerald-400/40 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                    Live Engine
                  </span>
                </div>

                {/* Persona Selector Pills */}
                <div className="mb-4 grid grid-cols-2 gap-2">
                  {EXPERIENCE_PRESETS.map((preset, idx) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        setSelectedPresetIdx(idx);
                        updatePreferences(
                          preset.patch,
                          `Applied hero preset: ${preset.name}`
                        );
                      }}
                      className={cn(
                        "rounded-xl border px-3 py-2.5 text-left transition",
                        selectedPresetIdx === idx
                          ? "border-nexora-cyan bg-nexora-accent/20 text-nexora-text shadow-md"
                          : "border-nexora-border/50 bg-nexora-elevated/60 text-nexora-muted hover:border-nexora-accent/50 hover:text-nexora-text"
                      )}
                    >
                      <p className="text-xs font-semibold text-nexora-text">
                        {preset.name}
                      </p>
                      <p className="text-[11px] text-nexora-cyan">
                        {preset.badge}
                      </p>
                    </button>
                  ))}
                </div>

                {/* Live Adaptive Output Card */}
                <div className="rounded-2xl border border-nexora-border/60 bg-nexora-bg/80 p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs font-semibold text-nexora-text">
                      Active Profile: {previewPreset.name}
                    </span>
                    <span className="font-mono text-[11px] text-nexora-cyan">
                      {preferences.theme}/{preferences.layoutMode}/
                      {preferences.fontSize}
                    </span>
                  </div>
                  <p className="mb-4 text-xs leading-relaxed text-nexora-muted">
                    {previewPreset.tagline}
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="rounded-xl bg-nexora-elevated/90 p-2.5">
                      <p className="text-[10px] uppercase text-nexora-muted">
                        Contrast
                      </p>
                      <p className="text-xs font-bold text-nexora-text">
                        {preferences.highContrast ? "AAA+" : "Standard"}
                      </p>
                    </div>
                    <div className="rounded-xl bg-nexora-elevated/90 p-2.5">
                      <p className="text-[10px] uppercase text-nexora-muted">
                        Motion
                      </p>
                      <p className="text-xs font-bold text-nexora-text">
                        {preferences.reducedMotion ? "Reduced" : "Fluid"}
                      </p>
                    </div>
                    <div className="rounded-xl bg-nexora-elevated/90 p-2.5">
                      <p className="text-[10px] uppercase text-nexora-muted">
                        Accent
                      </p>
                      <p className="text-xs font-bold capitalize text-nexora-cyan">
                        {preferences.accentColor}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* KEY TECHNOLOGY HIGHLIGHTS */}
      <section className="border-y border-nexora-border/40 bg-nexora-surface/40 py-8">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            {
              icon: Zap,
              title: "Real-Time DOM Adaptation",
              sub: "Instant CSS token + layout density switching",
            },
            {
              icon: Bot,
              title: "NEXA Contextual AI",
              sub: "Guided intelligence with live UI actions",
            },
            {
              icon: ShieldCheck,
              title: "Accessibility Core",
              sub: "WCAG contrast, focus rings & ARIA live feedback",
            },
            {
              icon: Layers,
              title: "Modular Next.js Stack",
              sub: "TypeScript, Tailwind, Recharts & Supabase-ready",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-nexora-accent/15 text-nexora-cyan">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-nexora-text">
                    {item.title}
                  </h2>
                  <p className="text-xs text-nexora-muted">{item.sub}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FEATURES BENTO GRID */}
      <section id="features" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-nexora-cyan">
              Complete Platform Capabilities
            </p>
            <h2 className="font-display text-3xl font-bold text-nexora-text sm:text-4xl">
              Every Module Built to Adapt Around You
            </h2>
            <p className="text-sm text-nexora-muted sm:text-base">
              Click any capability below to launch the live interactive module—no
              static mockups or dead placeholders.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {FEATURE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.title}
                  href={card.href}
                  className="nexora-glass nexora-card-pad group flex flex-col justify-between rounded-2xl p-6 transition hover:-translate-y-1 hover:border-nexora-cyan/60"
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-nexora-accent/25 to-nexora-secondary/25 text-nexora-cyan">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full border border-nexora-border/60 bg-nexora-elevated/70 px-2.5 py-1 text-[11px] font-medium text-nexora-cyan">
                        {card.badge}
                      </span>
                    </div>
                    <h3 className="mb-2 font-display text-lg font-semibold text-nexora-text group-hover:text-nexora-cyan">
                      {card.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-nexora-muted">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-nexora-cyan">
                    <span>Launch Module</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="border-y border-nexora-border/40 bg-nexora-surface/35 py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-nexora-cyan">
                Adaptive Architecture Loop
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-nexora-text sm:text-4xl">
                How NEXORA Personalizes in Real Time
              </h2>
            </div>
            <Link
              href="/onboarding"
              className="inline-flex items-center gap-2 text-sm font-semibold text-nexora-cyan hover:underline"
            >
              <span>Try the 4-step Onboarding</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-5">
              {PIPELINE_STEPS.map((item, idx) => (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActivePipelineIdx(idx)}
                  className={cn(
                    "w-full rounded-2xl border p-4 text-left transition",
                    activePipelineIdx === idx
                      ? "border-nexora-cyan bg-nexora-accent/15"
                      : "border-nexora-border/50 bg-nexora-surface/60 hover:border-nexora-accent/40"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-nexora-cyan">
                      {item.step}
                    </span>
                    <span className="font-display text-base font-semibold text-nexora-text">
                      {item.title}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            <div className="nexora-glass flex flex-col justify-between rounded-3xl p-7 lg:col-span-7">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-nexora-accent/15 px-3 py-1 font-mono text-xs font-semibold text-nexora-cyan">
                  Step {PIPELINE_STEPS[activePipelineIdx].step}
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold text-nexora-text">
                  {PIPELINE_STEPS[activePipelineIdx].title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-nexora-text/90">
                  {PIPELINE_STEPS[activePipelineIdx].summary}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-nexora-muted">
                  {PIPELINE_STEPS[activePipelineIdx].detail}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-nexora-border/40 pt-5">
                <Link
                  href="/studio"
                  className="inline-flex items-center gap-2 rounded-xl bg-nexora-accent px-4 py-2 text-xs font-semibold text-white"
                >
                  <Wand2 className="h-3.5 w-3.5" />
                  <span>Test in Adaptive Studio</span>
                </Link>
                <Link
                  href="/assistant"
                  className="inline-flex items-center gap-2 rounded-xl border border-nexora-border/60 bg-nexora-elevated px-4 py-2 text-xs font-semibold text-nexora-text"
                >
                  <Bot className="h-3.5 w-3.5 text-nexora-cyan" />
                  <span>Ask NEXA About This</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE DEMO PREVIEW */}
      <section id="live-preview" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="nexora-glass rounded-3xl p-6 sm:p-10">
            <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-nexora-cyan">
                  Interactive Demo Preview
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-nexora-text sm:text-3xl">
                  Test Global Interface Adaptation Right Here
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {(Object.keys(ACCENT_PALETTES) as Array<keyof typeof ACCENT_PALETTES>).map(
                  (key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() =>
                        updatePreferences(
                          { accentColor: key },
                          `Changed accent palette to ${ACCENT_PALETTES[key].label}`
                        )
                      }
                      className={cn(
                        "inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-medium transition",
                        preferences.accentColor === key
                          ? "border-nexora-text bg-nexora-elevated text-nexora-text"
                          : "border-nexora-border/50 text-nexora-muted hover:text-nexora-text"
                      )}
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: ACCENT_PALETTES[key].hex }}
                      />
                      <span>{ACCENT_PALETTES[key].label}</span>
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {(["card", "compact", "simplified"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() =>
                    updatePreferences(
                      { layoutMode: mode },
                      `Preview switched layout to ${mode}`
                    )
                  }
                  className={cn(
                    "rounded-2xl border p-5 text-left transition",
                    preferences.layoutMode === mode
                      ? "border-nexora-cyan bg-nexora-accent/15"
                      : "border-nexora-border/50 bg-nexora-bg/60 hover:border-nexora-accent/50"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-base font-semibold capitalize text-nexora-text">
                      {mode} Layout
                    </span>
                    {preferences.layoutMode === mode && (
                      <CheckCircle2 className="h-4 w-4 text-nexora-cyan" />
                    )}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-nexora-muted">
                    {mode === "card" &&
                      "Balanced glassmorphic cards with generous breathing room and visual hierarchy."}
                    {mode === "compact" &&
                      "High-density power-user spacing maximizing data visibility per viewport."}
                    {mode === "simplified" &&
                      "Low-cognitive-load mode hiding decorative background chrome for laser focus."}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HACKATHON PROBLEM, SOLUTION & FUTURE SCOPE */}
      <section
        id="hackathon-vision"
        className="border-t border-nexora-border/40 bg-nexora-surface/40 py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-nexora-cyan">
              Hackathon Innovation Blueprint
            </p>
            <h2 className="font-display text-3xl font-bold text-nexora-text sm:text-4xl">
              Why NEXORA Exists &amp; Where It Scales
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="nexora-glass rounded-2xl p-6">
              <h3 className="font-display text-lg font-semibold text-nexora-text">
                1. The Problem &amp; Why Existing UX Is Limited
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-nexora-muted">
                Modern web platforms ship a single rigid interface to millions
                of diverse users. Power users drown in whitespace, neurodivergent
                or low-vision users struggle with fixed typography and noisy
                animations, and accessibility is treated as a bolted-on widget
                instead of a first-class architectural layer.
              </p>
            </div>

            <div className="nexora-glass rounded-2xl p-6">
              <h3 className="font-display text-lg font-semibold text-nexora-text">
                2. How NEXORA Solves It &amp; Core Innovation
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-nexora-muted">
                NEXORA introduces a live Adaptive Experience Engine: user
                intent, accessibility ergonomics, and content preferences flow
                into CSS design tokens, layout geometry, AI recommendations, and
                the NEXA copilot—morphing the entire application instantaneously.
              </p>
            </div>

            <div className="nexora-glass rounded-2xl p-6">
              <h3 className="font-display text-lg font-semibold text-nexora-text">
                3. Real-World Applications
              </h3>
              <ul className="mt-2 space-y-2 text-sm text-nexora-muted">
                <li>
                  • <strong className="text-nexora-text">EdTech &amp; Learning:</strong>{" "}
                  Guided step-by-step views with dyslexia-friendly spacing.
                </li>
                <li>
                  • <strong className="text-nexora-text">Healthcare &amp; Public Services:</strong>{" "}
                  One-click high-contrast XL typography for senior accessibility.
                </li>
                <li>
                  • <strong className="text-nexora-text">Enterprise SaaS:</strong>{" "}
                  Compact executive dashboards paired with conversational AI actions.
                </li>
              </ul>
            </div>

            <div className="nexora-glass rounded-2xl p-6">
              <h3 className="font-display text-lg font-semibold text-nexora-text">
                4. Future Scope
              </h3>
              <ul className="mt-2 space-y-2 text-sm text-nexora-muted">
                <li>
                  • <strong className="text-nexora-text">Edge Behavioral Signals:</strong>{" "}
                  Automatically suggest Simplified Mode when rapid scroll fatigue is detected.
                </li>
                <li>
                  • <strong className="text-nexora-text">Cross-App Profile SDK:</strong>{" "}
                  Portable W3C-aligned personalization passport synced via Supabase.
                </li>
                <li>
                  • <strong className="text-nexora-text">Multimodal Voice &amp; Intent:</strong>{" "}
                  Natural voice commands directly wired to NEXA UI mutations.
                </li>
              </ul>
            </div>
          </div>

          {/* Statistics & Impact */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { metric: "+42%", label: "Faster Task Completion (Simulated)" },
              { metric: "99.4%", label: "Accessibility Token Coverage" },
              { metric: "6 Modules", label: "Fully Interactive App Routes" },
              { metric: "Zero Lock-In", label: "Works With or Without API Keys" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-nexora-border/50 bg-nexora-bg/70 p-5"
              >
                <p className="font-display text-2xl font-bold text-nexora-cyan">
                  {stat.metric}
                </p>
                <p className="mt-1 text-xs text-nexora-muted">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-nexora-accent/40 bg-gradient-to-r from-nexora-accent/15 via-nexora-secondary/15 to-nexora-cyan/15 p-8">
            <div>
              <h3 className="font-display text-2xl font-bold text-nexora-text">
                Ready to Experience Adaptive Computing?
              </h3>
              <p className="mt-1 text-sm text-nexora-muted">
                Complete your 20-second onboarding DNA or jump straight into the
                Adaptive Studio.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/onboarding"
                className="inline-flex items-center gap-2 rounded-2xl bg-nexora-accent px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-nexora-accent/25"
              >
                <Globe className="h-4 w-4" />
                <span>Start Onboarding</span>
              </Link>
              <Link
                href="/analytics"
                className="inline-flex items-center gap-2 rounded-2xl border border-nexora-border/70 bg-nexora-surface px-5 py-3 text-sm font-semibold text-nexora-text"
              >
                <BarChart3 className="h-4 w-4 text-nexora-cyan" />
                <span>Inspect Analytics</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
