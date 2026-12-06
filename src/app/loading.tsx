import React from "react";

/**
 * Adaptive loading skeleton displayed during route transitions.
 */
export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading NEXORA module"
      className="mx-auto max-w-7xl space-y-6 px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="h-10 w-64 animate-pulse rounded-2xl bg-nexora-elevated/70" />
      <div className="grid gap-4 md:grid-cols-3">
        <div className="h-40 animate-pulse rounded-3xl bg-nexora-surface/80" />
        <div className="h-40 animate-pulse rounded-3xl bg-nexora-surface/80" />
        <div className="h-40 animate-pulse rounded-3xl bg-nexora-surface/80" />
      </div>
    </div>
  );
}
