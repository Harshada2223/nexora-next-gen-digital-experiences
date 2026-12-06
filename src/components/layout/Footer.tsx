"use client";

import React from "react";
import Link from "next/link";
import { NexoraLogo } from "@/components/ui/NexoraLogo";
import { useNexora } from "@/context/NexoraContext";

export function Footer() {
  const { preferences, persistenceMode } = useNexora();

  return (
    <footer className="border-t border-nexora-border/40 bg-nexora-surface/50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-3 md:col-span-2">
            <NexoraLogo />
            <p className="max-w-md text-sm text-nexora-muted">
              One Platform. Infinite Personalized Experiences. NEXORA unifies
              AI-driven personalization, real-time adaptive interface morphing,
              and WCAG-first accessibility into one intelligent operating layer.
            </p>
            <div className="inline-flex flex-wrap items-center gap-2 rounded-xl border border-nexora-border/50 bg-nexora-elevated/60 px-3 py-1.5 text-xs text-nexora-muted">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>
                Active Profile: <strong className="text-nexora-text">{preferences.name}</strong>
              </span>
              <span>•</span>
              <span className="capitalize">{preferences.layoutMode} layout</span>
              <span>•</span>
              <span>
                Storage: {persistenceMode === "supabase" ? "Supabase Cloud" : "Local + Demo API"}
              </span>
            </div>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-nexora-text">
              Platform Modules
            </h3>
            <ul className="space-y-2 text-sm text-nexora-muted">
              <li>
                <Link href="/onboarding" className="hover:text-nexora-cyan">
                  Personalized Onboarding
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-nexora-cyan">
                  Smart Dashboard
                </Link>
              </li>
              <li>
                <Link href="/studio" className="hover:text-nexora-cyan">
                  Adaptive Experience Studio
                </Link>
              </li>
              <li>
                <Link href="/assistant" className="hover:text-nexora-cyan">
                  NEXA AI Assistant
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-nexora-text">
              Intelligence &amp; Access
            </h3>
            <ul className="space-y-2 text-sm text-nexora-muted">
              <li>
                <Link href="/accessibility" className="hover:text-nexora-cyan">
                  Accessibility Center
                </Link>
              </li>
              <li>
                <Link href="/analytics" className="hover:text-nexora-cyan">
                  Live &amp; Demo Analytics
                </Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="hover:text-nexora-cyan">
                  How NEXORA Works
                </Link>
              </li>
              <li>
                <Link href="/#hackathon-vision" className="hover:text-nexora-cyan">
                  Problem &amp; Future Scope
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-nexora-border/30 pt-6 pb-14 text-xs text-nexora-muted sm:flex-row sm:items-center sm:pb-2 sm:pr-36">
          <p>
            © {new Date().getFullYear()} NEXORA — Built for Next-Gen Digital
            Experiences.
          </p>
          <p>Adaptive UI • AI Personalization • Accessibility-First Architecture</p>
        </div>
      </div>
    </footer>
  );
}
