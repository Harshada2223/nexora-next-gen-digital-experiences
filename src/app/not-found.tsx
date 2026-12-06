import Link from "next/link";
import { ArrowLeft, Compass, Sliders } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[65vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
      <span className="rounded-full border border-nexora-accent/40 bg-nexora-accent/10 px-3 py-1 font-mono text-xs font-semibold text-nexora-cyan">
        404 • Route Not Found
      </span>
      <h1 className="mt-4 font-display text-4xl font-bold text-nexora-text">
        This Neural Path Doesn&apos;t Exist
      </h1>
      <p className="mt-2 text-sm text-nexora-muted">
        Return to the NEXORA home experience or jump straight into the Adaptive
        Studio.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-nexora-accent px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 rounded-xl border border-nexora-border/60 bg-nexora-surface px-5 py-2.5 text-sm font-semibold text-nexora-text"
        >
          <Compass className="h-4 w-4 text-nexora-cyan" />
          <span>Smart Dashboard</span>
        </Link>
        <Link
          href="/studio"
          className="inline-flex items-center gap-2 rounded-xl border border-nexora-border/60 bg-nexora-surface px-5 py-2.5 text-sm font-semibold text-nexora-text"
        >
          <Sliders className="h-4 w-4 text-nexora-cyan" />
          <span>Adaptive Studio</span>
        </Link>
      </div>
    </div>
  );
}
