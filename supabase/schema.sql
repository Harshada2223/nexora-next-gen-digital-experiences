-- =============================================================================
-- NEXORA — Optional Supabase Schema
-- Run in your Supabase SQL Editor if enabling cloud persistence.
-- =============================================================================

create table if not exists public.nexora_profiles (
  id uuid primary key default gen_random_uuid(),
  session_id text unique not null,
  name text not null default 'Explorer',
  role text not null default 'Digital Innovator',
  interests text[] not null default array['AI & Automation', 'Adaptive UI'],
  goals text[] not null default array['Boost Productivity', 'Accessible Workflows'],
  content_style text not null default 'visual',
  theme text not null default 'dark',
  accent_color text not null default 'electric',
  font_size text not null default 'md',
  high_contrast boolean not null default false,
  reduced_motion boolean not null default false,
  layout_mode text not null default 'card',
  focus_indicators text not null default 'standard',
  dyslexia_spacing boolean not null default false,
  screen_reader_hints boolean not null default true,
  onboarding_completed boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.nexora_events (
  id uuid primary key default gen_random_uuid(),
  session_id text not null,
  event_type text not null,
  label text not null,
  detail text,
  route text,
  created_at timestamptz not null default now()
);

create index if not exists idx_nexora_events_session on public.nexora_events (session_id, created_at desc);
