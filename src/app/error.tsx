"use client";

import React from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";

/**
 * Global Next.js App Router error boundary for resilient recovery.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-500/15 text-rose-400">
        <AlertTriangle className="h-6 w-6" aria-hidden="true" />
      </span>
      <h1 className="mt-4 font-display text-2xl font-bold text-nexora-text">
        Something went wrong
      </h1>
      <p className="mt-2 text-sm text-nexora-muted">
        {error.message || "An unexpected error occurred in the adaptive workspace."}
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-2 rounded-xl bg-nexora-accent px-4 py-2.5 text-sm font-semibold text-white"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Try Again</span>
        </button>
        <Link
          href="/"
          className="rounded-xl border border-nexora-border/60 bg-nexora-surface px-4 py-2.5 text-sm font-semibold text-nexora-text"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
