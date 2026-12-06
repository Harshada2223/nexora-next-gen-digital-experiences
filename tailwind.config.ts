import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-space)", "var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        nexora: {
          bg: "rgb(var(--nexora-bg) / <alpha-value>)",
          surface: "rgb(var(--nexora-surface) / <alpha-value>)",
          elevated: "rgb(var(--nexora-elevated) / <alpha-value>)",
          border: "rgb(var(--nexora-border) / <alpha-value>)",
          text: "rgb(var(--nexora-text) / <alpha-value>)",
          muted: "rgb(var(--nexora-muted) / <alpha-value>)",
          accent: "rgb(var(--nexora-accent) / <alpha-value>)",
          secondary: "rgb(var(--nexora-secondary) / <alpha-value>)",
          cyan: "rgb(var(--nexora-cyan) / <alpha-value>)",
        },
      },
      backgroundImage: {
        "nexora-radial":
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgb(var(--nexora-accent) / 0.22), transparent)",
        "nexora-grid":
          "linear-gradient(to right, rgb(var(--nexora-border) / 0.25) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--nexora-border) / 0.25) 1px, transparent 1px)",
      },
      animation: {
        "pulse-slow": "pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float-slow": "float 8s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
