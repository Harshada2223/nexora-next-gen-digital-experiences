"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Accessibility,
  BarChart3,
  Bot,
  Compass,
  LayoutDashboard,
  Menu,
  Moon,
  Sliders,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { NexoraLogo } from "@/components/ui/NexoraLogo";
import { useNexora } from "@/context/NexoraContext";
import { cn } from "@/lib/utils";
import type { FontSize, LayoutMode } from "@/types/nexora";

const NAV_ITEMS = [
  { href: "/", label: "Home", icon: Compass },
  { href: "/onboarding", label: "Onboarding", icon: Sparkles },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/studio", label: "Studio", icon: Sliders },
  { href: "/assistant", label: "NEXA AI", icon: Bot },
  { href: "/accessibility", label: "Accessibility", icon: Accessibility },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
];

export function Navbar() {
  const pathname = usePathname();
  const { preferences, updatePreferences } = useNexora();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hudOpen, setHudOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-nexora-border/40 bg-nexora-bg/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="rounded-xl focus-visible:outline-none"
          aria-label="NEXORA Home"
        >
          <NexoraLogo />
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium transition-all",
                  active
                    ? "bg-nexora-accent/15 text-nexora-cyan ring-1 ring-nexora-accent/40"
                    : "text-nexora-muted hover:bg-nexora-elevated/70 hover:text-nexora-text"
                )}
                aria-current={active ? "page" : undefined}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Adaptive HUD & Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              updatePreferences(
                { theme: preferences.theme === "dark" ? "light" : "dark" },
                `Switched to ${preferences.theme === "dark" ? "light" : "dark"} mode`
              )
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-nexora-border/60 bg-nexora-surface/80 text-nexora-text transition hover:border-nexora-accent/60 hover:text-nexora-cyan"
            aria-label={`Switch to ${preferences.theme === "dark" ? "light" : "dark"} theme`}
            title="Toggle Dark / Light Theme"
          >
            {preferences.theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setHudOpen((v) => !v)}
              aria-expanded={hudOpen}
              aria-controls="adaptive-hud-popover"
              className="hidden items-center gap-2 rounded-xl border border-nexora-border/60 bg-nexora-surface/80 px-3 py-2 text-xs font-medium text-nexora-text transition hover:border-nexora-accent/60 sm:inline-flex"
            >
              <span className="h-2 w-2 rounded-full bg-nexora-cyan" />
              <span className="capitalize">{preferences.layoutMode}</span>
              <span className="text-nexora-muted">•</span>
              <span className="uppercase">{preferences.fontSize}</span>
            </button>

            {hudOpen && (
              <div
                id="adaptive-hud-popover"
                role="dialog"
                aria-label="Quick Adaptive Controls"
                className="nexora-glass absolute right-0 mt-2 w-72 rounded-2xl p-4 shadow-2xl"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-nexora-cyan">
                    Live Adaptive HUD
                  </span>
                  <button
                    type="button"
                    onClick={() => setHudOpen(false)}
                    className="rounded-lg p-1 text-nexora-muted hover:text-nexora-text"
                    aria-label="Close quick controls"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="space-y-3">
                  <div>
                    <p className="mb-1.5 text-xs font-medium text-nexora-muted">
                      Layout Architecture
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
                                `Switched layout to ${mode}`
                              )
                            }
                            className={cn(
                              "rounded-lg px-2 py-1.5 text-xs font-medium capitalize transition",
                              preferences.layoutMode === mode
                                ? "bg-nexora-accent text-white"
                                : "bg-nexora-elevated text-nexora-muted hover:text-nexora-text"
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
                      Typography Scale
                    </p>
                    <div className="grid grid-cols-4 gap-1.5">
                      {(["sm", "md", "lg", "xl"] as FontSize[]).map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() =>
                            updatePreferences(
                              { fontSize: size },
                              `Set font scale to ${size.toUpperCase()}`
                            )
                          }
                          className={cn(
                            "rounded-lg px-2 py-1.5 text-xs font-medium uppercase transition",
                            preferences.fontSize === size
                              ? "bg-nexora-accent text-white"
                              : "bg-nexora-elevated text-nexora-muted hover:text-nexora-text"
                          )}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xs text-nexora-text">
                      High Contrast
                    </span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={preferences.highContrast}
                      onClick={() =>
                        updatePreferences(
                          { highContrast: !preferences.highContrast },
                          `${!preferences.highContrast ? "Enabled" : "Disabled"} high contrast`
                        )
                      }
                      className={cn(
                        "relative inline-flex h-6 w-11 items-center rounded-full transition",
                        preferences.highContrast
                          ? "bg-nexora-cyan"
                          : "bg-nexora-elevated border border-nexora-border"
                      )}
                    >
                      <span
                        className={cn(
                          "inline-block h-4 w-4 transform rounded-full bg-white transition",
                          preferences.highContrast
                            ? "translate-x-6"
                            : "translate-x-1"
                        )}
                      />
                    </button>
                  </div>

                  <Link
                    href="/studio"
                    onClick={() => setHudOpen(false)}
                    className="mt-2 block w-full rounded-xl bg-nexora-accent/15 py-2 text-center text-xs font-semibold text-nexora-cyan ring-1 ring-nexora-accent/40 transition hover:bg-nexora-accent/25"
                  >
                    Open Full Studio
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            href={preferences.onboardingCompleted ? "/dashboard" : "/onboarding"}
            className="hidden rounded-xl bg-gradient-to-r from-nexora-accent to-nexora-secondary px-3.5 py-2 text-xs font-semibold text-white shadow-lg shadow-nexora-accent/25 transition hover:opacity-95 sm:inline-flex"
          >
            {preferences.onboardingCompleted ? "My Workspace" : "Personalize"}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-nexora-border/60 bg-nexora-surface text-nexora-text lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-nexora-border/40 bg-nexora-surface/95 px-4 py-3 backdrop-blur-xl lg:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition",
                    active
                      ? "bg-nexora-accent/20 text-nexora-cyan ring-1 ring-nexora-accent/40"
                      : "bg-nexora-elevated/60 text-nexora-text"
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
