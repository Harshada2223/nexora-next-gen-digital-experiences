import React from "react";
import { cn } from "@/lib/utils";

export function NexoraLogo({
  className,
  showText = true,
}: {
  className?: string;
  showText?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-nexora-accent via-nexora-secondary to-nexora-cyan p-[1.5px] shadow-lg shadow-nexora-accent/25">
        <span className="flex h-full w-full items-center justify-center rounded-[10px] bg-nexora-bg">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <path
              d="M5 18V6L13.5 16.5V6"
              stroke="url(#nexoraLogoGrad)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="18.5" cy="7.5" r="2.2" fill="rgb(var(--nexora-cyan))" />
            <path
              d="M18.5 11.5V18"
              stroke="rgb(var(--nexora-secondary))"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient
                id="nexoraLogoGrad"
                x1="5"
                y1="6"
                x2="19"
                y2="18"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#3B82F6" />
                <stop offset="0.5" stopColor="#22D3EE" />
                <stop offset="1" stopColor="#8B5CF6" />
              </linearGradient>
            </defs>
          </svg>
        </span>
      </span>
      {showText && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-lg font-bold tracking-wider text-nexora-text">
            NEXORA
          </span>
          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-nexora-muted">
            Adaptive OS
          </span>
        </span>
      )}
    </span>
  );
}
