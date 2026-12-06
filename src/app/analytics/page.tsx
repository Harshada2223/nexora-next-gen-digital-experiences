"use client";

import React, { useMemo, useState } from "react";
import {
  Activity,
  BarChart3,
  Database,
  Play,
  Trash2,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useNexora } from "@/context/NexoraContext";
import { DEMO_ANALYTICS_BENCHMARK } from "@/lib/nexora-data";
import { cn, formatRelativeTime } from "@/lib/utils";

export default function AnalyticsPage() {
  const { events, preferences, logEvent, clearEvents } = useNexora();
  const [dataView, setDataView] = useState<"combined" | "live" | "demo">(
    "combined"
  );

  // Aggregate real collected session events by type
  const liveEventBreakdown = useMemo(() => {
    const counts: Record<string, number> = {
      page_view: 0,
      preference_change: 0,
      assistant_query: 0,
      recommendation_action: 0,
      studio_preset: 0,
      accessibility_toggle: 0,
      onboarding_complete: 0,
    };
    for (const ev of events) {
      counts[ev.type] = (counts[ev.type] ?? 0) + 1;
    }
    return [
      { metric: "UI Adaptations", count: counts.preference_change + counts.studio_preset },
      { metric: "Accessibility", count: counts.accessibility_toggle },
      { metric: "NEXA Queries", count: counts.assistant_query },
      { metric: "Rec Launches", count: counts.recommendation_action },
      { metric: "Navigation", count: counts.page_view + counts.onboarding_complete },
    ];
  }, [events]);

  function handleSimulateLiveBurst() {
    logEvent(
      "studio_preset",
      "Simulated Adaptive Burst",
      `Verified live telemetry capture in ${preferences.layoutMode} layout.`,
      "/analytics"
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-nexora-accent/40 bg-nexora-accent/10 px-3 py-1 text-xs font-semibold text-nexora-cyan">
            <BarChart3 className="h-3.5 w-3.5" />
            <span>Transparent Telemetry Architecture</span>
          </span>
          <h1 className="mt-2 font-display text-3xl font-bold text-nexora-text sm:text-4xl">
            Platform Analytics &amp; Live Session Data
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-nexora-muted">
            Every chart clearly distinguishes{" "}
            <strong className="text-emerald-300">Live Collected Session Data</strong>{" "}
            from{" "}
            <strong className="text-nexora-cyan">Simulated Demo Benchmarks</strong>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(["combined", "live", "demo"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setDataView(mode)}
              className={cn(
                "rounded-xl border px-3.5 py-2 text-xs font-semibold capitalize transition",
                dataView === mode
                  ? "border-nexora-cyan bg-nexora-accent text-white"
                  : "border-nexora-border/60 bg-nexora-surface text-nexora-muted"
              )}
            >
              {mode === "combined" ? "Both Layers" : `${mode} Only`}
            </button>
          ))}
        </div>
      </div>

      {/* Summary KPI Strip */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="nexora-glass rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-nexora-muted">Live Events Captured</span>
            <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
              LIVE
            </span>
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-nexora-text">
            {events.length}
          </p>
          <p className="mt-1 text-xs text-nexora-muted">
            Real actions in this browser session
          </p>
        </div>

        <div className="nexora-glass rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-nexora-muted">Task Completion Lift</span>
            <span className="rounded-md bg-nexora-accent/15 px-2 py-0.5 text-[10px] font-bold text-nexora-cyan">
              DEMO
            </span>
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-nexora-cyan">
            {DEMO_ANALYTICS_BENCHMARK.summaryMetrics.taskCompletionLift}
          </p>
          <p className="mt-1 text-xs text-nexora-muted">
            Simulated adaptive vs static baseline
          </p>
        </div>

        <div className="nexora-glass rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-nexora-muted">WCAG Token Coverage</span>
            <span className="rounded-md bg-nexora-accent/15 px-2 py-0.5 text-[10px] font-bold text-nexora-cyan">
              DEMO
            </span>
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-nexora-text">
            {DEMO_ANALYTICS_BENCHMARK.summaryMetrics.accessibilityCompliance}
          </p>
          <p className="mt-1 text-xs text-nexora-muted">
            Simulated accessibility audit score
          </p>
        </div>

        <div className="nexora-glass rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-nexora-muted">Active Profile Mode</span>
            <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
              LIVE
            </span>
          </div>
          <p className="mt-2 font-display text-2xl font-bold capitalize text-nexora-text">
            {preferences.layoutMode}
          </p>
          <p className="mt-1 text-xs text-nexora-muted">
            Theme: {preferences.theme} • Font: {preferences.fontSize.toUpperCase()}
          </p>
        </div>
      </div>

      {/* LIVE COLLECTED SESSION CHARTS & LOG */}
      {(dataView === "combined" || dataView === "live") && (
        <section
          aria-label="Live Collected Session Data"
          className="nexora-glass rounded-3xl p-6"
        >
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <Activity className="h-5 w-5 text-emerald-400" />
              <div>
                <h2 className="font-display text-lg font-bold text-nexora-text">
                  Live Session Interaction Breakdown
                </h2>
                <p className="text-xs text-nexora-muted">
                  Computed directly from your real clicks, theme switches, and
                  NEXA conversations
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleSimulateLiveBurst}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500/15 px-3 py-2 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-500/30 hover:bg-emerald-500/25"
              >
                <Play className="h-3.5 w-3.5" />
                <span>Record Sample Event</span>
              </button>
              <button
                type="button"
                onClick={clearEvents}
                className="inline-flex items-center gap-1.5 rounded-xl border border-nexora-border/60 px-3 py-2 text-xs font-semibold text-nexora-muted hover:text-nexora-text"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Clear Live Data</span>
              </button>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="h-64 lg:col-span-7">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={liveEventBreakdown}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(148,163,184,0.15)"
                  />
                  <XAxis
                    dataKey="metric"
                    tick={{ fill: "#94A3B8", fontSize: 11 }}
                  />
                  <YAxis
                    allowDecimals={false}
                    tick={{ fill: "#94A3B8", fontSize: 11 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0B1021",
                      borderColor: "#334155",
                      borderRadius: "12px",
                    }}
                  />
                  <Bar dataKey="count" fill="#10B981" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="max-h-64 space-y-2.5 overflow-y-auto pr-1 lg:col-span-5">
              {events.map((ev) => (
                <div
                  key={ev.id}
                  className="rounded-xl border border-nexora-border/50 bg-nexora-bg/70 p-3 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-nexora-text">
                      {ev.label}
                    </span>
                    <span className="font-mono text-[10px] text-emerald-300">
                      {formatRelativeTime(ev.timestamp)}
                    </span>
                  </div>
                  <p className="mt-1 text-nexora-muted">{ev.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SIMULATED DEMO BENCHMARK CHARTS */}
      {(dataView === "combined" || dataView === "demo") && (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* User Activity Over Time */}
          <section className="nexora-glass rounded-3xl p-6 lg:col-span-7">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-nexora-text">
                  User Activity &amp; Adaptive Engagement
                </h2>
                <p className="text-xs text-nexora-muted">
                  Weekly sessions, adaptive layout switches, and NEXA queries
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-md bg-nexora-accent/15 px-2.5 py-1 text-[10px] font-bold text-nexora-cyan">
                <Database className="h-3 w-3" />
                DEMO BENCHMARK
              </span>
            </div>

            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={DEMO_ANALYTICS_BENCHMARK.dailyActivity}>
                  <defs>
                    <linearGradient id="sessionsGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.45} />
                      <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="nexaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(148,163,184,0.15)"
                  />
                  <XAxis
                    dataKey="day"
                    tick={{ fill: "#94A3B8", fontSize: 12 }}
                  />
                  <YAxis tick={{ fill: "#94A3B8", fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0B1021",
                      borderColor: "#334155",
                      borderRadius: "12px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="sessions"
                    name="Total Sessions"
                    stroke="#3B82F6"
                    strokeWidth={2}
                    fill="url(#sessionsGrad)"
                  />
                  <Area
                    type="monotone"
                    dataKey="nexaQueries"
                    name="NEXA Queries"
                    stroke="#A78BFA"
                    strokeWidth={2}
                    fill="url(#nexaGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* Personalization Preferences Pie */}
          <section className="nexora-glass rounded-3xl p-6 lg:col-span-5">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-nexora-text">
                  Personalization Preferences
                </h2>
                <p className="text-xs text-nexora-muted">
                  Theme &amp; contrast distribution
                </p>
              </div>
              <span className="rounded-md bg-nexora-accent/15 px-2.5 py-1 text-[10px] font-bold text-nexora-cyan">
                DEMO BENCHMARK
              </span>
            </div>

            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={DEMO_ANALYTICS_BENCHMARK.preferenceDistribution}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={82}
                    paddingAngle={4}
                  >
                    {DEMO_ANALYTICS_BENCHMARK.preferenceDistribution.map(
                      (entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      )
                    )}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0B1021",
                      borderColor: "#334155",
                      borderRadius: "12px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-2 pt-2">
              {DEMO_ANALYTICS_BENCHMARK.preferenceDistribution.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between text-xs"
                >
                  <span className="inline-flex items-center gap-2 text-nexora-text">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    {item.name}
                  </span>
                  <span className="font-mono font-semibold text-nexora-cyan">
                    {item.value}%
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Most Used Features Bar Chart */}
          <section className="nexora-glass rounded-3xl p-6 lg:col-span-12">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-nexora-text">
                  Most-Used Platform Modules
                </h2>
                <p className="text-xs text-nexora-muted">
                  Active users per module across simulated benchmark cohort
                </p>
              </div>
              <span className="rounded-md bg-nexora-accent/15 px-2.5 py-1 text-[10px] font-bold text-nexora-cyan">
                DEMO BENCHMARK
              </span>
            </div>

            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={DEMO_ANALYTICS_BENCHMARK.featureUsage}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(148,163,184,0.15)"
                  />
                  <XAxis
                    dataKey="feature"
                    tick={{ fill: "#94A3B8", fontSize: 12 }}
                  />
                  <YAxis tick={{ fill: "#94A3B8", fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0B1021",
                      borderColor: "#334155",
                      borderRadius: "12px",
                    }}
                  />
                  <Bar
                    dataKey="users"
                    name="Active Users"
                    fill="#22D3EE"
                    radius={[8, 8, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
