-- Personalized lessons: which student gets which lesson from lib/custom.ts.
-- Server-only (RLS on, no policies): the /api/custom route reads it with the service key.
create table if not exists public.custom_lessons (
  user_id uuid not null references auth.users (id) on delete cascade,
  lesson text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, lesson)
);
alter table public.custom_lessons enable row level security;
