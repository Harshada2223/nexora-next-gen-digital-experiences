# NEXORA — The Future of Digital Experiences

> **"One Platform. Infinite Personalized Experiences."**

NEXORA is an AI-powered adaptive digital experience platform built with Next.js, TypeScript, Tailwind CSS, Framer Motion, and Recharts. Instead of forcing every user into a static, rigid interface, NEXORA dynamically adapts layout architecture, typography scale, visual contrast, motion ergonomics, AI recommendations, and conversational assistance in real time.

---

## Problem Statement

Most modern digital platforms follow a **one-size-fits-all** interface model:
- Power users suffer from visual clutter and low information density.
- Low-vision, neurodivergent, or motion-sensitive users face fixed typography, distracting animations, and low-contrast surfaces.
- Accessibility is often treated as a bolted-on overlay rather than a native architectural layer.

## Proposed Solution

NEXORA introduces a **Real-Time Adaptive Experience Engine** that unifies:
1. **Personalized Onboarding DNA** — Captures user role, interests, content style, goals, and ergonomics in seconds.
2. **Dynamic CSS Token & Layout Morphing** — Instantly switches between Card-Based, Compact, and Simplified layouts, Dark/Light themes, 4 accent palettes, font scaling, high-contrast mode, and reduced motion.
3. **NEXA Contextual AI Copilot** — Understands the user's active profile and returns tailored guidance plus one-click actions that mutate the live UI.
4. **Transparent Dual-Layer Analytics** — Separates real collected session interactions from simulated platform benchmark charts.

---

## Key Features

- **Home / Landing Experience (`/`)**: Futuristic hero with an interactive Neural Canvas persona switcher, technology highlights, feature bento grid, interactive 4-step pipeline, embedded live UI preview, and hackathon impact blueprint.
- **Personalized Onboarding (`/onboarding`)**: 4-step validated wizard with live Preference DNA sidebar.
- **Smart Dashboard (`/dashboard`)**: Personalized greeting, preference summary, AI-ranked recommendations with search & category filtering, quick personalization controls, Recharts pulse chart, and live activity feed.
- **NEXA AI Assistant (`/assistant` + floating quick drawer)**: Context-aware AI assistant powered by `GEMINI_API_KEY` or `OPENAI_API_KEY` when configured, with a full built-in contextual Demo Intelligence fallback.
- **Adaptive Experience Studio (`/studio`)**: Signature real-time workbench with one-click presets (*Executive Focus*, *Accessibility Max*, *Visual Studio*, *Daylight Clarity*) and a live CSS Token Inspector.
- **Accessibility Center (`/accessibility`)**: Font resizing, high-contrast toggle, reduced-motion switch, dyslexia-friendly spacing, ARIA live region tester, and an interactive keyboard focus ring playground.
- **Analytics Hub (`/analytics`)**: Interactive Recharts visualizations clearly badging **Live Session Data** vs. **Demo Benchmark Data**.

---

## Technology Stack

- **Framework**: Next.js 15 (App Router) + React 19
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS + CSS Custom Properties
- **Animations**: Framer Motion (respecting `reducedMotion`)
- **Icons**: Lucide React
- **Charts**: Recharts
- **Backend**: Next.js Route Handlers (`/api/health`, `/api/preferences`, `/api/recommendations`, `/api/assistant`, `/api/analytics`)
- **Database (Optional)**: Supabase (`supabase/schema.sql`) with seamless localStorage + Demo Store fallback
- **Deployment**: Vercel

---

## Installation & Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/Harshada2223/nexora-next-gen-digital-experiences.git
cd nexora-next-gen-digital-experiences
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure Environment Variables (Optional)

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

| Variable | Required | Description |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_APP_URL` | No | Public URL of the app (defaults to `http://localhost:3000`) |
| `NEXT_PUBLIC_SUPABASE_URL` | No | Supabase project URL for cloud profile & event persistence |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | No | Supabase anonymous key |
| `GEMINI_API_KEY` | No | Enables live Gemini responses in NEXA Assistant |
| `OPENAI_API_KEY` | No | Enables live OpenAI responses in NEXA Assistant |

> **Demo Mode:** NEXORA runs 100% functionally out-of-the-box with zero environment variables configured.

### 4. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Automated Testing & Quality Checks

NEXORA includes a full automated test suite powered by **Vitest** and **React Testing Library** covering utilities, input validation, recommendation scoring, fallback persistence, all 5 Next.js API route handlers, and interactive UI/accessibility components, plus a GitHub Actions CI workflow (`.github/workflows/ci.yml`).

```bash
npm test
npm run typecheck
npm run lint
npm run build
```

---

## Deployment (Vercel)

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. (Optional) Add any desired environment variables from `.env.example`.
4. Deploy with the default Next.js build settings (`npm run build`).

---

## Screenshots

- **Landing & Neural Canvas (`/`)**: Adaptive hero preview with instant persona switching.
- **Adaptive Experience Studio (`/studio`)**: Split-screen theme, layout density, and live CSS token inspector.
- **Smart Dashboard & NEXA (`/dashboard`, `/assistant`)**: Personalized recommendations and actionable AI chat.
- **Accessibility & Analytics (`/accessibility`, `/analytics`)**: Keyboard focus playground and Recharts telemetry.
