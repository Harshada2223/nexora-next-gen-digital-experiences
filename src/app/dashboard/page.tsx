"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Accessibility,
  ArrowRight,
  BarChart3,
  Bot,
  Clock,
  Filter,
  Search,
  Sliders,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useNexora } from "@/context/NexoraContext";
import {
  DEMO_ANALYTICS_BENCHMARK,
  generatePersonalizedRecommendations,
} from "@/lib/nexora-data";
import { cn, formatRelativeTime } from "@/lib/utils";
import type { FontSize, LayoutMode, RecommendationItem } from "@/types/nexora";

export default function DashboardPage() {
  const router = useRouter();
  const { preferences, events, updatePreferences, logEvent } = useNexora();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const recommendations = useMemo(
    () => generatePersonalizedRecommendations(preferences),
    [preferences]
  );

  const categories = useMemo(() => {
    const unique = Array.from(new Set(recommendations.map((r) => r.category)));
    return ["All", ...unique];
  }, [recommendations]);

  const filteredRecs = useMemo(() => {
    return recommendations.filter((item) => {
      const matchesCat =
        selectedCategory === "All" || item.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [recommendations, selectedCategory, searchQuery]);

  function handleLaunchRec(rec: RecommendationItem) {
    if (rec.presetPatch) {
      updatePreferences(rec.presetPatch, `Applied recommendation: ${rec.title}`);
    }
    logEvent(
      "recommendation_action",
      `Launched: ${rec.title}`,
      `${rec.matchScore}% personalized match`,
      "/dashboard"
    );
    router.push(rec.actionRoute);
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      {/* Personalized Welcome Banner */}
      <section className="nexora-glass nexora-card-pad relative overflow-hidden rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-nexora-accent/40 bg-nexora-accent/10 px-3 py-1 text-xs font-semibold text-nexora-cyan">
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {preferences.onboardingCompleted
                  ? "Personalized Workspace Active"
                  : "Demo Profile Active — Complete Onboarding Anytime"}
              </span>
            </div>
            <h1 className="font-display text-3xl font-bold text-nexora-text sm:text-4xl">
              Welcome back, {preferences.name}
            </h1>
            <p className="max-w-2xl text-sm text-nexora-muted">
              Adapted for <strong className="text-nexora-text">{preferences.role}</strong>{" "}
              in <span className="capitalize text-nexora-cyan">{preferences.contentStyle}</span>{" "}
              content mode with <span className="capitalize text-nexora-cyan">{preferences.layoutMode}</span>{" "}
              layout architecture.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/onboarding"
              className="rounded-xl border border-nexora-border/60 bg-nexora-surface px-4 py-2.5 text-xs font-semibold text-nexora-text transition hover:border-nexora-cyan"
            >
              Edit DNA Profile
            </Link>
            <Link
              href="/studio"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-nexora-accent to-nexora-secondary px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-nexora-accent/25"
            >
              <Sliders className="h-3.5 w-3.5" />
              <span>Open Studio</span>
            </Link>
          </div>
        </div>

        {/* User Preference Summary Strip */}
        <div className="mt-6 grid gap-3 border-t border-nexora-border/40 pt-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl bg-nexora-bg/60 p-3.5">
            <p className="text-[11px] uppercase tracking-wider text-nexora-muted">
              Focus Interests
            </p>
            <p className="mt-1 truncate text-sm font-semibold text-nexora-text">
              {preferences.interests.join(", ")}
            </p>
          </div>
          <div className="rounded-2xl bg-nexora-bg/60 p-3.5">
            <p className="text-[11px] uppercase tracking-wider text-nexora-muted">
              Active Goals
            </p>
            <p className="mt-1 truncate text-sm font-semibold text-nexora-text">
              {preferences.goals.join(", ")}
            </p>
          </div>
          <div className="rounded-2xl bg-nexora-bg/60 p-3.5">
            <p className="text-[11px] uppercase tracking-wider text-nexora-muted">
              Ergonomics
            </p>
            <p className="mt-1 text-sm font-semibold text-nexora-cyan">
              Font {preferences.fontSize.toUpperCase()} •{" "}
              {preferences.highContrast ? "High Contrast" : "Standard"}
            </p>
          </div>
          <div className="rounded-2xl bg-nexora-bg/60 p-3.5">
            <p className="text-[11px] uppercase tracking-wider text-nexora-muted">
              Session Activity
            </p>
            <p className="mt-1 text-sm font-semibold text-nexora-text">
              {events.length} recorded actions
            </p>
          </div>
        </div>
      </section>

      {/* Quick Access Feature Cards */}
      <section aria-label="Quick Access Modules">
        <div
          className={cn(
            "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
            preferences.layoutMode === "compact" && "gap-2.5"
          )}
        >
          {[
            {
              title: "Adaptive Studio",
              sub: "Morph layout, contrast & tokens",
              href: "/studio",
              icon: Sliders,
            },
            {
              title: "Ask NEXA AI",
              sub: "Contextual copilot & commands",
              href: "/assistant",
              icon: Bot,
            },
            {
              title: "Accessibility Hub",
              sub: "Typography, motion & focus test",
              href: "/accessibility",
              icon: Accessibility,
            },
            {
              title: "Analytics Center",
              sub: "Live session vs demo telemetry",
              href: "/analytics",
              icon: BarChart3,
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.title}
                href={card.href}
                className="nexora-glass nexora-card-pad group flex items-center justify-between rounded-2xl p-4 transition hover:border-nexora-cyan/60"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-nexora-accent/15 text-nexora-cyan">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="text-sm font-semibold text-nexora-text group-hover:text-nexora-cyan">
                      {card.title}
                    </h2>
                    <p className="text-xs text-nexora-muted">{card.sub}</p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-nexora-muted transition group-hover:translate-x-1 group-hover:text-nexora-cyan" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* AI Recommendations + Quick Personalization Settings */}
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Recommendations */}
        <section className="space-y-4 lg:col-span-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-xl font-bold text-nexora-text">
                AI-Generated Recommendations
              </h2>
              <p className="text-xs text-nexora-muted">
                Ranked dynamically from your interests, goals, and active layout
              </p>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-nexora-muted" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search recommendations..."
                aria-label="Search recommendations"
                className="w-full rounded-xl border border-nexora-border/60 bg-nexora-surface py-2 pl-9 pr-3 text-xs text-nexora-text placeholder:text-nexora-muted focus:border-nexora-cyan focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Filter className="h-3.5 w-3.5 text-nexora-muted" />
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "rounded-xl px-3 py-1 text-xs font-medium transition",
                  selectedCategory === cat
                    ? "bg-nexora-accent text-white"
                    : "bg-nexora-surface text-nexora-muted hover:text-nexora-text"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredRecs.length === 0 ? (
            <div className="nexora-glass rounded-2xl p-8 text-center">
              <p className="text-sm font-medium text-nexora-text">
                No recommendations match &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                }}
                className="mt-3 rounded-xl bg-nexora-accent/15 px-4 py-2 text-xs font-semibold text-nexora-cyan"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div
              className={cn(
                "grid gap-4",
                preferences.layoutMode === "compact"
                  ? "sm:grid-cols-2"
                  : "grid-cols-1"
              )}
            >
              {filteredRecs.map((rec) => (
                <article
                  key={rec.id}
                  className="nexora-glass nexora-card-pad flex flex-col justify-between gap-4 rounded-2xl p-5"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-lg bg-nexora-accent/15 px-2.5 py-1 text-[11px] font-semibold text-nexora-cyan">
                        {rec.category}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-emerald-400">
                        <Zap className="h-3.5 w-3.5" />
                        {rec.matchScore}% Match
                      </span>
                    </div>
                    <h3 className="mt-2.5 font-display text-base font-semibold text-nexora-text">
                      {rec.title}
                    </h3>
                    {preferences.contentStyle !== "concise" && (
                      <p className="mt-1.5 text-xs leading-relaxed text-nexora-muted">
                        {rec.summary}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-nexora-border/30 pt-3">
                    <span className="inline-flex items-center gap-1 text-[11px] text-nexora-muted">
                      <Clock className="h-3.5 w-3.5" />
                      {rec.estimatedMinutes} min
                    </span>
                    <button
                      type="button"
                      onClick={() => handleLaunchRec(rec)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-nexora-accent px-3.5 py-1.5 text-xs font-semibold text-white transition hover:opacity-90"
                    >
                      <span>{rec.actionLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Right Column: Quick Settings + Recent Activity */}
        <aside className="space-y-6 lg:col-span-4">
          {/* Personalization Quick Settings */}
          <div className="nexora-glass nexora-card-pad rounded-2xl p-5">
            <h2 className="font-display text-base font-bold text-nexora-text">
              Instant Personalization
            </h2>
            <p className="mt-1 text-xs text-nexora-muted">
              Changes apply globally across every page.
            </p>

            <div className="mt-4 space-y-4">
              <div>
                <p className="mb-1.5 text-xs font-medium text-nexora-muted">
                  Layout Mode
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {(["card", "compact", "simplified"] as LayoutMode[]).map(
                    (mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() =>
                          updatePreferences(
                            { layoutMode: mode },
                            `Dashboard switched layout to ${mode}`
                          )
                        }
                        className={cn(
                          "rounded-lg px-2 py-1.5 text-xs font-medium capitalize",
                          preferences.layoutMode === mode
                            ? "bg-nexora-accent text-white"
                            : "bg-nexora-elevated text-nexora-muted"
                        )}
                      >
                        {mode}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div>
                <p className="mb-1.5 text-xs font-medium text-nexora-muted">
                  Font Size
                </p>
                <div className="grid grid-cols-4 gap-1.5">
                  {(["sm", "md", "lg", "xl"] as FontSize[]).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() =>
                        updatePreferences(
                          { fontSize: sz },
                          `Dashboard set font size to ${sz.toUpperCase()}`
                        )
                      }
                      className={cn(
                        "rounded-lg px-2 py-1.5 text-xs font-medium uppercase",
                        preferences.fontSize === sz
                          ? "bg-nexora-accent text-white"
                          : "bg-nexora-elevated text-nexora-muted"
                      )}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-nexora-text">
                  High-Contrast Mode
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={preferences.highContrast}
                  onClick={() =>
                    updatePreferences(
                      { highContrast: !preferences.highContrast },
                      `Toggled high contrast`
                    )
                  }
                  className={cn(
                    "rounded-lg px-3 py-1 text-xs font-semibold",
                    preferences.highContrast
                      ? "bg-nexora-cyan text-slate-950"
                      : "bg-nexora-elevated text-nexora-muted"
                  )}
                >
                  {preferences.highContrast ? "Enabled" : "Off"}
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Analytics Snapshot */}
          <div className="nexora-glass nexora-card-pad rounded-2xl p-5">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h2 className="font-display text-base font-bold text-nexora-text">
                  Engagement Pulse
                </h2>
                <p className="text-[11px] text-nexora-muted">
                  Demo Benchmark • 7-Day Trend
                </p>
              </div>
              <Link
                href="/analytics"
                className="text-xs font-semibold text-nexora-cyan hover:underline"
              >
                Full View
              </Link>
            </div>
            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={DEMO_ANALYTICS_BENCHMARK.dailyActivity}>
                  <defs>
                    <linearGradient id="dashGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.45} />
                      <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(148,163,184,0.15)"
                  />
                  <XAxis
                    dataKey="day"
                    tick={{ fill: "#94A3B8", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis hide />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0B1021",
                      borderColor: "#334155",
                      borderRadius: "12px",
                      fontSize: "12px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="sessions"
                    stroke="#22D3EE"
                    strokeWidth={2}
                    fill="url(#dashGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent Live Activity */}
          <div className="nexora-glass nexora-card-pad rounded-2xl p-5">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-nexora-text">
                Recent Activity (Live)
              </h2>
              <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                Real Session
              </span>
            </div>
            <ul className="space-y-3">
              {events.slice(0, 5).map((ev) => (
                <li
                  key={ev.id}
                  className="border-l-2 border-nexora-accent/60 pl-3 text-xs"
                >
                  <p className="font-semibold text-nexora-text">{ev.label}</p>
                  <p className="text-nexora-muted">{ev.detail}</p>
                  <p className="mt-0.5 font-mono text-[10px] text-nexora-cyan">
                    {formatRelativeTime(ev.timestamp)} • {ev.route}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
