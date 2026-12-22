-- Zeyloq Phase 1 Schema (Run in your NEW Supabase Free project SQL Editor)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  year_stage text default '2nd Year',
  goal text default 'Product Placement',
  daily_time text default '90 min/day',
  xp integer not null default 0,
  streak integer not null default 0,
  exam_mode boolean not null default false,
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users manage own profile"
  on public.profiles for all
  using (auth.uid() = id)
  with check (auth.uid() = id);

create table if not exists public.opportunities (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  org text not null,
  category text not null,
  official_url text not null,
  deadline text,
  verified_at timestamptz default now(),
  is_active boolean not null default true
);

alter table public.opportunities enable row level security;

create policy "Anyone can read active opportunities"
  on public.opportunities for select
  using (is_active = true);
